import type { SketchName } from "@/data/storyboard";

/** Simple frame sketches. Pink marks what the learner can act on. */
const sketches: Record<SketchName, React.ReactNode> = {
  door: (
    <>
      <path d="M0 148h320M0 22h320" />
      <rect x="128" y="40" width="64" height="108" fill="#fff" />
      <circle cx="181" cy="98" r="3.5" fill="currentColor" />
      <text x="160" y="68" textAnchor="middle">
        305
      </text>
      <path d="M34 98h58v38H34zM34 98V84M34 110h58M34 122h58" fill="#fff" />
      <circle cx="44" cy="142" r="6" fill="#fff" />
      <circle cx="82" cy="142" r="6" fill="#fff" />
      <g className="stroke-pink">
        <rect
          x="216"
          y="62"
          width="82"
          height="22"
          rx="11"
          className="fill-pink"
        />
        <rect x="216" y="94" width="82" height="22" rx="11" fill="#fff" />
      </g>
    </>
  ),
  room: (
    <>
      <path d="M0 136h320" />
      <rect x="112" y="24" width="62" height="54" fill="#fff" />
      <path d="M143 24v54" />
      <path d="M20 136V72h14v28h84c8 0 12 5 12 12v24" fill="#fff" />
      <rect x="38" y="88" width="28" height="12" rx="4" fill="#fff" />
      <path d="M210 136v-34h84v34M210 114h84" fill="#fff" />
      <path d="M186 136v-46M174 90h24l-6-20h-12z" fill="#fff" />
      <g className="fill-pink stroke-white">
        <circle cx="94" cy="104" r="9" />
        <circle cx="143" cy="51" r="9" />
        <circle cx="186" cy="80" r="9" />
        <circle cx="252" cy="104" r="9" />
      </g>
    </>
  ),
  decision: (
    <>
      <path d="M0 148h132" />
      <path d="M66 148V84M42 84h48L78 42H54z" fill="currentColor" />
      <rect x="148" y="20" width="152" height="82" rx="4" fill="#fff" />
      <path d="M162 40l4 4 8-8M162 61l4 4 8-8M186 41h98M186 62h98M186 84h64" />
      <rect x="161" y="77" width="13" height="13" className="stroke-pink" />
      <g className="stroke-pink">
        <rect x="148" y="118" width="70" height="26" rx="13" fill="#fff" />
        <rect
          x="230"
          y="118"
          width="70"
          height="26"
          rx="13"
          className="fill-pink"
        />
      </g>
    </>
  ),
};

export function StoryboardSketch({ name }: { name: SketchName }) {
  return (
    <svg
      viewBox="0 0 320 180"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="aspect-video w-full rounded-xl border-2 border-ink bg-blush [&_text]:fill-ink [&_text]:stroke-none [&_text]:font-display [&_text]:text-lg [&_text]:font-semibold"
    >
      <g transform="translate(0 6)">{sketches[name]}</g>
    </svg>
  );
}
