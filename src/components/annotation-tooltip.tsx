"use client";

import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type AnnotationTooltipProps = {
  annotation: string;
  children: React.ReactNode;
};

export function AnnotationTooltip({
  annotation,
  children,
}: AnnotationTooltipProps) {
  const [open, setOpen] = useState(false);

  return (
    <Tooltip open={open}>
      <TooltipTrigger asChild>
        <button
          type="button"
          className="annotation-trigger"
          onClick={(event) => {
            event.preventDefault();
            setOpen((prev) => !prev);
          }}
          onBlur={() => setOpen(false)}
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent className="annotation-tooltip" side="top" align="center">
        {annotation}
      </TooltipContent>
    </Tooltip>
  );
}
