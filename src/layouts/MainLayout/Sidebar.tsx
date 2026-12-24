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
  // onShow,
  onHide,
  onShowLg,
  // onHideLg,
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
        "fixed flex gap-(--gap) p-(--gap) inset-0 size-full z-3 overflow-hidden transition-colors [--ratio:-1] rtl:[--ratio:1]",
        open
          ? "bg-black/10 pointer-events-auto"
          : "bg-transparent pointer-events-none",
        "lg:bg-transparent lg:pointer-events-none",
      )}
    >
      <Card
        className={cn(
          "relative w-(--sidebar-main-width) translate-x-(--x) h-full transition-[translate] z-2",
          open
            ? "[--x:0]"
            : "[--x:calc(-100%-var(--gap))] rtl:[--x:calc(100%+var(--gap))] delay-150",
          "lg:[--x:0] rtl:lg:[--x:0] lg:pointer-events-auto",
        )}
      >
        <Card.Body className="flex flex-col h-full items-center justify-start overflow-auto">
          <Image src={logo} alt={appConfig.title} className="block size-10" />
          <ul className="w-full flex-1 space-y-4 lg:space-y-3 xl:pt-5 2xl:space-y-4 pt-5 overflow-auto">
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
                          "size-11 rounded-lg shadow-none",
                          active ? "bg-light-primary" : "text-gray-500",
                        )}
                        onClick={handleSetActiveGroupIndex(i)}
                        size="icon"
                      >
                        <Icon name={e.icon} className="size-6" variant="Bulk" />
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
          "relative w-(--sidebar-prime-width) translate-x-(--x) h-full transition-[translate] z-1",
          open
            ? "[--x:0] delay-150"
            : "[--x:calc(-100%-var(--sidebar-main-width)-var(--gap)*2)] rtl:[--x:calc(100%+var(--sidebar-main-width)+var(--gap)*2)]",
          "lg:delay-[0ms]",
          lgOpen
            ? "lg:[--x:0] rtl:lg:[--x:0] lg:pointer-events-auto"
            : "lg:[--x:calc(-100%-var(--sidebar-main-width)-var(--gap)*2)] rtl:lg:[--x:calc(100%+var(--sidebar-main-width)+var(--gap)*2)]",
        )}
      >
        <Card.Body className="flex flex-col h-full items-start justify-start overflow-auto">
          <div className="w-full h-16 flex items-center px-4">
            <Typography
              variant="body-2"
              className="flex-1 truncate tracking-wider text-base text-gray-800"
            >
              {activeGroup?.label}
            </Typography>
          </div>
          <Fill className="w-full overflow-auto px-4">
            {activeGroup?.items?.map((e, i) => (
              <Fragment key={i}>
                <ul className="w-full">
                  {e.map((e) => (
                    <li key={e.to} className="w-full h-fit">
                      <NavLink
                        to={e.to}
                        className="flex items-center w-full h-8.5 text-[0.8125rem] text-gray-600 font-normal transition-colors hover:text-gray-900 [&.active]:text-primary [&.active]:font-medium"
                        onClick={onHide}
                      >
                        {e.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
                <Divider className="my-2.5 last:hidden" />
              </Fragment>
            ))}
          </Fill>
        </Card.Body>
      </Card>
      <button
        type="button"
        className="absolute inset-0 size-full opacity-0 cursor-default lg:hidden"
        onClick={onHide}
      />
    </aside>
  );
}
