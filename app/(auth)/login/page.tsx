import { LoginForm } from "@/components/auth/login-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Login – SchemeSevak AI",
  description: "Login to your SchemeSevak account to find government schemes",
}

export default function LoginPage() {
  return <LoginForm />
}
