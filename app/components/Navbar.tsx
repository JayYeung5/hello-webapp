"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkStyle = (path: string) => ({
    marginRight: "24px",
    paddingBottom: "4px",
    borderBottom: pathname === path ? "2px solid #2563eb" : "2px solid transparent",
    color: pathname === path ? "#2563eb" : "#111",
    fontWeight: pathname === path ? "600" : "400",
    textDecoration: "none",
  });

  return (
    <nav
      style={{
        padding: "16px 24px",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        backgroundColor: "#fafafa",
      }}
    >
      <Link href="/" style={linkStyle("/")}>
        Games
      </Link>

      <Link href="/props" style={linkStyle("/props")}>
        Player Props
      </Link>
    </nav>
  );
}