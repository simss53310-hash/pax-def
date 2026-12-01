import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: "outlined" | "elevated" | "filled";
  image?: string;
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  clickable?: boolean;
}

/** 단일 항목의 콘텐츠와 액션을 담는 카드. 내부 좌우 마진은 16 */
export function Card({ variant = "outlined", image, eyebrow, title, description, footer, clickable, className, children, ...rest }: CardProps) {
  return (
    <div className={cx("pd-card", className)} data-variant={variant} data-clickable={clickable || undefined} tabIndex={clickable ? 0 : undefined} {...rest}>
      {image && <img className="pd-card__media" src={image} alt="" />}
      {(eyebrow || title || description || children) && (
        <div className="pd-card__body">
          {eyebrow && <span className="pd-card__eyebrow">{eyebrow}</span>}
          {title && <h3 className="pd-card__title">{title}</h3>}
          {description && <p className="pd-card__desc">{description}</p>}
          {children}
        </div>
      )}
      {footer && <div className="pd-card__footer">{footer}</div>}
    </div>
  );
}
