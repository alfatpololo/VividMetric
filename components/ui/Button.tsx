import Link from "next/link";
import { cn } from "@/lib/cn";

type Common = {
  children: React.ReactNode;
  className?: string;
};

export function ButtonPrimary({
  children,
  className,
  href,
  ...buttonProps
}: Common & { href?: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = cn("vm-btn-primary", className);
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}

export function ButtonSecondary({
  children,
  className,
  href,
  ...buttonProps
}: Common & { href?: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = cn("vm-btn-secondary", className);
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
