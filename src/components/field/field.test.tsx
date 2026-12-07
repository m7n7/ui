import { strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, render, screen } from "@testing-library/react"

import { FieldGroup } from "./field-group.js"
import { Field } from "./field.js"
import { TextInput } from "../text-input/text-input.js"

void describe("ui/field :: Field :: valid", () => {
  // node:test does not define a global afterEach, so Testing Library cannot
  // clean up after each test on its own
  afterEach(cleanup)

  void test("given [a label] should [name its TextInput]", () => {
    render(
      <Field label="Email">
        <TextInput name="email" />
      </Field>
    )

    strictEqual(screen.getByRole("textbox", { name: "Email" }).tagName, "INPUT")
  })

  void test("given [a description] should [describe its TextInput]", () => {
    render(
      <Field label="Email" description="The one you signed up with">
        <TextInput name="email" />
      </Field>
    )

    strictEqual(
      screen
        .getByRole("textbox", { name: "Email" })
        .getAttribute("aria-describedby"),
      screen.getByText("The one you signed up with").id
    )
  })

  void test("given [an error] should [mark its TextInput invalid and describe it with the error]", () => {
    render(
      <Field label="Email" error="Type an email">
        <TextInput name="email" />
      </Field>
    )

    const input = screen.getByRole("textbox", { name: "Email" })

    strictEqual(input.getAttribute("aria-invalid"), "true")
    strictEqual(
      input.getAttribute("aria-describedby"),
      screen.getByText("Type an email").id
    )
  })
})

void describe("ui/field :: Field :: edge", () => {
  afterEach(cleanup)

  void test("given [a description and no error] should [show the description]", () => {
    render(
      <Field label="Password" description="At least 6 characters">
        <TextInput name="password" />
      </Field>
    )

    strictEqual(screen.queryByText("At least 6 characters") !== null, true)
  })

  void test("given [a description and an error] should [show the error in place of the description]", () => {
    render(
      <Field
        label="Password"
        description="At least 6 characters"
        error="Type at least 6 characters">
        <TextInput name="password" />
      </Field>
    )

    strictEqual(screen.queryByText("At least 6 characters"), null)
    strictEqual(
      screen
        .getByRole("textbox", { name: "Password" })
        .getAttribute("aria-describedby"),
      screen.getByText("Type at least 6 characters").id
    )
  })

  void test("given [no orientation] should [put the label above its TextInput]", () => {
    render(
      <Field label="Email">
        <TextInput name="email" />
      </Field>
    )

    strictEqual(
      screen.getByText("Email").parentElement?.classList.contains("horizontal"),
      false
    )
  })

  void test("given [a horizontal orientation] should [put the label left of its TextInput]", () => {
    render(
      <Field label="Email" orientation="horizontal">
        <TextInput name="email" />
      </Field>
    )

    const root = screen.getByText("Email").parentElement

    strictEqual(root?.classList.contains("horizontal"), true)
    strictEqual(root.classList.contains("in-group"), false)
  })

  void test("given [a horizontal FieldGroup] should [make each Field horizontal, on the group's columns]", () => {
    render(
      <FieldGroup orientation="horizontal">
        <Field label="Email">
          <TextInput name="email" />
        </Field>
        <Field label="Password">
          <TextInput name="password" />
        </Field>
      </FieldGroup>
    )

    for (const name of ["Email", "Password"]) {
      const root = screen.getByText(name).parentElement

      strictEqual(root?.classList.contains("horizontal"), true)
      strictEqual(root.classList.contains("in-group"), true)
    }
  })

  void test("given [a vertical Field in a horizontal FieldGroup] should [keep the Field vertical]", () => {
    render(
      <FieldGroup orientation="horizontal">
        <Field label="Email" orientation="vertical">
          <TextInput name="email" />
        </Field>
      </FieldGroup>
    )

    strictEqual(
      screen.getByText("Email").parentElement?.classList.contains("horizontal"),
      false
    )
  })

  void test("given [no error] should [leave its TextInput valid]", () => {
    render(
      <Field label="Email">
        <TextInput name="email" />
      </Field>
    )

    strictEqual(
      screen
        .getByRole("textbox", { name: "Email" })
        .hasAttribute("aria-invalid"),
      false
    )
  })
})
