"use client";

import { ArrowUp, Paperclip, Square, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileUpload, FileUploadContent, FileUploadTrigger } from "@/registry/aistack/chat/file-upload";
import {
  PromptInput,
  PromptInputAction,
  PromptInputActions,
  PromptInputTextarea,
} from "@/registry/aistack/chat/prompt-input";

export default function FileUploadDemo() {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleSubmit = () => {
    if (input.trim() || files.length > 0) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setInput("");
        setFiles([]);
      }, 2000);
    }
  };

  return (
    <FileUpload onFilesAdded={(added) => setFiles((prev) => [...prev, ...added])} accept=".jpg,.jpeg,.png,.pdf,.docx">
      <PromptInput
        value={input}
        onValueChange={setInput}
        isLoading={isLoading}
        onSubmit={handleSubmit}
        className="w-full max-w-sm"
      >
        {files.length > 0 && (
          <div className="grid grid-cols-2 gap-2 pb-2">
            {files.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex w-full items-center justify-between gap-2 rounded-lg bg-secondary px-3 py-2 text-sm"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-2">
                  <Paperclip className="size-4" />
                  <span className="max-w-[80px] truncate text-sm">{file.name}</span>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => setFiles((prev) => prev.filter((_, i) => i !== index))}
                  className="rounded-full p-1 hover:bg-secondary/50"
                >
                  <X className="size-4" />
                </button>
              </div>
            ))}
          </div>
        )}
        <PromptInputTextarea placeholder="Type a message or drop files..." />
        <PromptInputActions className="flex items-center justify-between gap-2 pt-2">
          <PromptInputAction tooltip="Attach files">
            <FileUploadTrigger asChild>
              <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-2xl hover:bg-secondary-foreground/10">
                <Paperclip className="size-5 text-primary" />
              </div>
            </FileUploadTrigger>
          </PromptInputAction>
          <PromptInputAction tooltip={isLoading ? "Stop generation" : "Send message"}>
            <Button variant="default" size="icon" className="h-8 w-8 rounded-full" onClick={handleSubmit} aria-label="Send">
              {isLoading ? <Square className="size-5 fill-current" /> : <ArrowUp className="size-5" />}
            </Button>
          </PromptInputAction>
        </PromptInputActions>
      </PromptInput>
      <FileUploadContent>
        <div className="flex min-h-[200px] w-full items-center justify-center backdrop-blur-sm">
          <div className="m-4 w-full max-w-md rounded-lg border bg-background/90 p-8 shadow-lg">
            <h3 className="mb-2 text-center text-base font-medium">Drop files to upload</h3>
            <p className="text-center text-sm text-muted-foreground">Release to add files to your message</p>
          </div>
        </div>
      </FileUploadContent>
    </FileUpload>
  );
}
