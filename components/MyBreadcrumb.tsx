
"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Image from "next/image";

const breadcrumbLabels: Record<string, string> = {
  dashboard: "Dashboard",
  forms: "Forms",
  settings: "Settings",
  responses: "Responses",
  profile: "Profile",
};

type DynamicBreadcrumbProps = {
  currentLabel?: string;
  variant?: "dark" | "light";
};

export default function DynamicBreadcrumb({
  currentLabel,
  variant = "dark",
}: DynamicBreadcrumbProps) {
  const pathname = usePathname();
  const textClass = variant === "light" ? "text-slate-600" : "text-white";
  const currentTextClass =
    variant === "light" ? "text-slate-900" : "text-white";

  const segments = pathname.split("/").filter(Boolean);

  return (
    <Breadcrumb>
      <BreadcrumbList className={textClass}>
        <BreadcrumbItem className={textClass}>
          <BreadcrumbLink href="/">
            <Image
              src="/omen.svg"
              height={20}
              width={20}
              alt="Omen"
              className={variant === "light" ? "brightness-0" : undefined}
            />
          </BreadcrumbLink>
        </BreadcrumbItem>
        {segments.map((segment, index) => {
          const href = "/" + segments.slice(0, index + 1).join("/");
          const isLast = index === segments.length - 1;

          const label =
            isLast && currentLabel
              ? currentLabel
              : breadcrumbLabels[segment] ??
                segment
                  .replace(/-/g, " ")
                  .replace(/\b\w/g, (char) => char.toUpperCase());

          return (
            <Fragment key={href}>
              <BreadcrumbSeparator className={textClass} />
              <BreadcrumbItem className={`${textClass} font-medium text-md`}>
                {isLast ? (
                  <BreadcrumbPage className={`${currentTextClass} font-medium text-md`}>
                    {label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={href} className={textClass}>
                    {label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
