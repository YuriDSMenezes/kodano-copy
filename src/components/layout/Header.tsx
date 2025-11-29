"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useClerk } from "@clerk/nextjs";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/app/(dashboard)/dashboard/components/theme-toggle";
import { OrganizationSwitcher } from "../organization/organization-switcher";

export function Header({ component }: { component?: React.ReactNode }) {
  const router = useRouter();
  const { signOut } = useClerk();

  const handleLogout = async () => {
    await signOut();
    router.push("/sign-in");
  };

  return (
    <header className="h-14 border-b px-4 flex items-center justify-between">
      <div className="flex items-center justify-center">
        {component}
        <Link href="/" className="font-semibold pl-4">Gateway Front</Link>
      </div>
      <div className="flex items-center gap-2">
        <OrganizationSwitcher />
        <ThemeToggle />
        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          className="text-(--dashboard-text-secondary) hover:bg-(--dashboard-bg-light)"
          aria-label="Sair do sistema"
        >
          <LogOut className="w-5 h-5" />
        </Button>
      </div>
    </header>
  );
}