import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import landing from "@/data/landing.json";
import { ListingDemo } from "@/components/listing-demo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sentellix | AI automation and systems integration" },
      {
        name: "description",
        content:
          "Sentellix connects the tools your business already uses. Automate lead follow-ups, CRM updates, document processing and reports with n8n, Make, Zapier and APIs.",
      },
      { property: "og:title", content: "Sentellix | AI automation and systems integration" },
      {
        property: "og:description",
        content:
          "Sentellix connects the tools your business already uses. Automate lead follow-ups, CRM updates, document processing and reports with n8n, Make, Zapier and APIs.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <>
      <section className="frame hero-grid">
        <div className="hero-copy">
          <p className="mono kicker">{landing.hero.eyebrow}</p>
          <h1>
            {landing.hero.title} <em>{landing.hero.emphasis}</em>
          </h1>
          <p className="intro">{landing.hero.subtitle}</p>
          <Link className="studio-button" to="/contact">
            Discuss a workflow <ArrowUpRight size={17} />
          </Link>
        </div>
        <ListingDemo />
      </section>
      <section className="frame work-section">
        <div className="section-heading">
          <h2>What we automate</h2>
          <Link to="/portfolio">
            Explore work <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="service-list">
          {landing.services.map((service) => (
            <div key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="process-band">
        <div className="frame process-grid">
          <h2>How we work</h2>
          <ol>
            {landing.process.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="frame founder-section">
        <div>
          <p className="mono kicker">About Sentellix</p>
          <h2>Usman Bin Tariq</h2>
        </div>
        <div>
          <p>{landing.founding}</p>
          <Link className="text-link" to="/contact">
            Get in touch <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
