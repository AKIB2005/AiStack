"use client";

import {
  type AIState,
  useSimulatedAmplitude,
} from "@/registry/aistack/smooth/ai-state-core";
import VoiceOrb from "@/registry/aistack/smooth/voice-orb";

const StateScene = ({ state }: { state: AIState }) => {
  const amplitude = useSimulatedAmplitude(state);

  return (
    <div className="flex items-center justify-center p-8">
      <VoiceOrb amplitude={amplitude} size="120px" state={state} />
    </div>
  );
};

const IdleDemo = () => <StateScene state="idle" />;
const ListeningDemo = () => <StateScene state="listening" />;
const ThinkingDemo = () => <StateScene state="thinking" />;
const StreamingDemo = () => <StateScene state="streaming" />;
const DoneDemo = () => <StateScene state="done" />;
const ErrorDemo = () => <StateScene state="error" />;

export const demoScenes = {
  Done: DoneDemo,
  Error: ErrorDemo,
  Features: IdleDemo,
  Idle: IdleDemo,
  Listening: ListeningDemo,
  Streaming: StreamingDemo,
  Thinking: ThinkingDemo,
};

export default function VoiceOrbDemo() {
  return <IdleDemo />;
}
