import logo from "@/assets/logos/logo.svg";
import { Icon, Image } from "@/components";
import { appConfig, navItems } from "@/constants";
import { Fragment, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Button,
  Card,
  Divider,
  Fill,
  Toggle,
  Tooltip,
  Typography,
} from "reaxify/components";
import { cn } from "reaxify/helpers";

type Props = {
  open: boolean;
  lgOpen: boolean;
  onShow: VoidFunction;
  onHide: VoidFunction;
  onShowLg: VoidFunction;
  onHideLg: VoidFunction;
};

export default function Sidebar({
  open,
  lgOpen,
  onHide,
  onShowLg,
}: Props) {
  const location = useLocation();
  const getInitActiveGroupIndex = () => {
    const pathname = location.pathname.replace(/^\//, "");
    const index = navItems.findIndex((e) =>
      e.items?.some((f) =>
        f.some((g) => pathname === g.to || pathname.startsWith(`${g.to}/`)),
      ),
    );
    return index === -1 ? 0 : index;
  };
  const [activeGroupIndex, setActiveGroupIndex] = useState(
    getInitActiveGroupIndex,
  );
  const activeGroup = navItems[activeGroupIndex];
  const handleSetActiveGroupIndex = (index: number) => {
    return () => {
      onShowLg();
      setActiveGroupIndex(index);
    };
  };
  return (
    <aside
      className={cn(
        "fixed inset-0 z-3 flex size-full gap-2 overflow-hidden p-(--gap) transition-colors [--ratio:-1] rtl:[--ratio:1] sm:gap-(--gap)",
        open
          ? "pointer-events-auto bg-dark/20 backdrop-blur-[2px]"
          : "pointer-events-none bg-transparent",
        "lg:pointer-events-none lg:bg-transparent lg:backdrop-blur-none",
      )}
    >
      <Card
        className={cn(
          "relative z-2 h-full w-(--sidebar-main-width) translate-x-(--x) rounded-2xl border-0 shadow-lg ring-1 ring-border/60 transition-[translate]",
          open
            ? "[--x:0]"
            : "[--x:calc(-100%-var(--gap))] rtl:[--x:calc(100%+var(--gap))] delay-150",
          "lg:pointer-events-auto lg:[--x:0] rtl:lg:[--x:0]",
        )}
      >
        <Card.Body className="flex h-full flex-col items-center justify-start overflow-auto py-5">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10">
            <Image src={logo} alt={appConfig.title} className="block size-7" />
          </div>
          <ul className="w-full flex-1 space-y-2 overflow-auto pt-6 xl:pt-8">
            {navItems.map((e, i) => {
              const active = i === activeGroupIndex;
              return (
                <li key={e.label} className="flex items-center justify-center">
                  <Toggle anchor triggerOn="hover">
                    <Toggle.Trigger>
                      <Button
                        type="button"
                        variant="text"
                        color={active ? "primary" : "dark"}
                        className={cn(
                          "size-11 rounded-xl shadow-none transition-colors",
                          active
                            ? "bg-primary text-white hover:bg-primary"
                            : "text-gray-500 hover:bg-gray-100 hover:text-gray-800",
                        )}
                        onClick={handleSetActiveGroupIndex(i)}
                        size="icon"
                      >
                        <Icon name={e.icon} className="size-5" variant="Bulk" />
                      </Button>
                    </Toggle.Trigger>
                    <Toggle.Content>
                      <Tooltip placement="end" className="z-3">
                        <Tooltip.Content>{e.label}</Tooltip.Content>
                        <Tooltip.Arrow />
                      </Tooltip>
                    </Toggle.Content>
                  </Toggle>
                </li>
              );
            })}
          </ul>
        </Card.Body>
      </Card>
      <Card
        className={cn(
          "relative z-1 h-full w-(--sidebar-prime-width) translate-x-(--x) rounded-2xl border-0 shadow-lg ring-1 ring-border/60 transition-[translate]",
          open
            ? "[--x:0] delay-150"
            : "[--x:calc(-100%-var(--sidebar-main-width)-var(--gap)*2)] rtl:[--x:calc(100%+var(--sidebar-main-width)+var(--gap)*2)]",
          "lg:delay-[0ms]",
          lgOpen
            ? "lg:pointer-events-auto lg:[--x:0] rtl:lg:[--x:0]"
            : "lg:pointer-events-none lg:[--x:calc(-100%-var(--sidebar-main-width)-var(--gap)*2)] rtl:lg:[--x:calc(100%+var(--sidebar-main-width)+var(--gap)*2)]",
        )}
      >
        <Card.Body className="flex h-full flex-col items-start justify-start overflow-auto">
          <div className="flex h-16 w-full items-center border-b border-border/60 px-4">
            <Typography
              variant="body-1"
              className="flex-1 truncate font-semibold text-gray-900"
            >
              {activeGroup?.label}
            </Typography>
          </div>
          <Fill className="w-full overflow-auto px-3 py-3">
            {activeGroup?.items?.map((e, i) => (
              <Fragment key={i}>
                <ul className="w-full space-y-0.5">
                  {e.map((e) => (
                    <li key={e.to} className="h-fit w-full">
                      <NavLink
                        to={e.to}
                        className={({ isActive }) =>
                          cn(
                            "flex h-9 w-full items-center rounded-lg px-3 text-sm font-medium transition-colors",
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
                          )
                        }
                        onClick={onHide}
                      >
                        {e.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
                <Divider className="my-3 last:hidden" />
              </Fragment>
            ))}
          </Fill>
        </Card.Body>
      </Card>
      <button
        type="button"
        className="absolute inset-0 size-full cursor-default opacity-0 lg:hidden"
        onClick={onHide}
        aria-label="Close menu"
      />
    </aside>
  );
}