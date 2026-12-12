import { pageMetadata } from "@/app/lib/page-metadata";

export const metadata = pageMetadata({
  title: "AI, the Brain, and Serviam",
  description:
    "AI literacy lesson for Ursuline Academy Dedham: Serviam judgment with AI and Inside AI labs for students.",
  path: "/ursuline-ai/",
});

export default function UrsulineAiLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <meta
        httpEquiv="Cache-Control"
        content="no-cache, no-store, must-revalidate"
      />
      <meta httpEquiv="Pragma" content="no-cache" />
      <meta httpEquiv="Expires" content="0" />
      {children}
    </>
  );
}
