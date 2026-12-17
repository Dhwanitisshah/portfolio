import { LEADERSHIP } from "@/lib/leadership";
import { useReveal } from "@/lib/useReveal";

export default function Leadership() {
  const register = useReveal();

  return (
    <section id="leadership" className="scroll-mt-16 py-20">
      {/* Reveal on the inner wrapper, not the anchor -- see About.tsx. */}
      <div
        ref={register}
        className="reveal mx-auto w-full max-w-content px-5 sm:px-8"
      >
        <div className="max-w-[960px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
            Leadership
          </p>

          <h2 className="mt-3 text-[2rem] font-bold tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Leadership &amp; Achievements
          </h2>

          <ul className="mt-10 divide-y divide-border">
            {LEADERSHIP.map((entry) => (
              <li
                key={`${entry.organisation}-${entry.role}`}
                className="flex flex-col gap-1 py-5 first:pt-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-8"
              >
                <div>
                  <h3 className="text-base font-bold text-ink">{entry.role}</h3>
                  <p className="mt-1 text-[0.9rem] text-sage">
                    {entry.organisation}
                  </p>
                  {entry.note && (
                    <p className="mt-2 text-sm text-muted">{entry.note}</p>
                  )}
                </div>
                <p className="shrink-0 text-sm italic text-muted sm:pt-0.5">
                  {entry.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
