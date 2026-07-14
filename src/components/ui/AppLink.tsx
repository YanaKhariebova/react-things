import type { MouseEvent, ReactNode } from "react";
import { navigateTo } from "../../router";

type AppLinkProps = {
  children: ReactNode;
  className?: string;
  to: string;
};

export function AppLink({ children, className, to }: AppLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    navigateTo(to);
  }

  return (
    <a className={className} href={to} onClick={handleClick}>
      {children}
    </a>
  );
}
