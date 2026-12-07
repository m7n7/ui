import { parse } from "@babel/parser"
import type { ParserPlugin } from "@babel/parser"

import { findTagTexts } from "./jsdoc-parse.ts"

type Program = ReturnType<typeof parse>["program"]

// Each page's meta reads its summary when the site loads, so the site parses
// each source once
const PROGRAMS = new Map<string, Program>()

/**
 * Parse a source as TypeScript, once per text. It tries TSX first, then plain
 * TypeScript, which reads what JSX cannot, eg. the generic arrow `<T>(x: T) =>`
 *
 * @throws {SyntaxError} When the source is neither TSX nor TypeScript
 */
const parseSource = (source: string): Program => {
  const cached = PROGRAMS.get(source)
  if (cached !== undefined) return cached

  const parseAs = (plugins: ParserPlugin[]) =>
    parse(source, { sourceType: "module", plugins }).program
  let program: Program
  try {
    program = parseAs(["typescript", "jsx"])
  } catch {
    program = parseAs(["typescript"])
  }
  PROGRAMS.set(source, program)

  return program
}

type Statement = Program["body"][number]
type TypeAlias = Extract<Statement, { type: "TSTypeAliasDeclaration" }>
type TypeNode = TypeAlias["typeAnnotation"]
type TypeLiteral = Extract<TypeNode, { type: "TSTypeLiteral" }>
type TypeElement = TypeLiteral["members"][number]
type TupleType = Extract<TypeNode, { type: "TSTupleType" }>
type TupleElement = Extract<
  TupleType["elementTypes"][number],
  { type: "TSNamedTupleMember" }
>
type Comment = NonNullable<Statement["leadingComments"]>[number]
type FunctionType = Extract<TypeNode, { type: "TSFunctionType" }>
type FunctionParameter = FunctionType["params"][number]

/** The JSDoc right above a node: the last `/** … *\/` of its leading comments */
const findJSDoc = (node: {
  leadingComments?: Comment[] | null
}): Comment | undefined =>
  node.leadingComments?.findLast(
    comment => comment.type === "CommentBlock" && comment.value.startsWith("*")
  )

/** The lines of a JSDoc, without its `/**`, `*\/` and ` * ` margin */
const toCommentLines = (comment: Comment | undefined): string[] => {
  if (comment === undefined) return []

  const lines = comment.value
    .slice(1)
    .split("\n")
    // The first line follows `/**` and has no margin, only a space
    .map((line, index) =>
      (index === 0
        ? line.replace(/^ /, "")
        : line.replace(/^\s*\* ?/, "")
      ).trimEnd()
    )

  return lines.slice(
    lines[0]?.trim() === "" ? 1 : 0,
    lines.at(-1)?.trim() === "" ? -1 : undefined
  )
}

type Declaration = NonNullable<
  Extract<Statement, { type: "ExportNamedDeclaration" }>["declaration"]
>

/** The name a declaration gives, eg. `Button` in `const Button = …` */
const findDeclaredName = (declaration: Statement | Declaration) => {
  if (declaration.type === "VariableDeclaration") {
    const [declarator] = declaration.declarations
    return declarator?.id.type === "Identifier" ? declarator.id.name : undefined
  }
  if (
    declaration.type === "TSTypeAliasDeclaration" ||
    declaration.type === "TSInterfaceDeclaration" ||
    declaration.type === "FunctionDeclaration" ||
    declaration.type === "ClassDeclaration"
  ) {
    return declaration.id?.name
  }

  return undefined
}

/**
 * Find the top-level statement that declares a name: a `const`, a `type`, an
 * `interface`, a `function` or a `class`, exported or not. The statement holds
 * the JSDoc, and the declaration inside it says what it declares
 */
const findDeclaration = (
  source: string,
  name: string
):
  | { statement: Statement; declaration: Statement | Declaration }
  | undefined => {
  for (const statement of parseSource(source).body) {
    const declaration =
      statement.type === "ExportNamedDeclaration"
        ? statement.declaration
        : statement

    if (declaration && findDeclaredName(declaration) === name) {
      return { statement, declaration }
    }
  }

  return undefined
}

