import { strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { render, screen } from "@testing-library/react"

import { Field } from "./field.js"
import { FieldGroup } from "../field-group/field-group.js"
import { TextInput } from "../text-input/text-input.js"

void describe("src/components/field/field :: Field :: valid", () => {
  void test("given [a label and a description] should [name its TextInput, and describe it]", () => {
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

  void test("given [a description and an error] should [show the error in place of the description, mark its TextInput invalid and describe it with the error]", () => {
    render(
      <Field
        label="Password"
        description="At least 6 characters"
        error="Type at least 6 characters">
        <TextInput name="password" />
      </Field>
    )

    const input = screen.getByRole("textbox", { name: "Password" })

    strictEqual(screen.queryByText("At least 6 characters"), null)
    strictEqual(input.getAttribute("aria-invalid"), "true")
    strictEqual(
      input.getAttribute("aria-describedby"),
      screen.getByText("Type at least 6 characters").id
    )
  })
})

void describe("src/components/field/field :: Field :: edge", () => {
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
