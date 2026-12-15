"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import styles from "./identity.module.css";
import typography from "./typography.module.css";

import SignatureGraphic, {
  type GraphicKind,
  type GraphicTreatment,
} from "./SignatureGraphic";

import graphicsStudio from "./graphics-studio.module.css";
import motion from "./motion.module.css";

const themes = [
  {
    name: "Original",
    note: "Monochrome comparison",
    bg: "#000000",
    surface: "#111111",
    primary: "#FFFFFF",
    accent: "#CFCFCF",
    text: "#FFFFFF",
    muted: "#A3A3A3",
    light: "#F2F2F2",
    ink: "#171717",
    button: "#000000",
    glow: "#555555",
    secondary: "#888888",
  },
  {
    name: "Obsidian",
    note: "Jet black / smoke grey / cherry red",
    bg: "#0D0B0E",
    surface: "#1D1B20",
    primary: "#D7212D",
    accent: "#FF6570",
    text: "#F7F6F7",
    muted: "#B6B5BA",
    light: "#F2F2F3",
    ink: "#18161A",
    button: "#FFFFFF",
    glow: "#D7212D",
    secondary: "#8A8B8F",
  },
  {
    name: "Ember",
    note: "Ink navy / pearl white / electric coral",
    bg: "#131B2E",
    surface: "#202B40",
    primary: "#FD684A",
    accent: "#FF947B",
    text: "#F2EEE5",
    muted: "#C3C9D4",
    light: "#F2EEE5",
    ink: "#131B2E",
    button: "#131B2E",
    glow: "#FD684A",
    secondary: "#F2EEE5",
  },
  {
    name: "Pulse",
    note: "Midnight / cobalt / acid lime",
    bg: "#06070B",
    surface: "#121B2E",
    primary: "#D4F51E",
    accent: "#D4F51E",
    text: "#F5F7FF",
    muted: "#BCC6D9",
    light: "#F0F4FC",
    ink: "#10182A",
    button: "#06070B",
    glow: "#0045C6",
    secondary: "#0045C6",
  },
] as const;

type Mode = "dark" | "mixed" | "light";
type Intensity = "restrained" | "balanced" | "expressive";
type FontChoice = "clash" | "general" | "satoshi" | "system";

const modes: { value: Mode; label: string }[] = [
  { value: "dark", label: "Dark-led" },
  { value: "mixed", label: "Mixed rhythm" },
  { value: "light", label: "Light-led" },
];

const fonts: { value: FontChoice; label: string }[] = [
  { value: "clash", label: "Clash Display" },
  { value: "general", label: "General Sans" },
  { value: "satoshi", label: "Satoshi" },
  { value: "system", label: "System default" },
];