/**
 * Find the lines of the JSDoc above a declaration, without the ` * ` margin. A
 * declaration with no JSDoc above it has none.
 *
 * @example
 * findCommentLines(buttonSource, "Button")
 * // => ["A rectangle of various looks, …", "an action.", "", "@see {@link Link} …", …]
 */
const findCommentLines = (source: string, name: string): string[] => {
  const found = findDeclaration(source, name)

  return found === undefined ? [] : toCommentLines(findJSDoc(found.statement))
}

/** A member of an object type, as written in the source */
type ContractMember = {
  /** Its key, eg. `onNotch` or `aria-label` */
  name: string
  /** Whether its key ends in `?` */
  isOptional: boolean
  /** The lines of its comment, without the ` * ` margin */
  comment: string[]
  /** The text of its `@default` tag */
  defaultValue: string | undefined
  /** Its type, on one line, eg. `(event: WheelEvent) => boolean` */
  type: string
  /** The text of the file that declares it, to find the types it names */
  source: string
  /** The parameters of its function type, none when it is not a function */
  parameters: ContractParameter[]
}

/** A named parameter of a member's function type */
type ContractParameter = {
  /** Its name, eg. `delta` */
  name: string
  /** Its type, on one line, eg. `DragDelta` */
  type: string
}

/** A type, as written in the source */
type Contract = {
  name: string
  /** Its comment and its declaration */
  text: string
  /** The lines of its comment, without the ` * ` margin */
  comment: string[]
  /**
   * The members of the objects at its top level, in order, eg. both sides of
   * an `&`, the named members of a tuple, or the named parameters of a function
   */
  members: ContractMember[]
  /**
   * Each union of objects on a side of an `&`, by branch, eg. Button's
   * `{ variant?, size? } | { variant: "ghost" | "link"; size: "inline" }`. A
   * member of a branch is not in `members`
   */
  unions: ContractMember[][][]
  /**
   * Its type on one line, when it is a union of literals or a function, eg.
   * `"md" | "lg"` for `SpinnerSize`
   */
  definition: string | undefined
}

/**
 * Slice the text of a top-level node from the source, with its JSDoc. It
 * starts at column 0, so its lines keep their indent as written
 */
const sliceNode = (
  source: string,
  node: { start?: number | null; end?: number | null },
  comment: Comment | undefined
): string => {
  const start = comment?.start ?? node.start ?? 0

  return source.slice(start, node.end ?? start)
}

/**
 * Find the text of the file an import points to, from the text of the file
 * that imports it, eg. `types.ts` for `import type { IsoCamera } from
 * "./types.js"`. A file out of reach has none
 */
type ResolveImport = (source: string, specifier: string) => string | undefined

type ParseTypeProps = {
  /** How to read a type another file declares. Without it, only the source's own */
  resolveImport?: ResolveImport
}

/**
 * Find where a source imports a name from: the specifier, and the name the
 * other file declares it by, eg. `A` for `import { A as B }`
 */
const findImport = (
  source: string,
  name: string
): { specifier: string; importedName: string } | undefined => {
  for (const statement of parseSource(source).body) {
    if (statement.type !== "ImportDeclaration") continue

    for (const specifier of statement.specifiers) {
      if (
        specifier.type === "ImportSpecifier" &&
        specifier.local.name === name
      ) {
        return {
          specifier: statement.source.value,
          importedName:
            specifier.imported.type === "Identifier"
              ? specifier.imported.name
              : specifier.imported.value,
        }
      }
    }
  }

  return undefined
}

/** A type alias, with its statement and the text of the file that declares it */
type FoundTypeAlias = {
  source: string
  statement: Statement
  alias: Extract<Statement | Declaration, { type: "TSTypeAliasDeclaration" }>
}

/**
 * Find the type alias of a name: in the source, or, through `resolveImport`,
 * in the file the source imports it from
 */
const findTypeAlias = (
  source: string,
  name: string,
  props: ParseTypeProps
): FoundTypeAlias | undefined => {
  const found = findDeclaration(source, name)

  if (found !== undefined) {
    return found.declaration.type === "TSTypeAliasDeclaration"
      ? { source, statement: found.statement, alias: found.declaration }
      : undefined
  }

  const imported = findImport(source, name)
  const importedSource =
    imported === undefined
      ? undefined
      : props.resolveImport?.(source, imported.specifier)

  return importedSource === undefined || imported === undefined
    ? undefined
    : findTypeAlias(importedSource, imported.importedName, props)
}

