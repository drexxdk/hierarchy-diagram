import type { RefObject } from "react";
export default function useLineWidthDpi(lineWidth: number, targetRef?: RefObject<HTMLElement | null> | null): {
    isLoading: boolean;
    lineWidthDpi: number;
};
