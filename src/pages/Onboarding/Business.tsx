import { Icon, Textfield } from "@/components";
import { Card } from "reaxify/components";
import { useContextSelector } from "use-context-selector";
import { OnboardingContext } from ".";

export default function Business() {
  const data = useContextSelector(OnboardingContext, (s) => s.data);
  const handleSetData = useContextSelector(
    OnboardingContext,
    (s) => s.handleSetData,
  );

  return (
    <Card.Body className="space-y-page">
      <Textfield
        label="Type of business"
        value={data.companyHave}
        setValue={handleSetData("companyHave")}
        required
        prepend={<Icon name="Building" className="size-4 text-gray-400" />}
        placeholder="Retail, gym, agency..."
        autoFocus
      />
      <Textfield
        label="Tools you use today"
        value={data.software}
        setValue={handleSetData("software")}
        required
        prepend={<Icon name="Code" className="size-4 text-gray-400" />}
        placeholder="Excel, Shopify..."
      />
    </Card.Body>
  );
}