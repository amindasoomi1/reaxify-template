import { Icon, Textfield } from "@/components";
import { rules } from "@/constants";
import { Card, Typography } from "reaxify/components";
import { useContextSelector } from "use-context-selector";
import { OnboardingContext } from ".";

export default function Email() {
  const email = useContextSelector(OnboardingContext, (s) => s.data.email);
  const handleSetData = useContextSelector(
    OnboardingContext,
    (s) => s.handleSetData,
  );

  return (
    <Card.Body className="space-y-page">
      <Typography variant="body-2" className="text-gray-500">
        Use your work email for team invites and notifications.
      </Typography>
      <Textfield
        label="Work email"
        rules={rules.email}
        value={email}
        required
        setValue={handleSetData("email")}
        type="email"
        prepend={<Icon name="Sms" className="size-4 text-gray-400" />}
        placeholder="you@company.com"
        autoFocus
      />
    </Card.Body>
  );
}