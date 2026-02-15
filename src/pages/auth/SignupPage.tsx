import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link, useNavigate, Navigate } from "react-router-dom"
import { useAuth } from "@/contexts/AuthContext"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
  signupIdentifierSchema,
  signupSchema,
  type SignupIdentifierFormData,
  type SignupFormData,
} from "@/features/auth/auth.schema"
import { signUp } from "@/firebase/auth.service"
import { Logo } from "@/components/common/Logo"
import { Apple } from "lucide-react"

const CARD_BG = "bg-white"
const PRIMARY_BTN = "bg-[#1e3a5f] hover:bg-[#2C415A] text-white"

function GoogleIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

function SignupLegalLinks() {
  return (
    <p className="text-center text-xs text-muted-foreground">
      By using Remitly Money, you agree to our{" "}
      <Link to="/help" className="text-primary underline underline-offset-2 hover:no-underline">
        E-sign Disclosure and Consent Notice
      </Link>
      ,{" "}
      <Link to="/help" className="text-primary underline underline-offset-2 hover:no-underline">
        Privacy Notice
      </Link>
      , and{" "}
      <Link to="/help" className="text-primary underline underline-offset-2 hover:no-underline">
        User Agreement
      </Link>
      .
    </p>
  )
}

export function SignupPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState<1 | 2>(1)
  const [emailForStep2, setEmailForStep2] = useState("")

  if (user) return <Navigate to="/dashboard" replace />

  const identifierForm = useForm<SignupIdentifierFormData>({
    resolver: zodResolver(signupIdentifierSchema),
    defaultValues: { email: "" },
  })

  const signupForm = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { email: emailForStep2, password: "", displayName: "" },
  })

  function onIdentifierSubmit(data: SignupIdentifierFormData) {
    setEmailForStep2(data.email)
    signupForm.setValue("email", data.email)
    setStep(2)
  }

  async function onSignupSubmit(data: SignupFormData) {
    try {
      await signUp(data.email, data.password, data.displayName || undefined)
      toast.success("Account created successfully")
      navigate("/dashboard", { replace: true })
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Sign up failed"
      toast.error(msg)
    }
  }

  function handleGoogle() {
    toast.info("Google sign-in will be available soon")
  }

  function handleApple() {
    toast.info("Apple sign-in will be available soon")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <Card className={`w-full max-w-md rounded-lg border border-gray-200 shadow-md ${CARD_BG}`}>
        <CardHeader className="space-y-4 pb-2 text-center">
          <Link
            to="/"
            className="mx-auto flex items-center justify-center"
            aria-label="Remitly Money"
          >
            <Logo variant="default" type="full" size={44} />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Create your profile
          </h1>
        </CardHeader>
        <CardContent className="space-y-5 pb-6">
          {step === 1 ? (
            <>
              <form
                onSubmit={identifierForm.handleSubmit(onIdentifierSubmit)}
                className="space-y-4"
              >
                <div>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Email address*"
                    className="h-11 rounded-md border-gray-300"
                    {...identifierForm.register("email")}
                  />
                  {identifierForm.formState.errors.email && (
                    <p className="mt-1 text-sm text-destructive">
                      {identifierForm.formState.errors.email.message}
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  className={`h-11 w-full rounded-md text-base font-medium ${PRIMARY_BTN}`}
                  disabled={identifierForm.formState.isSubmitting}
                >
                  {identifierForm.formState.isSubmitting ? "Please wait..." : "Continue"}
                </Button>
              </form>
              <p className="text-center text-sm text-muted-foreground">
                Already have a profile?{" "}
                <Link
                  to="/login"
                  className="font-medium text-primary underline underline-offset-2 hover:no-underline"
                >
                  Sign in
                </Link>
              </p>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-wider">
                  <span className="bg-white px-2 text-muted-foreground">Or</span>
                </div>
              </div>
              <div className="space-y-3">
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 w-full rounded-md border-gray-300 bg-white font-medium text-foreground hover:bg-gray-50"
                  onClick={handleGoogle}
                >
                  <GoogleIcon />
                  Continue with Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 w-full rounded-md border-gray-300 bg-white font-medium text-foreground hover:bg-gray-50"
                  onClick={handleApple}
                >
                  <Apple className="size-5" />
                  Continue with Apple
                </Button>
              </div>
            </>
          ) : (
            <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="step2-email">Email</Label>
                <Input
                  id="step2-email"
                  type="email"
                  value={emailForStep2}
                  readOnly
                  className="h-11 bg-muted"
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
                  className="h-11"
                  {...signupForm.register("password")}
                />
                {signupForm.formState.errors.password && (
                  <p className="mt-1 text-sm text-destructive">
                    {signupForm.formState.errors.password.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="displayName">Name (optional)</Label>
                <Input
                  id="displayName"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  className="h-11"
                  {...signupForm.register("displayName")}
                />
              </div>
              <Button
                type="submit"
                className={`h-11 w-full rounded-md text-base font-medium ${PRIMARY_BTN}`}
                disabled={signupForm.formState.isSubmitting}
              >
                {signupForm.formState.isSubmitting ? "Creating account..." : "Create account"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setStep(1)}
              >
                Back
              </Button>
            </form>
          )}
          <SignupLegalLinks />
        </CardContent>
      </Card>
    </div>
  )
}
