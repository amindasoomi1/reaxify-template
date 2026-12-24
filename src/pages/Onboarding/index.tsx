import { AuthAside, Icon, Logo } from "@/components";
import { appConfig } from "@/constants";
import { useObjectState, useStepper } from "@/hooks";
import { Layout } from "@/layouts";
import { IconName } from "@/types";
import {
  createElement,
  Dispatch,
  Fragment,
  SetStateAction,
  useMemo,
} from "react";
import { Form } from "react-form-rules";
import { Link, useNavigate } from "react-router-dom";
import { Button, Card, Progress, Stack, Typography } from "reaxify/components";
import { wait } from "reaxify/helpers";
import { usePersistedState } from "reaxify/hooks";
import { createContext } from "use-context-selector";
import Business from "./Business";
import Company from "./Company";
import Email from "./Email";
import Verify from "./Verify";

type Data = {
  email: string;
  code: string;
  companyHave: string;
  software: string;
  companyName: string;
  website: string;
};

type Step = {
  title: string;
  id: string;
  icon: IconName;
  subtitle: string;
  description: string;
  component: typeof Email;
};

type Context = {
  data: Data;
  setData: Dispatch<SetStateAction<Data>>;
  handleSetData: ReturnType<typeof useObjectState<Data>>;
};

export const OnboardingContext = createContext<Context>({
  data: {
    email: "",
    code: "",
    companyHave: "",
    software: "",
    companyName: "",
    website: "",
  },
  setData: () => {},
  handleSetData: () => () => {},
});

export default function Onboarding() {
  const steps = useMemo<Step[]>(
    () => [
      {
        title: "Email",
        id: "email",
        icon: "Sms",
        subtitle: "Your email",
        description: "We'll send a short verification code to this address.",
        component: Email,
      },
      {
        title: "Verify",
        id: "verify",
        icon: "ShieldTick",
        subtitle: "Verify email",
        description: "Enter the 6-digit code from your inbox.",
        component: Verify,
      },
      {
        title: "Business",
        id: "business",
        icon: "Building",
        subtitle: "Your business",
        description: "A few details so we can tailor your workspace.",
        component: Business,
      },
      {
        title: "Company",
        id: "company",
        icon: "Tag",
        subtitle: "Company profile",
        description: "Name and website — you can change these later.",
        component: Company,
      },
    ],
    [],
  );

  const navigate = useNavigate();
  const [data, setData, clearData] = usePersistedState<Data>(
    {
      email: "",
      code: "",
      companyHave: "",
      software: "",
      companyName: "",
      website: "",
    },
    { name: "onboarding-data", storage: "sessionStorage" },
  );
  const handleSetData = useObjectState(setData);

  const sendCode = () => {
    return true;
  };
  const verify = () => {
    return true;
  };
  const [activeStep, stepActions, stepStatus] = useStepper(
    steps,
    { name: "onboarding-step-index" },
    {
      onNext: (activeStep) => {
        if (activeStep.id === "email") return sendCode();
        if (activeStep.id === "verify") return verify();
      },
      onCompleted: async () => {
        navigate("/");
        await wait(500);
        stepActions.reset();
        clearData();
      },
    },
  );

  const continueLabel = stepStatus.isLastStep ? "Finish" : "Continue";

  return (
    <Layout>
      <Layout.Body className="min-h-svh w-full p-0 lg:grid lg:grid-cols-2">
        <AuthAside
          eyebrow="Get started"
          title="Create your workspace"
          description={`Set up ${appConfig.title} in a few steps. No credit card — just email, verify, and go.`}
          highlights={[
            { icon: "Sms", title: "Verify in seconds" },
            { icon: "Building", title: "Fit for your business" },
            { icon: "TickCircle", title: "Ready when you are" },
          ]}
        />

        <section className="flex min-h-svh flex-col items-center justify-center p-4 sm:p-6 lg:p-10">
          <Stack
            direction="column"
            className="mb-6 w-full max-w-md animate-fade-up gap-4 lg:hidden"
          >
            <Logo className="mx-auto h-8" />
            <Stack direction="column" className="gap-1 text-center">
              <Typography variant="heading-5" className="text-gray-900">
                Create account
              </Typography>
              <Typography variant="body-2" className="text-gray-500">
                Step {stepStatus.currentIndex + 1} of {stepStatus.totalSteps} ·{" "}
                {activeStep.title}
              </Typography>
            </Stack>
            <Progress value={stepStatus.progress} className="w-full" />
          </Stack>

          <Stack
            direction="column"
            className="mb-4 hidden w-full max-w-md animate-fade-down gap-2 lg:flex"
          >
            <Stack className="items-center justify-between gap-4">
              <span className="muted-label">
                Step {stepStatus.currentIndex + 1} of {stepStatus.totalSteps}
              </span>
              <Typography variant="body-3" className="font-medium text-primary">
                {activeStep.title}
              </Typography>
            </Stack>
            <Progress value={stepStatus.progress} className="h-1.5 w-full" />
          </Stack>

          <Card
            as={Form}
            onSubmit={stepActions.next}
            className="flex w-full min-h-112 max-w-md animate-fade-up flex-col border-0 *:data-[name='card-body']:flex-1"
          >
            <Card.Header>
              <Stack className="items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                  <Icon
                    name={activeStep.icon}
                    className="size-5 text-primary"
                  />
                </div>
                <Stack direction="column" className="gap-1">
                  <Typography variant="heading-5" className="text-gray-900">
                    {activeStep.subtitle}
                  </Typography>
                  <Typography variant="body-2" className="text-gray-500">
                    {activeStep.description}
                  </Typography>
                </Stack>
              </Stack>
            </Card.Header>

            <OnboardingContext.Provider value={{ data, setData, handleSetData }}>
              {createElement(activeStep.component ?? Fragment)}
            </OnboardingContext.Provider>

            <Card.Footer className="flex flex-col gap-4 border-t">
              <Button
                type="submit"
                className="w-full rounded-xl"
                size="lg"
              >
                {continueLabel}
                {stepStatus.isLastStep ? (
                  <Icon name="TickCircle" className="size-5" />
                ) : (
                  <Icon name="ArrowRight" className="size-5" />
                )}
              </Button>

              <Stack className="items-center justify-between gap-4">
                {!stepStatus.isFirstStep ? (
                  <Button
                    type="button"
                    variant="text"
                    color="dark"
                    size="sm"
                    className="inline-flex items-center gap-1 shadow-none"
                    onClick={stepActions.prev}
                  >
                    <Icon name="ArrowLeft" className="size-4" />
                    Back
                  </Button>
                ) : (
                  <Button
                    as={Link}
                    to="/login"
                    variant="text"
                    color="dark"
                    size="sm"
                    className="inline-flex items-center gap-1 shadow-none"
                  >
                    Sign in
                  </Button>
                )}
                <Typography variant="body-3" className="text-gray-400">
                  {Math.round(stepStatus.progress)}% complete
                </Typography>
              </Stack>
            </Card.Footer>
          </Card>
        </section>
      </Layout.Body>
    </Layout>
  );
}