/**
 * An object type, the text of the file that declares it, which of its members
 * to keep, after an `Omit` or a `Pick`, and whether a `Partial` makes each
 * optional
 */
type FoundObject = {
  source: string
  literal: TypeLiteral
  isKept?: (name: string) => boolean
  isPartial?: boolean
}

/** A side of a type: an object type, or a union of them, by branch */
type FoundSide = FoundObject | { branches: FoundObject[][] }

/**
 * The keys a union of string literals names, eg. `"type" | "mode"`, or
 * undefined for any other type
 */
const findKeyNames = (type: TypeNode): string[] | undefined => {
  const keys = (type.type === "TSUnionType" ? type.types : [type]).map(key =>
    key.type === "TSLiteralType" && key.literal.type === "StringLiteral"
      ? key.literal.value
      : undefined
  )

  return keys.includes(undefined)
    ? undefined
    : keys.filter(key => key !== undefined)
}

/** The sides, with each object type, of a side or of a branch, mapped */
const mapObjects = (
  sides: FoundSide[],
  map: (found: FoundObject) => FoundObject
): FoundSide[] =>
  sides.map(side =>
    "literal" in side
      ? map(side)
      : { branches: side.branches.map(branch => branch.map(map)) }
  )

/**
 * Find the object types at the top level of a type, each with the text of its
 * file: the type itself, or each side of an `&`. A named side counts as its
 * own object types, eg. `Shortcut` in `Shortcut & { keys: string[] }`. A union
 * of object types on a side of an `&`, eg. `{ size?: "md" } | { size:
 * "inline" }`, stays one side, by branch. A union with a branch of another
 * kind, eg. `string`, has none, and so does a union alone, eg. a reducer's
 * actions. `Omit`, `Pick` and `Partial` of a type the kit declares keep its
 * object types, with fewer members or each optional
 */
const findObjectTypes = (
  source: string,
  type: TypeNode,
  props: ParseTypeProps
): FoundSide[] => {
  if (type.type === "TSTypeLiteral") return [{ source, literal: type }]
  if (type.type === "TSIntersectionType") {
    return type.types.flatMap(side => {
      if (side.type !== "TSUnionType") {
        return findObjectTypes(source, side, props)
      }

      // A branch's own unions are left out: one level of branches
      const branches = side.types.map(branch =>
        findObjectTypes(source, branch, props).filter(
          found => "literal" in found
        )
      )

      return branches.some(branch => branch.length === 0) ? [] : [{ branches }]
    })
  }
  // `Omit` or `Pick` of a type the kit declares, by a union of keys, eg.
  // `Omit<TextInputProps, "type" | "inputMode">`
  if (
    type.type === "TSTypeReference" &&
    type.typeName.type === "Identifier" &&
    (type.typeName.name === "Omit" || type.typeName.name === "Pick")
  ) {
    const [base, keyType] = type.typeArguments?.params ?? []
    const keys = keyType === undefined ? undefined : findKeyNames(keyType)
    if (base === undefined || keys === undefined) return []

    const isPick = type.typeName.name === "Pick"

    return mapObjects(findObjectTypes(source, base, props), found => ({
      ...found,
      isKept: name =>
        keys.includes(name) === isPick && (found.isKept?.(name) ?? true),
    }))
  }
  // `Partial` of a type the kit declares, eg. `Partial<IsoSceneSettings>`
  if (
    type.type === "TSTypeReference" &&
    type.typeName.type === "Identifier" &&
    type.typeName.name === "Partial"
  ) {
    const [base] = type.typeArguments?.params ?? []
    if (base === undefined) return []

    return mapObjects(findObjectTypes(source, base, props), found => ({
      ...found,
      isPartial: true,
    }))
  }
  // A named type alone, not a generic, eg. `Shortcut` but not `Partial<T>`
  if (
    type.type === "TSTypeReference" &&
    type.typeName.type === "Identifier" &&
    type.typeArguments === undefined
  ) {
    const found = findTypeAlias(source, type.typeName.name, props)

    return found === undefined
      ? []
      : findObjectTypes(found.source, found.alias.typeAnnotation, props)
  }

  return []
}

