import { forwardRef, type ReactElement } from "react";
import { IconForge } from "./IconForge";
import type { IconComponentProps } from "./types";

export function createIcon(name: string, displayName: string) {
  const Component = forwardRef<SVGSVGElement, IconComponentProps>(
    (props: IconComponentProps, ref): ReactElement => {
      return <IconForge ref={ref} name={name} {...props} />;
    },
  );
  Component.displayName = displayName;
  return Component;
}
