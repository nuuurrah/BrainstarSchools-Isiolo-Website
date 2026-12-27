// Morning in Isiolo: Mount Kenya on the horizon, acacias, and the school.
// To show a photo instead, set images.hero in src/data/site.js.
import { images } from '../data/site.js'

function Acacia({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="22" cy="2" rx="100" ry="8" fill="#a84a22" opacity=".45" />
      <path d="M-6 0C0-50-4-80-52-122l6-4C-14-98 0-90 4-70 10-98 30-112 58-128l5 5C28-98 14-70 10 0z" fill="#4a1f2a" />
      <path d="M-122-122c4-30 44-34 58-42 28-18 82-18 104 0 20 2 72 10 76 40-60 10-170 12-238 2z" fill="#2f6b4a" />
      <path d="M-122-122c66 10 178 8 238-2-2-10-8-17-18-22-56 14-150 16-212 6-4 5-7 11-8 18z" fill="#1f4c3c" />
      <path d="M-58-162c28-18 74-18 92-2-24-4-64-4-92 2z" fill="#6fa05a" />
    </g>
  )
}

function Child({ x, y, shirt, skin, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="10" cy="1" rx="26" ry="4" fill="#a84a22" opacity=".5" />
      <path d="M-8-26h6L-3 0h-6zM3-26h6L10 0H4z" fill={skin} />
      <path d="M-11-44h23l2 22h-27z" fill="var(--main)" />
      <path d="M-11-66q12-8 23 0l3 24h-29z" fill={shirt} />
      <path d="M-11-64l-9 22M12-64l12-16" stroke={skin} strokeWidth="6" strokeLinecap="round" />
      <rect x="-16" y="-62" width="8" height="20" rx="3" fill="var(--second)" />
      <circle cx="1" cy="-80" r="12" fill={skin} />
      <path d="M-11-81a12 12 0 0 1 24 0q-12-7-24 0z" fill="#26131a" />
    </g>
  )
}

export default function HeroScene() {
  if (images.hero) return <img className="hero-photo" src={images.hero} alt={images.heroAlt} />
  return (
    <svg className="scene" viewBox="0 0 1440 620" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Children walking to school in the morning, with acacia trees and Mount Kenya behind">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="1" stopColor="color-mix(in srgb, var(--accent) 40%, white)" />
        </linearGradient>
        <linearGradient id="land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ee9a4d" />
          <stop offset="1" stopColor="#d06a34" />
        </linearGradient>
      </defs>
      <rect width="1440" height="620" fill="url(#sky)" />
      <circle cx="1010" cy="215" r="92" fill="#fff4cf" />
      <path d="M120 420C330 380 440 300 540 262l34-44 22 20 26-46 34 52 24-10 40 50c110 50 250 110 420 136z" fill="#c98a9a" />
      <path d="M622 192l34 52 24-10 40 50c110 50 250 110 420 136H700c10-70-60-120-78-228z" fill="#b06f88" />
      <path d="M540 262l34-44 22 20 26-46 34 52 24-10 26 33-30 10-22-14-24 22-28-24-26 18z" fill="#fff" />
      <path d="M0 400c200-50 380-20 560 0s420-50 880-14v240H0z" fill="#d98a63" />
      <path d="M0 440c260-40 520 10 760-10s460-20 680 6v190H0z" fill="url(#land)" />
      <Acacia x={215} y={478} s={1.25} />
      <Acacia x={655} y={432} s={0.45} />
      <g>
        <path d="M850 482h500l70 26H880z" fill="#a84a22" opacity=".45" />
        <rect x="850" y="352" width="490" height="132" fill="#fff6e6" />
        <rect x="850" y="352" width="490" height="22" fill="#e6cdb4" />
        <path d="M826 356l34-58h470l34 58z" fill="var(--main)" />
        <path d="M826 356l5-9h528l5 9z" fill="#3b0d2d" />
        <path d="M1025 484V292l70-56 70 56v192z" fill="#fff6e6" />
        <path d="M1130 264l35 28v192h-35z" fill="#ecd6bf" />
        <path d="M1008 300l87-72 87 72-10 12-77-62-77 62z" fill="var(--second)" />
        <path d="M1095 284l6 13 14 2-10 9 3 14-13-7-13 7 3-14-10-9 14-2z" fill="var(--accent)" />
        <path d="M1068 484v-88a27 27 0 0 1 54 0v88z" fill="var(--second)" />
        <path d="M1095 370v114" stroke="#0a5a60" strokeWidth="3" />
        {[880, 950, 1192, 1262].map((x) => (
          <g key={x}>
            <rect x={x} y="394" width="50" height="46" fill="var(--second)" />
            <path d={`M${x} 440l26-46h14l-26 46z`} fill="#6cc3c4" />
            <path d={`M${x + 25} 394v46`} stroke="#fff6e6" strokeWidth="4" />
          </g>
        ))}
        <rect x="850" y="462" width="175" height="22" fill="var(--second)" />
        <rect x="1165" y="462" width="175" height="22" fill="var(--second)" />
        <path d="M806 484V250" stroke="#4a1f2a" strokeWidth="5" />
        <path d="M808 252q24-10 44 0t38 0v42q-20 8-40 0t-42 0z" fill="var(--second)" />
      </g>
      <path d="M1066 484h58c10 50-90 80-300 136H520c260-40 520-80 546-136z" fill="#f6c98d" />
      <Child x={905} y={556} shirt="#fff" skin="#6b3a26" s={1.15} />
      <Child x={830} y={584} shirt="#fff" skin="#4f2a1d" s={1.35} />
      <Child x={1010} y={528} shirt="#fff" skin="#5d3222" s={0.9} />
      <path d="M0 560c160-30 300 0 460 60H0z" fill="#a84a22" />
      <path d="M40 580l-10-46 18 38 6-50 8 50 20-34-12 44zM1330 620l-8-52 20 42 8-58 10 56 24-36-14 48z" fill="#2f6b4a" />
    </svg>
  )
}
