"use client";

import ConfirmationMessage from "@/registry/aistack/anim/confirmation-message";

export default function ConfirmationMessageDemo() {
  return (
    <ConfirmationMessage
      successMessage="Process Successful"
      labelName="AiStack"
      labelMessage={`The Confirmation Message component is a sleek, animated UI element that displays a checkmark with a success message.
      It expands to reveal a personalized detailed description of the process.`}
    />
  );
}
