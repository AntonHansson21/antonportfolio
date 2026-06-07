"use client";

import { useRouter } from "next/navigation";
import type { ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"a"> & {
  href: string;
};

/**
 * Drop-in replacement for <a> / next/link that wraps cross-page navigations
 * in the View Transitions API (wipe animation defined in globals.css).
 * Anchor-only links (#id) are left alone so smooth-scroll still works.
 */
export default function TransitionLink({ href, children, onClick, ...rest }: Props) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    // Let browser handle anchor-only and mailto links normally
    if (href.startsWith("#") || href.startsWith("mailto:")) return;

    e.preventDefault();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (typeof document !== "undefined" && "startViewTransition" in document) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (document as any).startViewTransition(() => router.push(href));
    } else {
      router.push(href);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
