import Button from "@/components/Button";
import { RESUME_URL, SITE, SOCIAL_LINKS } from "@/lib/constants";

/** Credibility at a glance, above the fold. Kept to three on purpose. */
const PROOF_POINTS = [
  { label: "Smart India Hackathon", value: "2024 Winner" },
  { label: "GreenFlag", value: "Co-founder & CIO" },
  { label: "CGPA", value: "8.9 / 10" },
];

/**
 * Landing hero: left-aligned resume tone. Sized to its content rather than the
 * viewport, so the first project is a short scroll away. The content column
 * shares the page container's left gutter, so it lines up with the wordmark
 * in the header. Static — no motion of any kind.
 */
export default function Hero() {
  return (
    <section className="pb-16 pt-20 md:pb-20 md:pt-28">
      <div className="mx-auto w-full max-w-content px-5 sm:px-8">
        <div className="max-w-[960px]">
          <h1 className="text-[2.5rem] font-bold tracking-[-0.02em] text-ink md:text-[4rem]">
            {SITE.name}
          </h1>

          <p className="mt-2 text-xl font-normal tracking-[0.05em] text-sage">
            Full-Stack Engineer
            <span className="mx-2">·</span>
            CS Student
          </p>

          <p className="mt-8 max-w-[600px] text-base leading-[1.8] text-muted">
            Final-year B.Tech Computer Science student at Bharati Vidyapeeth
            (DU), Pune. I build full-stack products across web, ML, and systems
            — with a focus on clean architecture and real-world impact. Open to
            internship opportunities and early-stage team collaborations.
          </p>

          <dl className="mt-10 grid max-w-[720px] grid-cols-1 gap-4 border-y border-border py-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
            {PROOF_POINTS.map((point) => (
              <div key={point.label} className="sm:px-6 sm:first:pl-0">
                <dt className="text-xs uppercase tracking-[0.12em] text-muted">
                  {point.label}
                </dt>
                <dd className="mt-1 text-base font-semibold text-ink">
                  {point.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="#projects" size="md">
              View Projects
            </Button>
            <Button
              href={RESUME_URL}
              variant="secondary"
              size="md"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </Button>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {SOCIAL_LINKS.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-muted underline-offset-4 transition-colors duration-150 hover:text-sage hover:underline"
                  >
                    {link.label}
                    {external && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
