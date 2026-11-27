import type { MDXComponents } from "mdx/types";

/** Required by @next/mdx. Map MDX elements to custom components here if a skin needs to. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components };
}