/**
 * Find the named members of a tuple type, `readonly` or not, eg. `isActive`
 * in `readonly [isActive: boolean, ref: Ref]`
 */
const findTupleElements = (type: TypeNode): TupleElement[] => {
  const tuple = type.type === "TSTypeOperator" ? type.typeAnnotation : type

  return tuple.type === "TSTupleType"
    ? tuple.elementTypes.filter(
        (element): element is TupleElement =>
          element.type === "TSNamedTupleMember"
      )
    : []
}

/**
 * Join the lines of a type into one, eg. a function type that Prettier wraps
 * into one parameter per line
 *
 * @example
 * toOneLine("(\n  delta: Delta,\n  event: PointerEvent\n) => void")
 * // => "(delta: Delta, event: PointerEvent) => void"
 */
const toOneLine = (text: string): string =>
  text
    .replaceAll(/([([<])\s*\n\s*/g, "$1")
    .replaceAll(/,?\s*\n\s*([)\]>])/g, "$1")
    .replaceAll(/\s*\n\s*/g, " ")

/** A member's key as written, eg. `onNotch` or `aria-label` */
const findMemberName = (member: TypeElement): string | undefined => {
  if (
    member.type !== "TSPropertySignature" &&
    member.type !== "TSMethodSignature"
  ) {
    return undefined
  }
  if (member.key.type === "Identifier") return member.key.name
  if (member.key.type === "StringLiteral") return member.key.value

  return undefined
}

/** The start and the end of a node, or of a part of one, in its source */
type Span = { start?: number | null; end?: number | null }

/**
 * Find the type of an object member: a property's annotation, or a method's
 * text after its key, eg. `(event: Event): void`
 */
const findMemberTypeNode = (member: TypeElement): Span | undefined => {
  if (member.type === "TSPropertySignature") {
    return member.typeAnnotation?.typeAnnotation
  }
  if (member.type === "TSMethodSignature") {
    return { start: member.key.end, end: member.end }
  }

  return undefined
}

/**
 * Find the parameters of a member's function type: a property's function
 * type, a method's, or a tuple element's
 */
const findParameters = (
  member: TypeElement | TupleElement
): readonly FunctionParameter[] => {
  if (member.type === "TSMethodSignature") return member.params

  const typeNode =
    member.type === "TSNamedTupleMember"
      ? member.elementType
      : member.type === "TSPropertySignature"
        ? member.typeAnnotation?.typeAnnotation
        : undefined

  return typeNode?.type === "TSFunctionType" ? typeNode.params : []
}

/**
 * Name each parameter and give its type on one line. A parameter without a
 * name, eg. a rest or a destructured one, is left out
 */
const toParameters = (
  source: string,
  params: readonly FunctionParameter[]
): ContractParameter[] =>
  params.flatMap(parameter => {
    const typeNode =
      parameter.type === "Identifier" &&
      parameter.typeAnnotation?.type === "TSTypeAnnotation"
        ? parameter.typeAnnotation.typeAnnotation
        : undefined

    return parameter.type === "Identifier" && typeNode !== undefined
      ? [
          {
            name: parameter.name,
            type: toOneLine(
              source.slice(typeNode.start ?? 0, typeNode.end ?? 0).trim()
            ),
          },
        ]
      : []
  })

/**
 * Build a member of a type from its node, and what its kind of node says
 * about it: its name, whether it is optional, and where its type is
 */
const toMember = (
  source: string,
  node: Span & { leadingComments?: Comment[] | null },
  {
    name,
    isOptional,
    typeNode,
    params,
  }: {
    name: string
    isOptional: boolean
    typeNode: Span | undefined
    params: readonly FunctionParameter[]
  }
): ContractMember => {
  const comment = toCommentLines(findJSDoc(node))

  return {
    name,
    isOptional,
    comment,
    defaultValue: findTagTexts(comment, "default")[0],
    type: toOneLine(
      source.slice(typeNode?.start ?? 0, typeNode?.end ?? 0).trim()
    ),
    source,
    parameters: toParameters(source, params),
  }
}

