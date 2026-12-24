import { Icon, Logo } from "@/components";
import { appConfig } from "@/constants";
import { IconName } from "@/types";
import { Stack, Typography } from "reaxify/components";
import { ClassNameProps } from "reaxify/types";
import { cn } from "reaxify/helpers";

type Highlight = {
  icon: IconName;
  title: string;
};

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  highlights?: Highlight[];
} & ClassNameProps;

const defaultHighlights: Highlight[] = [
  { icon: "Chart", title: "Live analytics" },
  { icon: "Shield", title: "Secure workspace" },
  { icon: "People", title: "Built for teams" },
];

export default function AuthAside({
  eyebrow,
  title,
  description,
  highlights = defaultHighlights,
  className,
}: Props) {
  return (
    <aside
      className={cn(
        "relative hidden flex-col justify-between overflow-hidden bg-gray-900 p-10 text-white lg:flex",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/80 via-gray-900 to-gray-950" />
      <div className="pointer-events-none absolute -top-32 end-0 size-96 rounded-full bg-primary/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 start-0 size-72 rounded-full bg-info/20 blur-3xl" />

      <Stack direction="column" className="relative z-1 gap-10">
        <Logo className="h-8 brightness-0 invert" />
        <Stack direction="column" className="max-w-md gap-3">
          <span className="muted-label text-white/50">{eyebrow}</span>
          <Typography variant="heading-3" className="text-white">
            {title}
          </Typography>
          <Typography variant="body-1" className="text-white/70">
            {description}
          </Typography>
        </Stack>

        <ul className="flex flex-col gap-3">
          {highlights.map((item) => (
            <li key={item.title}>
              <Stack className="items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
                <div className="flex size-9 items-center justify-center rounded-lg bg-white/10">
                  <Icon name={item.icon} className="size-4 text-white" />
                </div>
                <Typography variant="body-2" className="font-medium text-white">
                  {item.title}
                </Typography>
              </Stack>
            </li>
          ))}
        </ul>
      </Stack>

      <Typography variant="body-3" className="relative z-1 text-white/45">
        &copy; {new Date().getFullYear()} {appConfig.title}
      </Typography>
    </aside>
  );
}