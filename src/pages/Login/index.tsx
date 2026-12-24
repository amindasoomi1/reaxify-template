import { auth } from "@/apis";
import { AuthAside, Icon, Logo, Textfield } from "@/components";
import { appConfig, rules } from "@/constants";
import { useObjectState } from "@/hooks";
import { Layout } from "@/layouts";
import { IconName } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Form } from "react-form-rules";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import {
  Button,
  Card,
  Divider,
  Stack,
  Switch,
  Typography,
} from "reaxify/components";

const socialProviders = [
  { label: "Google", icon: "Global" as IconName },
  { label: "Apple", icon: "Apple" as IconName },
  { label: "GitHub", icon: "Code" as IconName },
];

export default function Login() {
  const { mutate, isPending } = useMutation({
    mutationFn: auth.login,
    onSuccess: () => {
      toast.success("success");
    },
  });
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const handleSetData = useObjectState(setData);
  const [rememberMe, setRememberMe] = useState(false);

  const submit = () => {
    mutate(data);
  };

  return (
    <Layout>
      <Layout.Body className="min-h-svh w-full p-0 lg:grid lg:grid-cols-2">
        <AuthAside
          eyebrow="Welcome back"
          title="Sign in to your workspace"
          description={`Continue to ${appConfig.title} — the same calm, focused dashboard your team uses every day.`}
        />

        <section className="flex min-h-svh flex-col items-center justify-center p-4 sm:p-6 lg:p-10">
          <Stack
            direction="column"
            className="mb-6 w-full max-w-md animate-fade-up gap-4 lg:hidden"
          >
            <Logo className="mx-auto h-8" />
            <Stack direction="column" className="gap-1 text-center">
              <Typography variant="heading-5" className="text-gray-900">
                Welcome back
              </Typography>
              <Typography variant="body-2" className="text-gray-500">
                Sign in to {appConfig.title}
              </Typography>
            </Stack>
          </Stack>

          <Card
            as={Form}
            onSubmit={submit}
            className="w-full max-w-md animate-fade-up border-0"
          >
            <Card.Header className="hidden lg:block">
              <Stack direction="column" className="gap-1">
                <span className="muted-label">Account</span>
                <Typography variant="heading-5" className="text-gray-900">
                  Sign in
                </Typography>
                <Typography variant="body-2" className="text-gray-500">
                  Use your work email and password
                </Typography>
              </Stack>
            </Card.Header>

            <Card.Body className="space-y-page">
              <Textfield
                label="Email"
                value={data.email}
                setValue={handleSetData("email")}
                rules={rules.email}
                required
                type="email"
                autoFocus
                prepend={<Icon name="Sms" className="size-4 text-gray-400" />}
                placeholder="you@company.com"
              />

              <Stack direction="column" className="gap-2">
                <Textfield
                  label="Password"
                  value={data.password}
                  setValue={handleSetData("password")}
                  required
                  type="password"
                  prepend={
                    <Icon name="Lock" className="size-4 text-gray-400" />
                  }
                  placeholder="Your password"
                />
                <Stack className="items-center justify-between gap-4">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <Switch
                      checked={rememberMe}
                      onChange={setRememberMe}
                      size="sm"
                      color="primary"
                    />
                    <Typography variant="body-2" className="text-gray-600">
                      Remember me
                    </Typography>
                  </label>
                  <Button
                    type="button"
                    variant="text"
                    color="primary"
                    size="sm"
                    className="shadow-none"
                  >
                    Forgot password?
                  </Button>
                </Stack>
              </Stack>

              <Button
                type="submit"
                className="w-full rounded-xl"
                size="lg"
                loading={isPending}
              >
                Continue
                <Icon name="ArrowRight" className="size-5" />
              </Button>

              <Stack className="items-center gap-3">
                <Divider className="flex-1" />
                <Typography variant="body-3" className="shrink-0 text-gray-400">
                  or
                </Typography>
                <Divider className="flex-1" />
              </Stack>

              <div className="grid grid-cols-3 gap-3">
                {socialProviders.map((provider) => (
                  <Button
                    key={provider.label}
                    type="button"
                    variant="outline"
                    color="dark"
                    size="sm"
                    className="w-full rounded-xl"
                    aria-label={provider.label}
                  >
                    <Icon name={provider.icon} className="size-4" />
                  </Button>
                ))}
              </div>
            </Card.Body>

            <Card.Footer className="flex justify-center items-center gap-1 border-t">
              <Typography variant="body-2" className="text-gray-500">
                New here?
              </Typography>
              <Button
                as={Link}
                to="/onboarding"
                variant="text"
                color="primary"
                size="sm"
                className="shadow-none"
              >
                Create account
              </Button>
            </Card.Footer>
          </Card>

          <Typography
            variant="body-3"
            className="mt-6 text-center text-gray-400 lg:hidden"
          >
            &copy; {new Date().getFullYear()} {appConfig.title}
          </Typography>
        </section>
      </Layout.Body>
    </Layout>
  );
}
