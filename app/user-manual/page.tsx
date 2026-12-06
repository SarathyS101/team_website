import type { Metadata } from "next";
import { Card } from "@/components/Card";
import { DeliverablePage } from "@/components/DeliverablePage";
import { Section } from "@/components/Section";
import { manualSections, userManual } from "@/content/userManual";
import { formatDate } from "@/lib/format";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: userManual.title,
  description: userManual.description,
};

export default function UserManualPage() {
  return (
    <DeliverablePage title={userManual.title} lead={userManual.lead}>
      <p className="text-sm text-muted">
        {userManual.updatedLabel}{" "}
        <time dateTime={userManual.updated}>{formatDate(userManual.updated)}</time>
        {" · "}{userManual.versionNote}
      </p>
      <nav aria-label={userManual.contentsLabel} className="my-8">
        <h2 className="font-semibold">{userManual.contentsLabel}</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {manualSections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-accent-strong hover:underline">
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {manualSections.map((section) => (
        <Section key={section.id} id={section.id} title={section.title} lead={section.lead}>
          <div className="space-y-5">
            {section.topics.map((topic) => (
              <Card key={topic.title}>
                <h3 className="text-lg font-semibold">{topic.title}</h3>
                {topic.steps ? (
                  <ol className="mt-3 list-decimal space-y-3 pl-6">
                    {topic.steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                ) : null}
                {topic.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-3 leading-relaxed">{paragraph}</p>
                ))}
                {topic.code ? (
                  <pre className="mt-4 overflow-x-auto rounded-md border border-line p-4 text-sm">
                    <code>{topic.code}</code>
                  </pre>
                ) : null}
                {topic.links ? (
                  <ul className="mt-4 list-disc space-y-2 pl-5">
                    {topic.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-accent-strong hover:underline">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Card>
            ))}
          </div>
        </Section>
      ))}
    </DeliverablePage>
  );
}
