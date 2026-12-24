import { Icon, SearchBox } from "@/components";
import { Avatar, Button, Card, Stack, Typography } from "reaxify/components";
import { cn } from "reaxify/helpers";

type Props = {
  onToggle: VoidFunction;
  onToggleLg: VoidFunction;
};

export default function Header({ onToggle, onToggleLg }: Props) {
  return (
    <header className="sticky top-0 z-2 w-full py-(--gap) transition-[padding]">
      <Card className="overflow-hidden rounded-2xl border-0 p-0! shadow-sm ring-1 ring-border/70">
        <Card.Body className="flex h-(--header-height) items-center gap-3 px-(--gap)! py-0!">
          <Button
            type="button"
            variant="text"
            color="dark"
            size="icon"
            className="shrink-0 lg:hidden"
            onClick={onToggle}
            aria-label="Open menu"
          >
            <Icon name="HambergerMenu" className="size-5" />
          </Button>
          <Button
            type="button"
            variant="text"
            color="dark"
            size="icon"
            className="hidden shrink-0 lg:inline-flex"
            onClick={onToggleLg}
            aria-label="Toggle sidebar"
          >
            <Icon name="HambergerMenu" className="size-5" />
          </Button>

          <Stack
            direction="column"
            className="hidden min-w-0 flex-1 gap-0 sm:flex"
          >
            <span className="muted-label">Workspace</span>
            <Typography
              variant="body-1"
              className="truncate font-semibold text-gray-900"
            >
              Good morning, Amin
            </Typography>
          </Stack>

          <span className="flex-1 sm:hidden" />

          <SearchBox className="ms-auto max-w-none sm:max-w-56 lg:max-w-xs" />

          <Button
            type="button"
            variant="text"
            color="dark"
            size="icon"
            className="relative shrink-0"
            aria-label="Notifications"
          >
            <Icon name="Notification" variant="Bulk" className="size-5" />
            <span
              className={cn(
                "absolute top-1.5 end-1.5 size-2 rounded-full bg-danger ring-2 ring-white",
              )}
            />
          </Button>

          <Avatar size="sm" className="shrink-0 ring-2 ring-gray-100">
            <Avatar.Fallback>AD</Avatar.Fallback>
          </Avatar>
        </Card.Body>
      </Card>
    </header>
  );
}