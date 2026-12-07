import {
  Box,
  Button,
  Callout,
  Checkbox,
  EmailInput,
  Field,
  FieldGroup,
  MarkGithubIcon,
  PasswordInput,
} from "@asd14/ui"
import { useEffect, useRef, useState } from "react"
import type { FC, SubmitEvent } from "react"

/** The account the sign-in form accepts */
const DEMO_ACCOUNT = { email: "demo@example.com", password: "asd14" }

const PASSWORD_MIN_LENGTH = 6

type SignInErrors = {
  email?: string
  password?: string
}

type SignInStatus = "idle" | "pending" | "signed-in" | "rejected" | "github"

/** The errors of the typed email and password, by field name */
const validateSignIn = (email: string, password: string): SignInErrors => ({
  ...(email === ""
    ? { email: "Type your email" }
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? {}
      : { email: "Type an email, eg. ada@example.com" }),
  ...(password.length < PASSWORD_MIN_LENGTH
    ? { password: `Type at least ${String(PASSWORD_MIN_LENGTH)} characters` }
    : {}),
})

/** The text of a form entry, or "" for a file or a missing entry */
const readText = (value: FormDataEntryValue | null): string =>
  typeof value === "string" ? value : ""

/** The result of the last sign-in, above the fields */
const SignInResult: FC<{ status: SignInStatus }> = ({ status }) => {
  if (status === "signed-in") {
    return (
      <Callout className="mb-2" variant="tip" title="Signed in">
        Welcome back, {DEMO_ACCOUNT.email}.
      </Callout>
    )
  }

  if (status === "rejected") {
    return (
      <Callout className="mb-2" variant="caution">
        Email or password is wrong.
      </Callout>
    )
  }

  if (status === "github") {
    return (
      <Callout className="mb-2" variant="note">
        The docs site signs in by email only.
      </Callout>
    )
  }

  return undefined
}

/**
 * A sign-in form on the client, with no network: it checks the fields on
 * submit, waits a second, then accepts the demo account only.
 */
const SignInForm: FC = () => {
  const [errors, setErrors] = useState<SignInErrors>({})
  const [status, setStatus] = useState<SignInStatus>("idle")
  const [isRemembered, setIsRemembered] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)
  const isPending = status === "pending"

  // Stop the wait when the page leaves
  useEffect(
    () => () => {
      clearTimeout(timeoutRef.current)
    },
    []
  )

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)
    const email = readText(data.get("email")).trim()
    const password = readText(data.get("password"))
    const nextErrors = validateSignIn(email, password)
    const invalidName = Object.keys(nextErrors)[0]

    setErrors(nextErrors)

    if (invalidName !== undefined) {
      setStatus("idle")
      form.querySelector<HTMLInputElement>(`[name="${invalidName}"]`)?.focus()

      return
    }

    setStatus("pending")
    timeoutRef.current = setTimeout(() => {
      const isDemo =
        email === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password

      setStatus(isDemo ? "signed-in" : "rejected")
    }, 1000)
  }

  // A field clears its error as soon as the user edits it
  const clearError = (name: keyof SignInErrors) => () => {
    setErrors(({ [name]: _, ...rest }) => rest)
  }

  return (
    <Box
      className="max-width-md mt-2"
      title="Sign in"
      titleVariant="tab"
      hasShadow={true}
      footer={
        <>
          <a href="#forms">Forgot password?</a>
          <a href="#forms">Create an account</a>
        </>
      }>
      {/* The live region mounts before any result, so screen readers read each new one */}
      <div aria-live="polite">
        <SignInResult status={status} />
      </div>
      <form noValidate={true} aria-busy={isPending} onSubmit={handleSubmit}>
        <FieldGroup orientation="horizontal">
          <Field label="Email" error={errors.email}>
            <EmailInput
              name="email"
              autoComplete="username"
              placeholder="ada@example.com"
              onChange={clearError("email")}
            />
          </Field>
          <Field
            label="Password"
            description={`At least ${String(PASSWORD_MIN_LENGTH)} characters`}
            error={errors.password}>
            <PasswordInput
              name="password"
              autoComplete="current-password"
              onChange={clearError("password")}
            />
          </Field>
          <Checkbox isChecked={isRemembered} onChange={setIsRemembered}>
            Remember me
          </Checkbox>
          <hr />
          <div className="flex flex-wrap items-center gap-1">
            <Button type="submit" disabled={isPending}>
              {isPending ? "Signing in…" : "Sign in"}
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setStatus("github")
              }}>
              <MarkGithubIcon /> Sign in with GitHub
            </Button>
          </div>
        </FieldGroup>
      </form>
    </Box>
  )
}

export { SignInForm }
