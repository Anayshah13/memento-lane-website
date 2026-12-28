/** The Memento Lane gift box, redrawn as a vector so it stays sharp at any size. */
export function GiftMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="92 66 504 532" className={className} aria-hidden="true">
      {/* Box body */}
      <path d="M108 285 308 345V592L122 537q-14-5-14-20Z" fill="#C3A284" />
      <path d="M108 285l16 5v248q-16-6-16-21Z" fill="#B69278" />
      <path d="M308 345 487 285V515q0 14-14 20L308 592Z" fill="#D8B9A0" />
      {/* Lid */}
      <path d="M99 232q0-8 8-10L308 178l181 42q7 2 7 9L308 272Z" fill="#E8D5C2" />
      <path d="M99 228 308 272V352L107 298q-8-2-8-10Z" fill="#C9A88E" />
      <path d="M496 226 308 272V352L488 296q8-3 8-10Z" fill="#DCC1A8" />
      {/* The M */}
      <path d="M155 278 206 290 308 412V488L208 383V560L155 545Z" fill="#9C4A2C" />
      <path d="M155 278l12 3V548l-12-3Z" fill="#7F3620" />
      <path d="M441 278 400 293 308 412V488L393 383V562L441 546Z" fill="#B85D43" />
      <path d="M441 278l-12 4V550l12-4Z" fill="#8F4028" />
      <path d="M208 383 308 488 393 383" fill="none" stroke="#F0D9C6" strokeWidth="4" />
      {/* Ribbon over the lid */}
      <path d="M158 239 210 250 306 217 284 207Z" fill="#DE9478" />
      <path d="M443 238 397 249 310 217 332 207Z" fill="#E3A288" />
      <path d="M158 239 210 250 207 291 158 279Z" fill="#CF7A5A" />
      <path d="M443 238 397 249 400 296 443 280Z" fill="#D6896B" />
      <path d="M101 229 308 273 495 228" fill="none" stroke="#F6E9DC" strokeWidth="4" />
      {/* Bow */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M300 204C250 214 200 210 157 201M316 204C366 214 410 210 446 201" stroke="#BF6547" strokeWidth="19" />
        <path
          d="M302 198C276 128 240 87 210 87 172 87 170 158 194 182 218 206 270 204 302 204M314 198C340 128 374 87 402 87 440 87 442 158 418 182 394 206 346 204 314 204"
          stroke="#CF7A5A"
          strokeWidth="25"
        />
        <path d="M282 158C262 118 236 92 212 90M330 158C350 118 376 92 400 90" stroke="#EDB098" strokeWidth="6" />
      </g>
      <rect x="294" y="170" width="28" height="50" rx="11" fill="#E3A288" stroke="#BF6547" strokeWidth="5" />
      {/* Tag */}
      <g strokeLinejoin="round" strokeWidth="14">
        <path d="M491 368 542 383 577 497 511 530 475 430Z" fill="#B08C74" stroke="#B08C74" />
        <path d="M494 363 545 379 580 492 516 524 480 426Z" fill="#E6D0BC" stroke="#E6D0BC" />
      </g>
      <circle cx="503" cy="388" r="9" fill="#8C4A33" />
      <path d="M442 277C470 300 490 340 503 386" fill="none" stroke="#C46A4C" strokeWidth="7" strokeLinecap="round" />
      <path
        d="M530 481C508 468 500 452 503 441c4-12 18-12 23-1 4-12 19-14 23-3 4 12-5 29-19 44Z"
        fill="#D4806A"
      />
    </svg>
  );
}
