/* Copyright (c) 2023 shadcn. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
import { SignupForm } from "@/registry/aistack/app-blocks/signup-social-signup-form"

export default function SignupPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <SignupForm />
      </div>
    </div>
  )
}
