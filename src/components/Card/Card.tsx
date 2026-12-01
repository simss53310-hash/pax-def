import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: "outline" | "elevated" | "filled";
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  /** hover 시 떠오르는 인터랙션 */
  interactive?: boolean;
}

export function Card({ variant = "outline", title, description, footer, interactive, className, children, ...rest }: CardProps) {
  return (
    <div className={cx("fd-card", className)} data-variant={variant} data-interactive={interactive || undefined} {...rest}>
      {title && <h3 className="fd-card__title">{title}</h3>}
      {description && <p className="fd-card__desc">{description}</p>}
      {children}
      {footer && <div className="fd-card__footer">{footer}</div>}
    </div>
  );
}
