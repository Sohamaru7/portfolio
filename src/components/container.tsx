import type { ComponentPropsWithoutRef, ElementType } from "react";

const widths = {
  measure: "max-w-measure",
  content: "max-w-content",
  wide: "max-w-wide",
} as const;

type ContainerProps<T extends ElementType> = {
  as?: T;
  size?: keyof typeof widths;
} & ComponentPropsWithoutRef<T>;

export function Container<T extends ElementType = "div">({
  as,
  size = "content",
  className = "",
  ...props
}: ContainerProps<T>) {
  const Tag = as ?? "div";
  return (
    <Tag
      className={`mx-auto w-full px-gutter ${widths[size]} ${className}`}
      {...props}
    />
  );
}
