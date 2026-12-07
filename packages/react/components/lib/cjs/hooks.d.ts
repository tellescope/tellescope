import React from "react";
import { LoadedData } from "@tellescope/types-utilities";
export declare const useLoadedState: <T, D = {}>(fetch?: ((d: Partial<D>) => Promise<void | T>) | undefined, dependencies?: D | undefined) => [LoadedData<T>, React.SetStateAction<LoadedData<T>>];
export interface SearchAPIProps<T> {
    searchAPI?: (args: {
        search: {
            query: string;
        };
    }) => Promise<T[]>;
    onLoad?: (results: T[]) => void;
    debounceMS?: number;
}
export declare const useSearchAPI: <T>({ query, onLoad, searchAPI, debounceMS }: {
    query: string;
} & SearchAPIProps<T>) => void;
/**
 * Starts a GA4 measurement ID with the page address and the referring address each limited to origin, path and
 * utm_* parameters. Both are set in the config, so every hit (page_view, Form Progress, booking events) carries
 * them rather than the address bar or document.referrer (which gtag.js otherwise reports as page_referrer, and
 * which holds the full previous address after a same-origin page load), then one page_view is sent. An empty
 * page_referrer still replaces gtag's default. Later calls in the same page load do nothing.
 */
export declare const initialize_sanitized_ga4: (ga4measurementId: string) => void;
export declare const useAddGTMTag: (gtmTag?: string) => void;
//# sourceMappingURL=hooks.d.ts.map