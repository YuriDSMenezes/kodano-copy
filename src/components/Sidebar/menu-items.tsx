"use client";

import * as React from "react";
import { User, Shield, Building2, Mail } from "lucide-react";
import { NavTree, type NavGroup } from "./nav-tree";
import { usePathname } from "next/navigation";

const menuItems = [
  {
    title: "Meu Perfil",
    url: "/perfil",
    icon: User,
    isActive: true,
  },
  {
    title: "Segurança",
    url: "/seguranca",
    icon: Shield,
    isActive: true,
  },
  {
    title: "Empresas",
    url: "/empresas",
    icon: Building2,
    isActive: true,
  },
  {
    title: "Convites",
    url: "/convites",
    icon: Mail,
    isActive: true,
  },
];

export function MenuItems() {
  const pathname = usePathname();

  const groups: NavGroup[] = [
    {
      label: "Menu",
      items: menuItems.map((item) => ({
        title: item.title,
        url: item.url,
        icon: item.icon,
        isActive: item.isActive && pathname === item.url,
      })),
    },
  ];

  return <NavTree groups={groups} />;
}


