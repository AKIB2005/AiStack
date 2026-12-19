/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BorderBeam } from "@/registry/aistack/fx/border-beam"

export default function BorderBeamDemo() {
  return (
    <Card className="relative w-[340px] overflow-hidden">
      <CardHeader>
        <CardTitle>Create a project</CardTitle>
        <CardDescription>Deploy your new project in one click.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="beam-name">Name</Label>
            <Input id="beam-name" placeholder="my-agent-app" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="beam-repo">Repository</Label>
            <Input id="beam-repo" placeholder="github.com/acme/app" />
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
      <BorderBeam duration={8} size={100} />
    </Card>
  )
}
