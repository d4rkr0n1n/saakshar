import { Layer } from "./Parallax";

/** Open book with a sapling, rising sun and letters in three scripts. Layers drift at different speeds. */
export function HeroArt() {
  return (
    <svg viewBox="0 0 480 400" role="img" aria-labelledby="art-t" className="block h-auto w-full max-w-[480px] overflow-visible">
      <title id="art-t">
        An open book with a green sapling growing from its pages, under a rising saffron sun, with the letters अ, A and १ floating
        above
      </title>

      {/* Far: sun drifts slowest */}
      <Layer as="g" speed={-0.12}>
        <circle cx="240" cy="170" r="120" fill="#FF9933" />
        <circle cx="222" cy="152" r="84" fill="#FFFFFF" opacity=".16" />
      </Layer>

      {/* Near: book and sapling stay put */}
      <ellipse cx="240" cy="352" rx="200" ry="22" fill="#000000" opacity=".12" />
      <path d="M240 280 C238 230 244 190 240 140" stroke="#0F6B06" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M240 200 C200 196 176 170 172 140 C206 140 234 160 240 200Z" fill="#138808" />
      <path d="M240 200 C214 190 196 170 172 140" stroke="#0F6B06" strokeWidth="2" fill="none" />
      <path d="M241 170 C280 168 306 140 310 108 C274 108 246 130 241 170Z" fill="#1FA30F" />
      <path d="M241 170 C268 158 290 134 310 108" stroke="#0F6B06" strokeWidth="2" fill="none" />
      <path d="M240 142 C226 120 228 98 240 80 C254 98 254 120 240 142Z" fill="#138808" />

      <path d="M240 290 C200 270 140 268 80 282 L80 340 C140 326 200 328 240 348Z" fill="#E8E6DF" />
      <path d="M240 280 C200 258 140 256 84 270 L84 330 C140 316 200 318 240 338Z" fill="#FFFFFF" stroke="#1A1A2E" strokeOpacity=".25" />
      <path d="M240 290 C280 270 340 268 400 282 L400 340 C340 326 280 328 240 348Z" fill="#D9D6CC" />
      <path d="M240 280 C280 258 340 256 396 270 L396 330 C340 316 280 318 240 338Z" fill="#FFFFFF" stroke="#1A1A2E" strokeOpacity=".25" />
      <path d="M240 280 L240 338" stroke="#1A1A2E" strokeOpacity=".35" strokeWidth="2" />
      <g stroke="#000080" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M108 284 C150 276 190 278 220 290" />
        <path d="M108 300 C150 292 190 294 220 306" />
        <path d="M108 316 C140 309 170 310 196 318" />
        <path d="M260 290 C290 278 330 276 372 284" />
        <path d="M260 306 C290 294 330 292 372 300" />
        <path d="M284 318 C310 310 340 309 372 316" />
      </g>

      {/* Nearest: letters float a little faster than the page */}
      <g fontFamily="var(--font-fraunces), Georgia, serif" fontWeight="700" textAnchor="middle">
        <Layer as="g" speed={0.1}>
          <circle cx="96" cy="96" r="34" fill="#FFFFFF" stroke="#1A1A2E" strokeOpacity=".2" />
          <text x="96" y="110" fontSize="40" fill="#1A1A2E">अ</text>
        </Layer>
        <Layer as="g" speed={0.18}>
          <circle cx="388" cy="72" r="30" fill="#000080" />
          <text x="388" y="85" fontSize="36" fill="#FFFFFF">A</text>
        </Layer>
        <Layer as="g" speed={0.06}>
          <circle cx="404" cy="196" r="26" fill="#138808" />
          <text x="404" y="208" fontSize="32" fill="#FFFFFF">१</text>
        </Layer>
      </g>
    </svg>
  );
}
