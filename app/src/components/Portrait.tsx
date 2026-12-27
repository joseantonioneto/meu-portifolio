import Image from "next/image"
import photo from "../../../public/neto.png"

// The contour follows the original portrait, whose natural size is 901 × 903.
function PortraitMask() {
  return (
    <svg className="mask-defs" width="0" height="0" aria-hidden>
      <defs>
        <clipPath id="neto-portrait" clipPathUnits="objectBoundingBox">
          <path clipRule="evenodd" transform="scale(.001109878 .00110742)" d="
            M157 903 L127 851 Q89 802 86 762 L87 724 L98 706 L135 580
            L166 500 Q183 463 197 431 Q200 425 200 409
            L211 385 Q216 381 239 378 L293 363 Q350 340 392 328
            L394 272 Q385 255 381 231
            Q373 233 369 226 Q356 190 365 168 Q369 158 377 165
            Q368 118 383 75 Q385 65 403 50 Q432 16 464 8
            Q490 1 507 10 L532 20 Q546 33 555 46 L576 68
            Q597 107 585 166 Q595 159 600 191 L588 224 Q586 233 576 235
            L559 278 L558 335 Q569 348 594 363 L627 377 L729 427
            Q742 434 746 464 L769 588 L788 701 L794 720 L791 749
            Q805 787 793 794 L787 849 L782 903 Z
            M235 819 L243 727 L237 626 L206 757 Z" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function Portrait() {
  return (
    <div className="portrait">
      <PortraitMask />
      <Image src={photo} alt="Antônio Neto" loading="eager" fetchPriority="high"
        sizes="(max-width: 740px) 96vw, (max-width: 1260px) 48vw, 620px" />
    </div>
  )
}

export function Waves() {
  return (
    <svg className="waves" viewBox="0 0 1000 600" preserveAspectRatio="none"
      fill="none" stroke="url(#threads)" strokeWidth=".9" aria-hidden>
      <defs>
        <linearGradient id="threads">
          <stop stopColor="#bec6cd" stopOpacity="0" />
          <stop offset=".25" stopColor="#bec6cd" stopOpacity=".18" />
          <stop offset=".7" stopColor="#e3e6ea" stopOpacity=".42" />
          <stop offset="1" stopColor="#e3e6ea" stopOpacity=".14" />
        </linearGradient>
      </defs>
      {Array.from({length: 38}, (_, i) => (
        <path key={i} d={`M-5 ${485 + i * 2.5} C 180 ${488 + i * 2.1}, 320 ${235 + i * 6}, 570 ${320 + i * 2}
          S 820 ${275 - i * 6}, 1010 ${82 + i * 6}`} />
      ))}
    </svg>
  )
}
