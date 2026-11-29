import * as React from "react";
import { Reveal } from "@/components/ui/Reveal";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Sidebar content rendered beside the headline (desktop only). */
  aside?: React.ReactNode;
}

/**
 * Shared opening block for every inner page. Includes the offset that
 * clears the fixed navbar, so no page can start under the header.
 */
export const PageIntro: React.FC<PageIntroProps> = ({
  eyebrow,
  title,
  description,
  aside,
}) => (
  <section className="bg-ivory">
    <div className="container-section pb-16 pt-36 md:pb-20 md:pt-44">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-7">
          <span className="label">
            <span className="label-tick" />
            {eyebrow}
          </span>
          <h1 className="mt-8 text-h1 font-extrabold text-balance">{title}</h1>
        </Reveal>
        {(description || aside) && (
          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-6">
            {description && (
              <p className="max-w-md text-body text-midnight/65">{description}</p>
            )}
            {aside}
          </Reveal>
        )}
      </div>
    </div>
  </section>
);