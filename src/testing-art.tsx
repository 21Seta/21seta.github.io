// Hand-drawn, scalable pen strokes. Every detail uses the site's current palette.
export default function TestingArt() {
  return (
    <svg
      viewBox="0 0 476 286"
      className="sketch"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lens" x2=".8" y2="1">
          <stop stopColor="currentColor" stopOpacity=".14" />
          <stop offset=".66" stopColor="currentColor" stopOpacity=".02" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".11" />
        </linearGradient>
        <pattern
          id="pencil"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(36)"
        >
          <path d="M0 0V6" strokeWidth="1.5" />
        </pattern>
      </defs>
      <g strokeWidth="1.75" strokeDasharray="4 7" opacity=".62">
        <path className="flight" d="M62 153V195Q62 225 93 225H105" />
        <path
          className="flight"
          d="M146 56L160 42Q170 32 185 32H308Q324 32 338 49"
        />
        <path className="flight" d="M387 197v10Q387 232 362 232H354" />
      </g>
      <g className="terminal" transform="translate(29 60) rotate(-6 55 40)">
        <path
          className="wash"
          d="M9 0L97 1Q109 1 109 12L108 64Q108 76 96 76L11 75Q0 76 0 65L-1 12Q-1 0 9 0Z"
        />
        <path d="M0 18Q40 17 108 19M10 9h.5M19 9h.5M28 9h.5M26 34l14 11-14 11M48 56l24 .4" />
        <path
          d="M7 79Q35 80 101 80Q113 80 113 66V10"
          strokeWidth="1.4"
          opacity=".8"
        />
      </g>
      <g transform="translate(338 72) rotate(6 42 48)">
        <path
          className="wash"
          d="M17 2L5 2Q-3 2-2 11L-1 96Q-1 102 7 102L77 101Q84 101 84 93L85 11Q85 2 77 2H67"
        />
        <path
          d="M18 11H7L8 93L76 92L77 11H67M23 14L23 0Q24-4 33-4C35-16 51-15 53-4Q62-5 62 1V14Q48 13 23 14Z"
          strokeWidth="2.1"
        />
        <path d="M43 -5v.1" strokeWidth="4" />
        <g className="highlight" strokeWidth="3.4">
          <path d="M16 30l5 6 12-14M16 52l5 5 12-13M16 73l5 5 12-13" />
        </g>
        <path d="M41 31l23-.5M41 51l25 .5M41 74l17-.5" />
        <path
          d="M87 15L88 95Q87 104 80 105L9 106"
          strokeWidth="1.3"
          opacity=".8"
        />
      </g>
      <g transform="translate(227 138) rotate(-3)">
        <g className="magnifier">
          <path d="M34 42L50 59L62 47L46 31" />
          <path
            className="wash"
            d="M45 61Q46 53 64 43L115 91Q123 101 113 110Q103 120 94 112Z"
          />
          <path
            fill="url(#pencil)"
            strokeWidth="1.3"
            d="M45 61L51 54L100 106Q107 112 115 105Q104 121 93 111Z"
          />
          <path
            d="M56 72L74 54M60 76L78 58M82 70L104 91M107 94L109 96"
            strokeWidth="1.95"
          />
          <path
            className="wash"
            d="M-60 -3C-59-37-33-61 2-60C36-59 60-34 60 0C59 34 34 59 0 60C-33 60-60 33-60-3Z"
          />
          <path
            fill="url(#lens)"
            d="M-52-1C-51-30-29-52 0-52C29-52 52-30 52 0C52 29 29 51 0 51C-31 51-52 27-52-1Z"
          />
          <path
            d="M-43-9Q-38-28-23-36M-16-39l6-2M39 15Q35 24 26 31"
            strokeWidth="2.2"
          />
          <g className="highlight" transform="rotate(3)" strokeWidth="2.7">
            <path d="M-11-11C-12-23 11-24 11-11M-6-19L-13-26M6-19L13-26M-16-4L-24-5L-27-13M-17 5H-28M-15 14L-23 18L-25 25M16-4L24-5L27-13M17 5H28M15 14L23 18L25 25" />
            <path
              fill="currentColor"
              fillOpacity=".13"
              d="M-17 0Q-17-11-9-11H9Q17-11 17-1V7C17 30-17 30-17 7Z"
            />
            <path d="M-17 1Q0-1 17 1M0 2L0 22" />
          </g>
        </g>
      </g>
      <g transform="translate(147 225)" strokeWidth="3">
        <path d="M-15-11L-29 0L-16 11M6-19L-6 20M16-11L29 0L16 11" />
      </g>
    </svg>
  );
}

export function Margins() {
  return (
    <div className="margins" aria-hidden="true">
      <svg
        className="edge left"
        viewBox="0 0 104 770"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <g transform="translate(51 66) rotate(-19)">
          <path d="M-13-30H13Q17-30 17-26Q17-22 12-22H-12Q-16-22-16-26Q-16-30-13-30ZM-11-22V16C-11 34 11 33 11 16V-22M-10 1Q-5-3 0 1T10 1M3-14H10M4-7H10" />
          <circle cx="1" cy="10" r="2" />
          <path d="M-19 -40v-1m-8 13v-1m-2-13v-1" strokeWidth="4" />
        </g>
        <g transform="translate(48 366) rotate(12)">
          <path d="M-31-10H-6V10H-31ZM11-28H33V-9H11ZM11 10H33V29H11ZM-6 0H3M11-18H3V20H11" />
          <path d="M-25 0L-20 5L-11-6M17-18L21-15L28-23M18 15L26 24M26 15L18 24" />
        </g>
        <g transform="translate(55 625) rotate(-16)">
          <path d="M-15-24Q-23-24-23-15V17Q-23 25-15 25H15Q23 25 23 17V-15Q23-24 15-24ZM-22-12H22M-10 5L-4 11L11-4" />
        </g>
      </svg>
      <svg
        className="edge right"
        viewBox="0 0 104 770"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <g transform="translate(57 88) rotate(13)">
          <path d="M-9-23Q-22-24-20-11T-30 0Q-19 0-20 11T-9 23M9-23Q22-24 20-11T30 0Q19 0 20 11T9 23M-9 1h.1M0 1h.1M9 1h.1" />
        </g>
        <g transform="translate(56 325) rotate(14)">
          <path d="M-18 18L-33 32L-26 36L-13 21M-25 0C-25-33 25-33 25 0C25 33-25 33-25 0ZM-11 0L-4 7L12-9" />
        </g>
        <g transform="translate(51 564) rotate(-13)">
          <ellipse rx="25" ry="8" cy="-20" />
          <path d="M-25-20V19C-25 31 25 31 25 19V-20M-25-7C-25 4 25 4 25-7M-25 6C-25 17 25 17 25 6M-14-7h.1M-14 6h.1M-14 19h.1" />
        </g>
      </svg>
    </div>
  );
}
