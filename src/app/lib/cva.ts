import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cx = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const btn = (variants?: { intent?: "ghost" | "outline"; size?: "sm" | "md" }) => {
  const { intent = "ghost", size = "sm" } = variants ?? {};
  return cx(
    "dib f6 ttn button-reset pointer",
    intent === "outline" ? "bg-transparent ba br1" : "bg-transparent",
    size === "md" ? "ph3 pv2" : "ph2 pv1"
  );
};

export const navLink = (active: boolean) =>
  cx("db f5 nav-link", active ? "fw6 active-link" : "");

export type ChipColor = "default" | "subtle" | "tag";

export const chip = (color: ChipColor = "default") =>
  cx("dib f6 br1", color === "subtle" ? "subtle-chip" : color === "tag" ? "tag-chip" : "");
