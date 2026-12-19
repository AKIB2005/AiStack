/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ShineBorder } from "@/registry/aistack/fx/shine-border"

export default function ShineBorderDemo() {
  return (
    <Card className="relative w-full max-w-[340px] overflow-hidden">
      <ShineBorder shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]} />
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>Use your work email to continue</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-3">
          <div className="grid gap-2">
            <Label htmlFor="shine-email">Email</Label>
            <Input id="shine-email" type="email" placeholder="name@example.com" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="shine-password">Password</Label>
            <Input id="shine-password" type="password" />
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Sign in</Button>
      </CardFooter>
    </Card>
  )
}
