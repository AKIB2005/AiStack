/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import FileUpload from "@/registry/aistack/kits/file-upload-queue";

export default function FileUploadQueueDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <FileUpload uploadDelay={2500} simulateFailure />
    </div>
  );
}
