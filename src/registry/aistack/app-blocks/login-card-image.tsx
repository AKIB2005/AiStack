/* Copyright (c) 2023 shadcn. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
import { LoginForm } from "@/registry/aistack/app-blocks/login-card-image-login-form"

export default function LoginPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <LoginForm />
      </div>
    </div>
  )
}
