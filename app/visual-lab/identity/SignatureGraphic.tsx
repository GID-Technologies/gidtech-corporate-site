"use client";

import { useId } from "react";
import styles from "./signature-graphics.module.css";

export type GraphicKind = "presence" | "systems" | "growth";

export type GraphicTreatment = "architectural" | "dimensional" | "kinetic";

type SignatureGraphicProps = {
  kind: GraphicKind;
  treatment?: GraphicTreatment;
};

export default function SignatureGraphic({
  kind,
  treatment = "dimensional",
}: SignatureGraphicProps) {
  const id = useId().replace(/:/g, "");

  const material = `${id}-material`;
  const edge = `${id}-edge`;
  const glass = `${id}-glass`;
  const glow = `${id}-glow`;
  const shadow = `${id}-shadow`;

  const architectural = treatment === "architectural";

  const materialFill = architectural
    ? "var(--lab-surface, #202B40)"
    : `url(#${material})`;

  const glassFill = architectural ? "none" : `url(#${glass})`;

  const edgeStroke = `url(#${edge})`;

  return (
    <div
      className={styles.stage}
      data-treatment={treatment}
      data-kind={kind}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 220"
        fill="none"
        className={styles.canvas}
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
      >
        <defs>
          <linearGradient id={material} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#788394" />
            <stop offset="30%" stopColor="#394559" />
            <stop offset="65%" stopColor="var(--lab-surface, #202B40)" />
            <stop offset="100%" stopColor="var(--lab-bg, #131B2E)" />
          </linearGradient>

          <linearGradient id={edge} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              stopColor="var(--lab-text, #F2EEE5)"
              stopOpacity=".85"
            />
            <stop
              offset="48%"
              stopColor="var(--lab-text, #F2EEE5)"
              stopOpacity=".2"
            />
            <stop
              offset="100%"
              stopColor="var(--lab-primary, #FD684A)"
              stopOpacity=".9"
            />
          </linearGradient>

          <linearGradient id={glass} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              stopColor="var(--lab-text, #F2EEE5)"
              stopOpacity=".18"
            />
            <stop
              offset="100%"
              stopColor="var(--lab-primary, #FD684A)"
              stopOpacity=".05"
            />
          </linearGradient>

          <radialGradient id={glow}>
            <stop
              offset="0%"
              stopColor="var(--lab-primary, #FD684A)"
              stopOpacity=".32"
            />
            <stop
              offset="100%"
              stopColor="var(--lab-primary, #FD684A)"
              stopOpacity="0"
            />
          </radialGradient>

          <filter id={shadow} x="-30%" y="-30%" width="160%" height="180%">
            <feDropShadow
              dx="0"
              dy="10"
              stdDeviation="9"
              floodColor="#000000"
              floodOpacity=".35"
            />
          </filter>
        </defs>

        {/* Shared atmosphere */}

        <ellipse
          className={styles.ambient}
          cx="180"
          cy="126"
          rx="155"
          ry="95"
          fill={`url(#${glow})`}
        />

        <g
          className={styles.flightLines}
          stroke="var(--lab-text, #F2EEE5)"
          strokeWidth=".8"
          opacity=".13"
        >
          <path d="M18 180Q180 210 342 55" />
          <path d="M18 197Q190 220 342 78" />
          <path d="M18 163Q165 190 342 32" />
        </g>

        <ellipse
          className={styles.floor}
          cx="180"
          cy="193"
          rx="112"
          ry="15"
          fill={`url(#${glow})`}
        />

        {/* 01 — Digital Presence */}

        {kind === "presence" && (
          <g className={styles.object}>
            <g
              className={styles.primaryObject}
              filter={architectural ? undefined : `url(#${shadow})`}
            >
              <rect
                x="45"
                y="35"
                width="228"
                height="144"
                rx="12"
                fill={materialFill}
                stroke={edgeStroke}
                strokeWidth="1.5"
              />

              <rect
                x="52"
                y="42"
                width="214"
                height="130"
                rx="8"
                fill={glassFill}
              />

              <path d="M45 61H273" stroke={edgeStroke} />

              {[61, 72, 83].map((x) => (
                <circle
                  key={x}
                  cx={x}
                  cy="49"
                  r="2.7"
                  fill="var(--lab-primary, #FD684A)"
                  opacity=".8"
                />
              ))}

              <rect
                x="61"
                y="76"
                width="92"
                height="78"
                rx="6"
                fill="var(--lab-primary, #FD684A)"
                fillOpacity=".12"
                stroke="var(--lab-primary, #FD684A)"
                strokeOpacity=".65"
              />

              <path
                d="M73 137L96 112L113 125L141 92"
                stroke="var(--lab-accent, #FF947B)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <g
                stroke="var(--lab-text, #F2EEE5)"
                strokeWidth="2"
                strokeLinecap="round"
                opacity=".45"
              >
                <path d="M168 81H250" />
                <path d="M168 94H233" />
                <path d="M168 107H245" />
              </g>

              <rect
                x="168"
                y="125"
                width="61"
                height="16"
                rx="8"
                fill="var(--lab-primary, #FD684A)"
                opacity=".9"
              />
            </g>

            <g className={styles.secondaryObject}>
              <rect
                x="239"
                y="80"
                width="69"
                height="119"
                rx="12"
                fill={materialFill}
                stroke={edgeStroke}
                strokeWidth="1.5"
              />

              <rect
                x="246"
                y="88"
                width="55"
                height="103"
                rx="7"
                fill="var(--lab-bg, #131B2E)"
              />

              <path
                d="M266 95H282"
                stroke="var(--lab-text, #F2EEE5)"
                strokeOpacity=".6"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <rect
                x="253"
                y="108"
                width="41"
                height="34"
                rx="4"
                fill="var(--lab-primary, #FD684A)"
                fillOpacity=".22"
              />

              <path
                d="M254 152H292M254 160H284"
                stroke="var(--lab-text, #F2EEE5)"
                strokeOpacity=".5"
                strokeLinecap="round"
              />

              <rect
                x="254"
                y="172"
                width="39"
                height="10"
                rx="5"
                fill="var(--lab-primary, #FD684A)"
              />
            </g>
          </g>
        )}

        {/* 02 — Digital Systems */}

        {kind === "systems" && (
          <g className={styles.object}>
            {[2, 1, 0].map((layer) => (
              <g key={layer} transform={`translate(0 ${layer * 45})`}>
                <g className={styles.layer}>
                  <path
                    d="M65 70L180 119L295 70V85L180 134L65 85Z"
                    fill="var(--lab-bg, #131B2E)"
                    stroke={edgeStroke}
                    strokeWidth="1.3"
                  />

                  <path
                    d="M65 70L180 21L295 70L180 119Z"
                    fill={materialFill}
                    stroke={edgeStroke}
                    strokeWidth="1.5"
                  />

                  <path d="M82 70L180 29L278 70L180 111Z" fill={glassFill} />

                  <path
                    d="M180 119V134"
                    stroke="var(--lab-primary, #FD684A)"
                    strokeOpacity=".8"
                  />

                  {layer === 0 && (
                    <>
                      <path
                        d="M143 70L180 54L217 70L180 86Z"
                        fill="var(--lab-primary, #FD684A)"
                        fillOpacity=".35"
                        stroke="var(--lab-accent, #FF947B)"
                      />

                      <path
                        d="M180 54V42M143 70H120M217 70H240M180 86V98"
                        stroke="var(--lab-accent, #FF947B)"
                        strokeOpacity=".8"
                      />

                      <circle
                        className={styles.core}
                        cx="180"
                        cy="70"
                        r="5"
                        fill="var(--lab-primary, #FD684A)"
                      />
                    </>
                  )}
                </g>
              </g>
            ))}
          </g>
        )}

        {/* 03 — Digital Growth */}

        {kind === "growth" && (
          <g className={styles.object}>
            <g
              className={styles.orbits}
              stroke="var(--lab-primary, #FD684A)"
              strokeWidth="1.2"
            >
              <ellipse
                cx="180"
                cy="110"
                rx="135"
                ry="54"
                transform="rotate(-28 180 110)"
                opacity=".55"
              />

              <ellipse
                cx="180"
                cy="110"
                rx="135"
                ry="54"
                transform="rotate(28 180 110)"
                opacity=".55"
              />

              <ellipse
                cx="180"
                cy="110"
                rx="85"
                ry="70"
                opacity=".22"
                strokeDasharray="5 8"
              />
            </g>

            <g
              stroke="var(--lab-accent, #FF947B)"
              strokeOpacity=".65"
              strokeWidth="1.3"
            >
              <path d="M180 110L73 57" />
              <path d="M180 110L287 57" />
              <path d="M180 110L73 163" />
              <path d="M180 110L287 163" />
            </g>

            {[
              [73, 57],
              [287, 57],
              [73, 163],
              [287, 163],
            ].map(([x, y], index) => (
              <g key={index} transform={`translate(${x} ${y})`}>
                <g className={styles.node}>
                  <circle
                    r="23"
                    fill={materialFill}
                    stroke={edgeStroke}
                    strokeWidth="1.4"
                  />

                  <circle r="15" fill={glassFill} />

                  <circle r="5" fill="var(--lab-primary, #FD684A)" />
                </g>
              </g>
            ))}

            <g className={styles.primaryObject}>
              <circle
                cx="180"
                cy="110"
                r="42"
                fill={materialFill}
                stroke={edgeStroke}
                strokeWidth="1.8"
              />

              <circle
                cx="180"
                cy="110"
                r="30"
                fill={glassFill}
                stroke="var(--lab-primary, #FD684A)"
                strokeOpacity=".35"
              />

              <circle
                className={styles.core}
                cx="180"
                cy="110"
                r="12"
                fill="var(--lab-primary, #FD684A)"
              />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
