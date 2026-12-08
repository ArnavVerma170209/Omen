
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

export default function DynamicBreadcrumb() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem className="text-white">
          <BreadcrumbLink href="/">
            <Image src="/omen.svg" height={20} width={20} alt="logo" />
          </BreadcrumbLink>
        </BreadcrumbItem>
        {segments.map((segment, index) => {
          const href = "/" + segments.slice(0, index + 1).join("/");
          const isLast = index === segments.length - 1;

          const label =
            breadcrumbLabels[segment] ??
            segment
              .replace(/-/g, " ")
              .replace(/\b\w/g, (char) => char.toUpperCase());

          return (
            <Fragment key={href}>
              <BreadcrumbSeparator />
              <BreadcrumbItem className="text-white  font-medium text-md">
                {isLast ? (
                  <BreadcrumbPage className="text-white font-medium text-md ">{label} </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={href} className="text-white">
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