function FontSelector({
  label,
  value,
  onChange,
}: {
  label: string;
  value: FontChoice;
  onChange: (value: FontChoice) => void;
}) {
  return (
    <div className={typography.group}>
      <span className={typography.groupLabel}>{label}</span>

      <div className={typography.choices} role="group" aria-label={label}>
        {fonts.map((font) => (
          <button
            key={font.value}
            type="button"
            className={typography.choice}
            aria-pressed={value === font.value}
            onClick={() => onChange(font.value)}
          >
            {font.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Graphic({ kind }: { kind: number }) {
  return (
    <svg
      viewBox="0 0 300 150"
      fill="none"
      aria-hidden="true"
      className={styles.graphic}
    >
      <g stroke="currentColor" opacity=".13" strokeWidth=".7">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={`v${i}`} d={`M${i * 20} 0V150`} />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${i * 20}H300`} />
        ))}
      </g>

      <g
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {kind === 0 && (
          <>
            <rect
              x="37"
              y="17"
              width="180"
              height="103"
              rx="9"
              fill="var(--graphic-fill)"
            />
            <path d="M37 39H217" />

            {[51, 61, 71].map((x) => (
              <circle key={x} cx={x} cy="28" r="2" fill="currentColor" />
            ))}

            <rect
              x="50"
              y="51"
              width="80"
              height="54"
              rx="4"
              fill="currentColor"
              fillOpacity=".08"
            />

            <path d="M142 55H197M142 67H185M142 79H194" />

            <rect
              x="190"
              y="52"
              width="60"
              height="84"
              rx="8"
              fill="var(--graphic-fill)"
            />

            <path d="M201 65H239M201 77H230M201 89H239" />

            <rect x="201" y="103" width="38" height="18" rx="4" />
          </>
        )}

        {kind === 1 && (
          <>
            {[2, 1, 0].map((i) => (
              <path
                key={i}
                d={`M150 ${14 + i * 26}L239 ${46 + i * 26}L150 ${78 + i * 26}L61 ${46 + i * 26}Z`}
                fill="var(--graphic-fill)"
              />
            ))}

            <path d="M150 25V67M119 35L181 57M181 35L119 57" opacity=".65" />

            <circle
              cx="150"
              cy="46"
              r="10"
              fill="currentColor"
              fillOpacity=".2"
            />
          </>
        )}

        {kind === 2 && (
          <>
            <path d="M53 37H100L150 75H200L247 37M53 113H100L150 75H200L247 113" />

            {[
              [53, 37],
              [53, 113],
              [150, 75],
              [247, 37],
              [247, 113],
            ].map(([x, y], i) => (
              <g key={i}>
                <rect
                  x={x - 15}
                  y={y - 15}
                  width="30"
                  height="30"
                  rx="6"
                  fill="var(--graphic-fill)"
                />

                <circle cx={x} cy={y} r="4" fill="currentColor" />
              </g>
            ))}
          </>
        )}
      </g>
    </svg>
  );
}

type GraphicChoice = "original" | GraphicTreatment;

const graphicChoices: {
  value: GraphicChoice;
  label: string;
  description: string;
}[] = [
  {
    value: "original",
    label: "Original",
    description: "The original technical illustrations.",
  },
  {
    value: "architectural",
    label: "Architectural",
    description: "Clean geometry and technical precision.",
  },
  {
    value: "dimensional",
    label: "Dimensional",
    description: "Layered materials, lighting and visual depth.",
  },
  {
    value: "kinetic",
    label: "Kinetic",
    description: "Controlled movement and animated energy.",
  },
];

const serviceGraphicKinds: GraphicKind[] = ["presence", "systems", "growth"];

const services = [
  {
    title: "Business Websites & Digital Showrooms",
    description:
      "Give your business a professional online home where customers can understand what you offer and get in touch.",
  },
  {
    title: "Custom Software",
    description:
      "Dashboards, internal tools and web platforms built around how your organisation works.",
  },
  {
    title: "Visibility & Automation",
    description:
      "Improve how customers reach you and simplify repetitive business processes.",
  },
];

const steps = [
  ["Discuss", "Understand your business and what needs to change."],
  ["Define", "Agree on the work, timeline and cost."],
  ["Deliver", "Build, test and hand over the solution."],
];

function Arrow() {
  return <span aria-hidden="true">{"\u2197"}</span>;
}

export default function IdentityLab() {
  const [index, setIndex] = useState(2);

  const [intensity, setIntensity] = useState<Intensity>("balanced");

  const [mode, setMode] = useState<Mode>("dark");
  const [effects, setEffects] = useState(true);

  const [art, setArt] = useState<"cinematic" | "geometry">("cinematic");

  const [imageFailed, setImageFailed] = useState(false);

  const [headingFont, setHeadingFont] = useState<FontChoice>("general");

  const [bodyFont, setBodyFont] = useState<FontChoice>("satoshi");

  const [graphicChoice, setGraphicChoice] = useState<GraphicChoice>("kinetic");

  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preview = previewRef.current;

    if (!preview) return;

    const sections = Array.from(
      preview.querySelectorAll<HTMLElement>("[data-motion-section]"),
    );

    if (!effects || !("IntersectionObserver" in window)) {
      sections.forEach((section) => {
        section.dataset.visible = "true";
        section.dataset.motionActive = "true";
      });

      return;
    }

    sections.forEach((section) => {
      delete section.dataset.visible;
      section.dataset.motionActive = "false";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = entry.target as HTMLElement;

          section.dataset.motionActive = entry.isIntersecting
            ? "true"
            : "false";

          if (entry.isIntersecting) {
            section.dataset.visible = "true";
          }
        });
      },
      {
        threshold: 0.08,
      },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, [effects]);

  const activeGraphic = graphicChoices.find(
    (choice) => choice.value === graphicChoice,
  );

  const theme = themes[index];

  const tokens = Object.fromEntries(
    Object.entries(theme)
      .filter(([key]) => key !== "name" && key !== "note")
      .map(([key, value]) => [`--lab-${key}`, value]),
  ) as CSSProperties;

  const swatches = [
    "bg",
    "surface",
    "primary",
    "secondary",
    "text",
    "light",
  ] as const;

  const headingLabel = fonts.find((font) => font.value === headingFont)?.label;

  const bodyLabel = fonts.find((font) => font.value === bodyFont)?.label;

  function resetLab() {
    setIndex(2);
    setMode("dark");
    setEffects(true);
    setArt("cinematic");
    setIntensity("balanced");
    setHeadingFont("general");
    setBodyFont("satoshi");
    setGraphicChoice("kinetic");
  }

  return (
    <main className={styles.lab} style={tokens}>
      <section
        id="lab-controls"
        className={styles.controls}
        aria-label="Visual experiment controls"
      >
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Internal design experiment / V4.03</p>

          <h1>GIDTech Visual Identity Lab</h1>

          <p className={styles.controlIntro}>
            Compare colour, typography, atmosphere and visual rhythm. Ember
            Balanced is the working direction. No choice changes the live site.
          </p>

          <div className={styles.paletteGrid} aria-label="Colour direction">
            {themes.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
                className={styles.paletteButton}
              >
                <span className={styles.miniSwatches} aria-hidden="true">
                  {[item.bg, item.secondary, item.primary, item.light].map(
                    (colour, j) => (
                      <span key={j} style={{ background: colour }} />
                    ),
                  )}
                </span>

                <strong>{item.name}</strong>
                <small>{item.note}</small>
              </button>
            ))}
          </div>

          <div className={typography.panel}>
            <p className={typography.panelTitle}>Typography studio</p>

            <div className={typography.groups}>
              <FontSelector
                label="Heading typeface"
                value={headingFont}
                onChange={setHeadingFont}
              />

              <FontSelector
                label="Body typeface"
                value={bodyFont}
                onChange={setBodyFont}
              />
            </div>

            <p className={typography.summary} aria-live="polite">
              Current pairing: {headingLabel} + {bodyLabel}. Changes apply to
              the preview below.
            </p>
          </div>

          <div className={styles.options}>
            <div className={styles.modeGroup} aria-label="Section rhythm">
              {modes.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={mode === item.value}
                  onClick={() => setMode(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <label className={styles.check}>
              <input
                type="checkbox"
                checked={effects}
                onChange={(event) => setEffects(event.target.checked)}
              />
              Ambient effects
            </label>

            <div className={styles.modeGroup} aria-label="Hero illustration">
              {(["cinematic", "geometry"] as const).map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={art === value}
                  onClick={() => setArt(value)}
                >
                  {value === "cinematic"
                    ? "Cinematic study"
                    : "Wireframe study"}
                </button>
              ))}
            </div>

            <div
              className={styles.modeGroup}
              role="group"
              aria-label="Colour intensity"
            >
              {(["restrained", "balanced", "expressive"] as const).map(
                (value) => (
                  <button
                    type="button"
                    key={value}
                    aria-pressed={intensity === value}
                    onClick={() => setIntensity(value)}
                  >
                    {value[0].toUpperCase() + value.slice(1)}
                  </button>
                ),
              )}
            </div>

            <section
              className={graphicsStudio.studio}
              aria-labelledby="signature-graphics-title"
            >
              <div className={graphicsStudio.header}>
                <div>
                  <h2
                    id="signature-graphics-title"
                    className={graphicsStudio.title}
                  >
                    Signature Graphics Studio
                  </h2>

                  <p className={graphicsStudio.description}>
                    Explore a consistent visual language for GIDTech services.
                  </p>
                </div>

                <span className={graphicsStudio.version}>V4.02</span>
              </div>

              <div
                className={graphicsStudio.options}
                role="group"
                aria-label="Graphics treatment"
              >
                {graphicChoices.map((choice) => (
                  <button
                    key={choice.value}
                    type="button"
                    className={graphicsStudio.option}
                    aria-pressed={graphicChoice === choice.value}
                    onClick={() => setGraphicChoice(choice.value)}
                  >
                    <span className={graphicsStudio.optionTitle}>
                      {choice.label}
                    </span>

                    <span className={graphicsStudio.optionDescription}>
                      {choice.description}
                    </span>
                  </button>
                ))}
              </div>

              <p className={graphicsStudio.summary} aria-live="polite">
                Current treatment: {activeGraphic?.label}. Changes apply to the
                service graphics below.
              </p>

              <a href="#lab-services" className={graphicsStudio.previewLink}>
                View service graphics {"\u2193"}
              </a>
            </section>

            <button type="button" className={styles.reset} onClick={resetLab}>
              Reset to Ember
            </button>

            <a className={styles.jump} href="#lab-preview">
              View preview {"\u2193"}
            </a>
          </div>

          <div className={styles.swatches}>
            {swatches.map((key) => (
              <div key={key}>
                <span style={{ background: theme[key] }} />

                <small>
                  {key} {"\u00B7"} {theme[key]}
                </small>
              </div>
            ))}
          </div>

          <p className={styles.selection} aria-live="polite">
            Preview: {theme.name} /{" "}
            {modes.find((item) => item.value === mode)?.label}
            {" / "}
            {intensity}
            {" / "}
            {headingLabel} + {bodyLabel}
          </p>
        </div>
      </section>

      <div
        ref={previewRef}
        id="lab-preview"
        className={`${styles.preview} ${typography.typography} ${motion.motion}`}
        data-mode={mode}
        data-effects={effects ? "on" : "off"}
        data-intensity={intensity}
        data-heading={headingFont}
        data-body={bodyFont}
      >
        <div className={styles.nav}>
          <div className={`${styles.inner} ${styles.navInner}`}>
            <a href="#lab-hero" className={styles.brand}>
              <span className={styles.logo}>
                <Image
                  src="/brand/GID Logo white.svg"
                  alt=""
                  width={44}
                  height={44}
                  unoptimized
                />
              </span>

              <span>
                <b>GIDTECH</b>
                <small>GID Technologies</small>
              </span>
            </a>

            <nav aria-label="Preview navigation" className={styles.navLinks}>
              <a href="#lab-hero">Home</a>
              <a href="#lab-services">Services</a>
              <a href="#lab-proof">Our work</a>
            </nav>

            <a className={styles.button} href="#lab-contact">
              Start a Project <Arrow />
            </a>
          </div>
        </div>

        <section
          id="lab-hero"
          className={`${styles.hero} ${styles.section}`}
          data-motion-section
        >
          <div className={`${styles.inner} ${styles.heroInner}`}>
            <div>
              <p className={styles.tag}>
                GID Technologies {"\u00B7"} Lagos, Nigeria
              </p>

              <h2>
                Professional websites and software for{" "}
                <em>growing businesses.</em>
              </h2>

              <p className={styles.lead}>
                We help businesses present their services clearly, make customer
                enquiries easier and improve daily work with practical digital
                solutions.
              </p>

              <div className={styles.actions}>
                <a href="#lab-services" className={styles.button}>
                  Explore services <Arrow />
                </a>

                <a href="#lab-contact" className={styles.outline}>
                  Discuss a project <Arrow />
                </a>
              </div>

              <p className={styles.heroMeta}>
                Registered company {"\u00B7"} RC 9595315
                <span>Live product {"\u00B7"} StatBet</span>
              </p>
            </div>

            <div className={styles.heroArt} aria-hidden="true">
              {art === "cinematic" ? (
                <div
                  className={`${styles.sculpture} ${motion.sculptureMotion}`}
                >
                  <div className={`${styles.halo} ${motion.atmosphere}`} />
                  <div className={styles.ring} />
                  <div className={styles.ringInner} />
                  <div className={styles.floorLight} />
                </div>
              ) : (
                <svg viewBox="0 0 420 350" fill="none">
                  <g stroke="currentColor" strokeWidth="1.2">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <rect
                        key={i}
                        x={155 - i * 15}
                        y={120 - i * 15}
                        width={110 + i * 30}
                        height={110 + i * 30}
                        rx="12"
                        transform="rotate(45 210 175)"
                        opacity={0.8 - i * 0.14}
                      />
                    ))}

                    <path
                      d="M210 108L268 142V208L210 242L152 208V142Z"
                      fill="var(--lab-surface)"
                      strokeWidth="2"
                    />

                    <path d="M152 142L210 175L268 142M210 175V242" />

                    <circle cx="210" cy="175" r="11" fill="currentColor" />

                    <path
                      d="M33 76H94L140 122M280 228L326 274H387M33 274H94L140 228M280 122L326 76H387"
                      opacity=".5"
                    />

                    {[
                      [33, 76],
                      [387, 274],
                      [33, 274],
                      [387, 76],
                    ].map(([x, y], i) => (
                      <circle key={i} cx={x} cy={y} r="4" fill="currentColor" />
                    ))}
                  </g>
                </svg>
              )}

              <span>
                Atmosphere study {"\u00B7"} temporary visual, not Hero World
              </span>
            </div>
          </div>
        </section>

        <section
          id="lab-services"
          className={`${styles.services} ${styles.section} ${motion.reveal}`}
          data-motion-section
        >
          <div className={styles.inner}>
            <p className={styles.eyebrow}>What we do</p>

            <h2 className={styles.sectionTitle}>
              Digital solutions for real business needs.
            </h2>

            <div className={styles.serviceGrid}>
              {services.map((service, i) => (
                <article className={styles.serviceCard} key={service.title}>
                  <div className={styles.cardTop}>
                    <span>0{i + 1} / SERVICE</span>
                    <Arrow />
                  </div>

                  {graphicChoice === "original" ? (
                    <Graphic kind={i} />
                  ) : (
                    <SignatureGraphic
                      kind={serviceGraphicKinds[i]}
                      treatment={
                        !effects && graphicChoice === "kinetic"
                          ? "dimensional"
                          : graphicChoice
                      }
                    />
                  )}

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a href="#lab-contact">
                    Explore service <Arrow />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="lab-proof"
          className={`${styles.proof} ${styles.section} ${motion.reveal}`}
          data-motion-section
        >
          <div className={`${styles.inner} ${styles.proofGrid}`}>
            <div>
              <p className={styles.eyebrow}>Proof of work</p>

              <h2 className={styles.sectionTitle}>
                Built, launched and available to explore.
              </h2>

              <p className={styles.lead}>
                StatBet is a live football-intelligence platform built by GID
                Technologies. Explore the product or see how we present our
                work.
              </p>

              <a
                className={styles.button}
                href="https://statbet.gidtechnologies.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore StatBet <Arrow />
              </a>
            </div>

            <div className={styles.evidence}>
              <p>
                StatBet {"\u00B7"} Performance Tracking
                <span>Product screenshot</span>
              </p>

              {imageFailed ? (
                <div className={styles.missing}>
                  Local product screenshot unavailable in this checkout.
                </div>
              ) : (
                <Image
                  src="/work/statbet-performance-tracker.png"
                  alt="StatBet performance tracking product interface"
                  width={1200}
                  height={675}
                  unoptimized
                  onError={() => setImageFailed(true)}
                />
              )}
            </div>
          </div>
        </section>

        <section
          className={`${styles.process} ${styles.section} ${motion.reveal}`}
          data-motion-section
        >
          <div className={styles.inner}>
            <p className={styles.eyebrow}>Working with GID</p>

            <h2 className={styles.sectionTitle}>
              A straightforward way to get started.
            </h2>

            <div className={styles.steps}>
              {steps.map(([title, description], i) => (
                <div key={title}>
                  <div className={styles.stepMarker}>
                    <span>0{i + 1}</span>
                    <i />
                  </div>

                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="lab-contact"
          className={`${styles.contact} ${styles.section} ${motion.reveal}`}
          data-motion-section
        >
          <div className={`${styles.inner} ${styles.contactInner}`}>
            <div>
              <h2 className={styles.sectionTitle}>Have a project in mind?</h2>

              <p>
                Tell us what you need. We&apos;ll discuss the right scope and
                next steps with you.
              </p>
            </div>

            <a
              className={styles.contactButton}
              href="/contact?service=consultation#contact-form"
            >
              Discuss your project <Arrow />
            </a>
          </div>
        </section>

        <div className={styles.footer}>
          <div className={styles.inner}>
            <b>GIDTECH</b>

            <span>
              GID Technologies {"\u00B7"} Visual experiment, not a public
              release
            </span>

            <a className={styles.returnLink} href="#lab-controls">
              Back to comparison {"\u2191"}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
