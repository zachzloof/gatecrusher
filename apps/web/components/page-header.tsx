import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  /** One line under the title: what the page is, or its live totals. */
  description?: ReactNode;
  /** The page's single primary action, if it has one. */
  action?: ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <header className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="min-w-0">
        <h1 className="type-stamp text-2xl text-balance text-text">{title}</h1>
        {description !== undefined && (
          <p className="mt-1.5 max-w-prose text-13 text-text-muted">{description}</p>
        )}
      </div>
      {action}
    </header>
  );
}
