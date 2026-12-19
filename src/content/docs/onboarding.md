Composable multi-step onboarding with step indicator, feature carousel, choice group and tips.

### When to use

- Onboarding is a set of composable React primitives for shadcn/ui
- Use it for signup, first-run setup, or account personalization screens in SaaS apps

### Usage

```tsx
import {
  Onboarding,
  FeatureCarousel,
  ChoiceGroup,
  TipsList,
  useOnboarding,
} from "@/components/ui/onboarding";
```

```tsx
<Onboarding totalSteps={3} onComplete={() => console.log("done")}>
  <Onboarding.StepIndicator />

  <Onboarding.Step step={1}>
    <Onboarding.Header title="Welcome" description="Here's what you can do" />
  </Onboarding.Step>

  <Onboarding.Step step={2}>
    <Onboarding.Header title="Personalize" description="Choose your role" />
    <ChoiceGroup name="role" onValueChange={(v) => setRole(v)}>
      <ChoiceGroup.Item value="designer">Designer</ChoiceGroup.Item>
      <ChoiceGroup.Item value="developer">Developer</ChoiceGroup.Item>
    </ChoiceGroup>
  </Onboarding.Step>

  <Onboarding.Step step={3}>
    <Onboarding.Header title="You're ready!" description="A few tips" />
    <TipsList title="Tips">
      <TipsList.Item number={1}>Be specific with your prompts.</TipsList.Item>
    </TipsList>
  </Onboarding.Step>

  <Onboarding.Navigation completeLabel="Get Started" />
</Onboarding>
```
