import { Dispatch, FormEvent } from "react";
import { ClassNameProps } from "reaxify/types";
import { twMerge } from "tailwind-merge";
import Icon from "./Icon";

type Props = {
  value?: string | null;
  setValue?: Dispatch<string | null>;
} & ClassNameProps;

export default function SearchBox({ className }: Props) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
  };
  return (
    <form
      onSubmit={handleSubmit}
      className={twMerge(
        "hidden h-10 w-full max-w-xs items-center gap-2 rounded-xl border border-transparent bg-gray-100/90 px-3 transition-colors focus-within:border-primary/25 focus-within:bg-white lg:flex",
        className,
      )}
    >
      <Icon name="SearchNormal1" className="size-4 shrink-0 text-gray-400" />
      <input
        type="search"
        className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
        placeholder="Search..."
        aria-label="Search"
      />
      <kbd className="hidden rounded-md border border-gray-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-gray-400 xl:inline">
        /
      </kbd>
    </form>
  );
}