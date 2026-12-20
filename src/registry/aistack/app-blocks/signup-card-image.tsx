/* Copyright (c) 2023 shadcn. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
import { SignupForm } from "@/registry/aistack/app-blocks/signup-card-image-signup-form"

export default function SignupPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <SignupForm />
      </div>
    </div>
  )
}
