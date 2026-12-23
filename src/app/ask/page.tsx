import type { Metadata } from "next";
import { AskChat } from "@/components/ask-chat";
import { PageHeader, Section } from "@/components/page-header";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Ask my AI",
  description: `Ask an AI assistant grounded in ${site.name}'s work, case studies and writing.`,
  alternates: { canonical: "/ask" },
};

export default function AskPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ask my AI"
        title={
          <>
            Interview my <em>agent</em> first.
          </>
        }
        intro="A small RAG assistant that answers only from this site: case studies, experience, services and writing. It's the same pattern I build for enterprises, at portfolio scale."
      />
      <Section>
        <div className="max-w-[900px]">
          <AskChat email={site.email} />
          <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted">
            Runs on Llama 3.3 70B via Groq. Answers can be wrong; anything important, confirm with me directly. Questions are not stored.
          </p>
        </div>
      </Section>
    </>
  );
}
