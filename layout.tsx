import type { ReactNode } from "react";
import Link from "next/link";
import { routes } from "../routeTree";
import "./globals.css";

export const metadata = { title: "Athena Tutors" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en"><body>
      <header><nav aria-label="Main navigation"><Link href={routes.home}>Athena Tutors</Link></nav></header>
      <main>{children}</main>
    </body></html>
  );
}
