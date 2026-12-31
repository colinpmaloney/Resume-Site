/** The ground under the plane, with one landmark for each project. */
export function Hills() {
  return (
    <svg className="hills" viewBox="0 0 1440 460" preserveAspectRatio="xMaxYMax slice" aria-hidden>
      <defs>
        <linearGradient id="far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7eaad0" />
          <stop offset="1" stopColor="#b5d8ea" />
        </linearGradient>
        <linearGradient id="near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f7fae" />
          <stop offset="1" stopColor="#8dbbd6" />
        </linearGradient>
      </defs>
      <path d="M380 330L520 215L590 262L700 150L790 232L850 190L1010 330Z" fill="url(#far)" />
      <path d="M700 150L666 185L690 180L706 196L728 176Z" fill="#fff" />
      <path d="M700 350L868 176L920 214L1064 40L1176 168L1232 122L1440 300V350Z" fill="url(#near)" />
      <path d="M1064 40L1176 168L1232 122L1440 300V350H1130L1096 230L1112 150Z" fill="#3a6796" opacity="0.45" />
      <path d="M1064 40L1000 117L1028 108L1046 134L1070 104L1096 138L1110 116L1130 116Z" fill="#fff" />
      <path d="M1232 122L1200 148L1222 146L1236 162L1262 148Z" fill="#fff" />
      <path d="M0 300C180 236 380 262 600 306S1080 300 1440 262V460H0Z" fill="#8cc48b" />
      <path d="M0 352C260 300 520 372 800 344S1240 318 1440 346V460H0Z" fill="#5fa577" />
      <path d="M0 404C300 372 620 420 900 396S1300 388 1440 402V460H0Z" fill="#ffe08a" />
    </svg>
  );
}

export function Library() {
  return (
    <svg viewBox="0 0 200 150" aria-hidden>
      <path d="M22 150H190L200 158H14Z" fill="#10264d" opacity="0.18" />
      <path d="M20 60L100 16L180 60Z" fill="#fff" />
      <path d="M100 16L180 60H128Z" fill="#c9dcec" />
      <circle cx="100" cy="44" r="8" fill="#c4125f" />
      <path d="M26 60H174V72H26Z" fill="#c9dcec" />
      <path d="M32 72H168V138H32Z" fill="#10264d" />
      <path d="M84 92H116V138H84Z" fill="#ffe08a" />
      {[38, 62, 124, 148].map((x) => (
        <g key={x}>
          <path d={`M${x} 72h14v66h-14z`} fill="#fff" />
          <path d={`M${x + 9} 72h5v66h-5z`} fill="#c9dcec" />
        </g>
      ))}
      <path d="M22 138H178V144H22ZM12 144H188V150H12Z" fill="#fff" />
      <path d="M12 147H188V150H12Z" fill="#c9dcec" />
    </svg>
  );
}

export function Clinic() {
  return (
    <svg viewBox="0 0 200 150" aria-hidden>
      <path d="M26 150H188L198 158H18Z" fill="#10264d" opacity="0.18" />
      <path d="M28 56H172V150H28Z" fill="#fff" />
      <path d="M136 56H172V150H136Z" fill="#c9dcec" />
      <path d="M20 46H180V58H20Z" fill="#10264d" />
      <path d="M42 98H78V128H42ZM144 98H164V128H144Z" fill="#7eaad0" />
      <path d="M94 98H124V150H94Z" fill="#10264d" />
      <circle cx="118" cy="126" r="2.5" fill="#ffe08a" />
      <path d="M34 76H132L138 92H28Z" fill="#11695a" />
      <path d="M52 76H69L65 92H46ZM87 76H104L105 92H86Z" fill="#fff" />
      <path d="M72 8H142Q150 8 150 16V34Q150 42 142 42H112L98 54V42H72Q64 42 64 34V16Q64 8 72 8Z" fill="#11695a" />
      <g fill="#fff"><circle cx="90" cy="25" r="4.5" /><circle cx="107" cy="25" r="4.5" /><circle cx="124" cy="25" r="4.5" /></g>
    </svg>
  );
}

export function CellTower() {
  return (
    <svg viewBox="0 0 200 150" aria-hidden>
      <path d="M52 150H160L172 158H44Z" fill="#10264d" opacity="0.18" />
      <g fill="none" stroke="#c4125f" strokeWidth="5" strokeLinecap="round">
        <path d="M80 8Q70 22 80 36M120 8Q130 22 120 36" />
        <path d="M66 0Q48 22 66 44M134 0Q152 22 134 44" />
      </g>
      <g fill="none" stroke="#10264d" strokeWidth="5" strokeLinejoin="round">
        <path d="M66 150L97 26H103L134 150" />
        <path d="M91 52L116 78L78 104L127 124L67 148M109 52L84 78L122 104L73 124L133 148" strokeWidth="3" />
      </g>
      <circle cx="100" cy="22" r="8" fill="#c4125f" />
      <path d="M140 122H172V150H140Z" fill="#fff" />
      <path d="M160 122H172V150H160ZM136 116H176V123H136Z" fill="#c9dcec" />
    </svg>
  );
}
