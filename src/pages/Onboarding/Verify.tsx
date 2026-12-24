import { Icon, Textfield } from "@/components";
import { rules } from "@/constants";
import { Button, Card, Stack, Typography } from "reaxify/components";
import { useContextSelector } from "use-context-selector";
import { OnboardingContext } from ".";

export default function Verify() {
  const verifyCode = useContextSelector(OnboardingContext, (s) => s.data.code);
  const email = useContextSelector(OnboardingContext, (s) => s.data.email);
  const handleSetData = useContextSelector(
    OnboardingContext,
    (s) => s.handleSetData,
  );

  return (
    <Card.Body className="space-y-page">
      <div className="rounded-xl bg-gray-50 px-4 py-3 ring-1 ring-border/60">
        <Typography variant="body-3" className="text-gray-500">
          Sent to
        </Typography>
        <Typography variant="body-2" className="font-medium text-gray-900">
          {email || "your email"}
        </Typography>
      </div>

      <Textfield
        label="Verification code"
        rules={rules.verifyCode}
        required
        value={verifyCode}
        setValue={handleSetData("code")}
        prepend={<Icon name="ShieldTick" className="size-4 text-gray-400" />}
        placeholder="000000"
        autoFocus
      />

      <Stack className="items-center justify-center gap-1">
        <Typography variant="body-3" className="text-gray-500">
          Didn&apos;t get it?
        </Typography>
        <Button
          type="button"
          variant="text"
          color="primary"
          size="sm"
          className="shadow-none"
        >
          Resend code
        </Button>
      </Stack>
    </Card.Body>
  );
}