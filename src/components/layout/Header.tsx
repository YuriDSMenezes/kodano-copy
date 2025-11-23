"use client";
import Link from "next/link";
import { ThemeToggle } from "../Dashboard/theme-toggle";

export function Header() {
  return (
    <header className="h-14 border-b px-4 flex items-center justify-between">
      <Link href="/" className="font-semibold pl-14">Gateway Front</Link>
      <ThemeToggle />
    </header>
  );
}