/**
 * Whether a type reads whole on one line: a union of literals, eg.
 * `"md" | "lg"`, a literal, or a function
 */
const isDefinable = (type: TypeNode): boolean =>
  type.type === "TSLiteralType" ||
  type.type === "TSFunctionType" ||
  (type.type === "TSUnionType" &&
    type.types.every(branch => branch.type === "TSLiteralType"))

/** Build the members of an object type, in order */
const toMembers = ({
  source,
  literal,
  isKept = () => true,
  isPartial = false,
}: FoundObject): ContractMember[] =>
  literal.members.flatMap(member => {
    const memberName = findMemberName(member)

    return memberName === undefined || !isKept(memberName)
      ? []
      : [
          toMember(source, member, {
            name: memberName,
            isOptional:
              isPartial || ("optional" in member && member.optional === true),
            typeNode: findMemberTypeNode(member),
            params: findParameters(member),
          }),
        ]
  })

/**
 * Find a type in the text of a source file: its comment, its declaration, and
 * the members of its object types, each with its comment. The members of a
 * function type are its named parameters. With
 * `resolveImport`, it also finds a type the source imports, and the named
 * sides of an `&` in another file. A name it cannot find has none.
 *
 * @example
 * findContract(elementSizeSource, "ElementSize")?.members.map(member => member.name)
 * // => ["width", "height"]
 */
const findContract = (
  source: string,
  name: string,
  props: ParseTypeProps = {}
): Contract | undefined => {
  const found = findTypeAlias(source, name, props)

  if (found === undefined) return undefined

  const sides = findObjectTypes(found.source, found.alias.typeAnnotation, props)

  return {
    name,
    text: sliceNode(found.source, found.statement, findJSDoc(found.statement)),
    comment: toCommentLines(findJSDoc(found.statement)),
    definition: isDefinable(found.alias.typeAnnotation)
      ? toOneLine(
          found.source
            .slice(
              found.alias.typeAnnotation.start ?? 0,
              found.alias.typeAnnotation.end ?? 0
            )
            .trim()
          // A union written over lines opens each line with `|`
        ).replace(/^\| /, "")
      : undefined,
    members: [
      ...sides.flatMap(side => ("literal" in side ? toMembers(side) : [])),
      ...findTupleElements(found.alias.typeAnnotation).map(element =>
        toMember(found.source, element, {
          name: element.label.name,
          isOptional: element.optional,
          typeNode: element.elementType,
          params: findParameters(element),
        })
      ),
      ...(found.alias.typeAnnotation.type === "TSFunctionType"
        ? found.alias.typeAnnotation.params
        : []
      ).flatMap(parameter => {
        const typeNode =
          parameter.type === "Identifier" &&
          parameter.typeAnnotation?.type === "TSTypeAnnotation"
            ? parameter.typeAnnotation.typeAnnotation
            : undefined

        return parameter.type === "Identifier" && typeNode !== undefined
          ? [
              toMember(found.source, parameter, {
                name: parameter.name,
                isOptional: parameter.optional === true,
                typeNode,
                params:
                  typeNode.type === "TSFunctionType" ? typeNode.params : [],
              }),
            ]
          : []
      }),
    ],
    unions: sides.flatMap(side =>
      "branches" in side
        ? [side.branches.map(branch => branch.flatMap(toMembers))]
        : []
    ),
  }
}

/**
 * Get a type from the text of a source file: its comment, its declaration,
 * and the members of its object types, each with its comment.
 *
 * @throws {TypeError} When the source declares no type of that name
 *
 * @example
 * getContract(wheelGestureSource, "UseWheelGestureProps").members[0]
 * // => { name: "shouldHandle", isOptional: true, comment: [...], defaultValue: "every event", type: "(event: WheelEvent) => boolean" }
 */
const getContract = (
  source: string,
  name: string,
  props: ParseTypeProps = {}
): Contract => {
  const contract = findContract(source, name, props)

  if (contract === undefined) {
    throw new TypeError(`The source declares no type ${name}`)
  }

  return contract
}

export { findCommentLines, findContract, getContract }
export type {
  Contract,
  ContractMember,
  ContractParameter,
  ParseTypeProps,
  ResolveImport,
}
