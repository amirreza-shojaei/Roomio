import type { ReactNode } from "react";

/**
 * Auth route group layout — no GuestGuard here.
 * Login uses GuestGuard on its own page/layout segment;
 * change-password must remain reachable for authenticated users
 * with must_change_password=true.
 */
export default function AuthLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <>{children}</>;
}
