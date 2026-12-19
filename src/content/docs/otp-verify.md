A one-time code form with auto-advancing digit boxes and verify states.

### Usage

```tsx showLineNumbers
import OtpVerify from "@/components/ui/otp-verify"
```

```tsx showLineNumbers
<OtpVerify
  delay={3500}
  cardTitle="Multifactor Authentication"
  cardDescription="Each user's self-serve multifactor settings are enforced automatically during sign-in."
  whileHover={false}
/>
```

### Props

| Prop              | Type      | Default                                                                                    | Description                                                                          |
| ----------------- | --------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `delay`           | `number`  | `3500`                                                                                     | Time interval (in ms) after which the OTP animation resets                           |
| `cardTitle`       | `string`  | `"Multifactor Authentication"`                                                             | Title displayed at the bottom of the card                                            |
| `cardDescription` | `string`  | `"Each user's self-serve multifactor settings are enforced automatically during sign-in."` | Description text displayed below the title                                           |
| `whileHover`      | `boolean` | `false`                                                                                    | When true, animations only trigger on hover. When false, animations run continuously |

