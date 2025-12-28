import { OTPVerification } from "@/components/auth/otp-verification"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Verify OTP – SchemeSevak AI",
  description: "Verify your phone number to complete registration",
}

export default function VerifyOTPPage() {
  return <OTPVerification />
}
