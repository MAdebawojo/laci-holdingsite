import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { homeContent } from '../content/home';
import { siteImages } from '../content/images';
import { Button } from '../components/ui/Button';
import { PillarStrip } from '../components/ui/PillarStrip';
import { SectionHeading } from '../components/ui/SectionHeading';
import { EnrolmentNotice } from '../components/ui/EnrolmentNotice';
import { CtaBand } from '../components/ui/CtaBand';
import { DemographicPulse } from '../components/home/DemographicPulse';
import { InteractivePillarExplorer } from '../components/home/InteractivePillarExplorer';

export const HomePage: React.FC = () => {
  const {
    hero,
    pillars,
    growingNeed,
    whatWeDo,
    ourApproachBand,
    learningWithPurpose,
    workingTogether,
    closingStatement,
  } = homeContent;

  return (
    <div>
      {/* 1. HERO SECTION — EXACT 100vh FULL VIEWPORT COMPOSITION WITH BALANCED 50/50 GRID */}
      <section className="relative bg-[#F7F5EE] border-b border-gold-hairline overflow-hidden min-h-[calc(100vh-5rem)] lg:h-[calc(100vh-5rem)] flex flex-col justify-between">
        {/* Full-bleed Photo Positioned on the Right with seamless organic left fade */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute right-0 top-0 bottom-0 w-[52%] xl:w-[50%] h-full pointer-events-none select-none z-0"
        >
          <img
            src={siteImages.hero.src}
            alt=""
            width={siteImages.hero.width}
            height={siteImages.hero.height}
            fetchPriority="high"
            className="w-full h-full object-cover object-[center_20%]"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 12%, rgba(0,0,0,0.65) 28%, black 48%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 12%, rgba(0,0,0,0.65) 28%, black 48%)',
            }}
          />
          {/* Subtle warm wash over the photo for rich tonal balance */}
          <div className="absolute inset-0 bg-[#F7F5EE]/10 pointer-events-none" />
        </div>

        {/* Hero Main Content Area (Vertically Centered between Navbar and Bottom Strip) */}
        <div className="flex-1 flex items-center relative z-10 w-full py-8 lg:py-0">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Heading, Paragraph, and Pill Buttons */}
              <div className="lg:col-span-6 xl:col-span-6 max-w-xl xl:max-w-2xl space-y-5 sm:space-y-6">
                {/* Main Headline */}
                <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] xl:text-[4.15rem] font-extrabold font-display leading-[1.07] text-teal-deep tracking-tight">
                  Building a <br className="hidden sm:inline" />
                  stronger future <br className="hidden sm:inline" />
                  for aged care <br />
                  <span className="text-gold-text-large inline-block mt-1 font-extrabold">
                    In Africa.
                  </span>
                </h1>

                {/* Lead Paragraph */}
                <div className="space-y-3 text-base sm:text-lg text-charcoal/90 leading-relaxed max-w-xl font-normal">
                  <p>{hero.paragraphs[0]}</p>
                </div>

                {/* Primary & Secondary Pill Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Button
                    variant="primary"
                    size="lg"
                    href={hero.primaryCta.href}
                    className="rounded-full px-8 py-3.5 bg-teal-deep hover:bg-teal-hover shadow-md font-semibold text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>{hero.primaryCta.label}</span>
                    <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                  </Button>

                  <Button
                    variant="secondary"
                    size="lg"
                    href={hero.secondaryCta.href}
                    className="rounded-full px-8 py-3.5 border-2 border-teal-deep text-teal-deep hover:bg-teal-deep/5 font-semibold text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>{hero.secondaryCta.label}</span>
                    <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              {/* Mobile / Tablet Image Fallback (stacked with soft rounded frame) */}
              <div className="lg:hidden mt-2 flex justify-center">
                <div className="relative rounded-2xl overflow-hidden shadow-lift border border-gold-hairline max-w-md w-full bg-white aspect-[4/3]">
                  <img
                    src={siteImages.hero.src}
                    alt={siteImages.hero.alt}
                    width={siteImages.hero.width}
                    height={siteImages.hero.height}
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hero Band: Pinned 4-Pillar Strip with dynamic gold swoosh */}
        <div className="w-full flex-shrink-0">
          <PillarStrip pillars={pillars} />
        </div>
      </section>

      {/* 2. A GROWING NEED. A SHARED RESPONSIBILITY. */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 xl:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-widest font-semibold text-gold-text">
              Context & Vision
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display text-teal-deep mt-2 leading-tight">
              {growingNeed.heading}
            </h2>
            <div className="w-16 h-1 bg-gold-warm mt-4 rounded-full" aria-hidden="true" />
          </div>

          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-charcoal-muted leading-relaxed">
            {growingNeed.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>

        {/* Interactive Demographic Pulse & Ecosystem Explorer */}
        <DemographicPulse />
      </section>

      {/* 3. WHAT WE DO (Interactive Pillar Hub) */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 xl:px-12 bg-white border-y border-gold-hairline">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeading
            badge="Institutional Pillars"
            title={whatWeDo.heading}
            lead="Four key areas of focus dedicated to advancing aged care, clinical excellence, and workforce capability."
            className="mb-14"
          />

          <InteractivePillarExplorer />
        </div>
      </section>

      {/* 4. OUR APPROACH (Deep-teal band with ambient glow) */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 xl:px-12 bg-teal-deep text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-16 -bottom-16 w-96 h-96 rounded-full bg-teal-healthcare/30 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -left-16 -top-16 w-80 h-80 rounded-full bg-gold-warm/15 blur-3xl pointer-events-none"
        />

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-warm/20 text-gold-warm border border-gold-warm/30 text-xs uppercase tracking-widest font-semibold mx-auto">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Our Approach</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white leading-tight">
            {ourApproachBand.statement}
          </h2>

          <p className="text-base sm:text-lg text-ivory-warm/85 leading-relaxed max-w-3xl mx-auto pt-2">
            {ourApproachBand.paragraph}
          </p>
        </div>
      </section>

      {/* 5. LEARNING WITH PURPOSE */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 xl:px-12 max-w-[1400px] mx-auto">
        <div className="bg-ivory-light border border-gold-hairline rounded-2xl p-8 sm:p-12 lg:p-16 shadow-soft hover:shadow-lift transition-shadow duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <span className="text-xs uppercase tracking-widest font-semibold text-gold-text">
                Educational Pathway
              </span>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display text-teal-deep">
                {learningWithPurpose.heading}
              </h2>

              <div className="text-base sm:text-lg text-charcoal-muted leading-relaxed space-y-4">
                {learningWithPurpose.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div>
                <EnrolmentNotice label={learningWithPurpose.enrolmentNotice.chip} />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button
                  variant="primary"
                  size="md"
                  href={learningWithPurpose.primaryCta.href}
                >
                  {learningWithPurpose.primaryCta.label}
                </Button>

                <Button
                  variant="secondary"
                  size="md"
                  href={learningWithPurpose.secondaryCta.href}
                >
                  {learningWithPurpose.secondaryCta.label}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="w-full max-w-sm p-6 sm:p-7 rounded-2xl bg-white border border-gold-hairline shadow-soft space-y-4 hover:border-gold-warm transition-all duration-200">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold font-display text-teal-deep text-lg">
                    Foundation Certificate
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-gold-subtle text-gold-text text-[10px] font-bold uppercase tracking-wider">
                    Q2 2027
                  </span>
                </div>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {learningWithPurpose.enrolmentNotice.details}
                </p>
                <div className="pt-2 border-t border-gold-hairline">
                  <Button
                    variant="gold-pill"
                    size="sm"
                    fullWidth
                    href="/contact?enquiry=learning"
                  >
                    Register Expression of Interest
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WORKING TOGETHER TO ADVANCE AGED CARE (Partnerships CTA Band) */}
      <CtaBand
        heading={workingTogether.heading}
        lead={workingTogether.paragraph}
        primaryCta={workingTogether.cta}
        variant="teal"
      />

      {/* 7. CLOSING STATEMENT */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <blockquote className="text-xl sm:text-2xl md:text-3xl font-display font-medium text-teal-deep leading-relaxed mb-8">
          "{closingStatement.quote}"
        </blockquote>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button variant="primary" size="lg" href={closingStatement.primaryCta.href}>
            {closingStatement.primaryCta.label}
          </Button>
          <Button variant="secondary" size="lg" href={closingStatement.secondaryCta.href}>
            {closingStatement.secondaryCta.label}
          </Button>
        </div>
      </section>
    </div>
  );
};
