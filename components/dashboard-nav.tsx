"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { LayoutDashboard } from "lucide-react";
import Logo from "@/app/public/Logo.png";

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-4">
      <Link
        href="/dashboard"
        className="flex items-center gap-2"
      >
        <Image
          src={Logo}
          alt="Расчёт"
          width={50}
          height={50}
          priority
          className="rounded-md"
        />
      </Link>

      
    </nav>
  );
}
