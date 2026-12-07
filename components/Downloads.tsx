import Link from "next/link";
import { Card } from "@/components/Card";
import { Section } from "@/components/Section";
import { downloads } from "@/content/downloads";

export function Downloads() {
  return (
    <Section id={downloads.id} title={downloads.title} lead={downloads.lead}>
      <p className="max-w-3xl text-sm text-muted">{downloads.instructions}</p>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {downloads.platforms.map((platform) => (
          <Card key={platform.title} className="min-w-0">
            <h3 className="text-lg font-semibold">{platform.title}</h3>
            <p className="mt-2 text-sm text-muted">{platform.compatibility}</p>
            <a
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-contrast hover:bg-accent-strong"
            >
              {platform.label}
            </a>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted">
              {platform.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
            {platform.code ? (
              <pre className="mt-4 overflow-x-auto rounded-md border border-line p-3 text-xs">
                <code>{platform.code}</code>
              </pre>
            ) : null}
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <h3 className="text-lg font-semibold">{downloads.test.title}</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted">
          {downloads.test.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <Link
          href={downloads.test.manual.href}
          className="mt-4 inline-block text-sm font-medium text-accent-strong hover:underline"
        >
          {downloads.test.manual.label}
        </Link>
      </Card>

      <Card className="mt-6">
        <h3 className="text-lg font-semibold">{downloads.source.title}</h3>
        <a
          href={downloads.source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block font-medium text-accent-strong underline underline-offset-4"
        >
          {downloads.source.label}
        </a>
        <p className="mt-3 text-sm text-muted">{downloads.source.description}</p>
        <details className="mt-5">
          <summary className="cursor-pointer font-medium text-accent-strong">
            {downloads.source.detailsLabel}
          </summary>
          <div className="mt-4 space-y-4 text-sm">
            <p className="text-muted">{downloads.source.requirements}</p>
            <h4 className="font-semibold">{downloads.source.backendTitle}</h4>
            <p className="text-muted">{downloads.source.backendInstructions}</p>
            <div className="grid gap-4 lg:grid-cols-2">
              {downloads.source.backendCommands.map((commands) => (
                <div key={commands.label} className="min-w-0">
                  <h5 className="font-medium">{commands.label}</h5>
                  <pre className="mt-2 overflow-x-auto rounded-md border border-line p-3 text-xs">
                    <code>{commands.code}</code>
                  </pre>
                </div>
              ))}
            </div>
            <h4 className="font-semibold">{downloads.source.desktopTitle}</h4>
            <p className="text-muted">{downloads.source.desktopInstructions}</p>
            <pre className="overflow-x-auto rounded-md border border-line p-3 text-xs">
              <code>{downloads.source.desktopCode}</code>
            </pre>
            <h4 className="font-semibold">{downloads.source.verifyTitle}</h4>
            <p className="text-muted">{downloads.source.verifyInstructions}</p>
          </div>
        </details>
      </Card>
    </Section>
  );
}
