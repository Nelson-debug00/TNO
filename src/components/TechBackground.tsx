/**
 * Fondo tecnológico claro y estático.
 * Conserva la estética de mallas y ondas, pero sin animaciones, listeners
 * de scroll ni cálculos por frame para no consumir recursos en móvil.
 */
export default function DynamicTechCanvas() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden bg-[#f8fbff]"
      aria-hidden="true"
    >
      {/* ── MALLA DE LUZ CENTRAL ── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_95%_75%_at_50%_40%,#ffffff_0%,#f0f7ff_55%,#e5f1fc_100%)]" />

      {/* ── GRID ISOMÉTRICO ── */}
      <div
        className="absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #0284c7 1px, transparent 1px),
            linear-gradient(-45deg, #0284c7 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at 50% 50%, transparent 20%, black 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, transparent 20%, black 85%)',
        }}
      />

      {/* ── MALLA ESQUINA TOP-RIGHT ── */}
      <div
        className="absolute -right-24 -top-24 h-[750px] w-[850px] opacity-[0.25]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #0ea5e9 1.5px, transparent 1.5px),
            linear-gradient(-45deg, #0284c7 1.5px, transparent 1.5px)
          `,
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(ellipse at 85% 15%, black 25%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 85% 15%, black 25%, transparent 70%)',
        }}
      />

      {/* ── MALLA ESQUINA BOTTOM-LEFT ── */}
      <div
        className="absolute -bottom-24 -left-24 h-[700px] w-[800px] opacity-[0.22]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #0284c7 1.5px, transparent 1.5px),
            linear-gradient(-45deg, #0ea5e9 1.5px, transparent 1.5px)
          `,
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(ellipse at 15% 85%, black 25%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 15% 85%, black 25%, transparent 70%)',
        }}
      />

      {/* ── SVG VECTORIAL ESTÁTICO ── */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="liveWaveGrad1" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="45%" stopColor="#0284c7" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="liveWaveGrad2" x1="0%" y1="15%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="liveWaveGradRight1" x1="100%" y1="100%" x2="0%" y2="20%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.6" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="liveWaveGradRight2" x1="100%" y1="85%" x2="20%" y2="30%">
            <stop offset="0%" stopColor="#0369a1" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* ── GRUPO IZQUIERDO: ONDAS FLUIDAS ── */}
        <g>
          <path
            d="M -120,40 C 180,50 360,260 620,280 C 880,300 1120,540 1560,600 L 1560,950 L -120,950 Z"
            fill="url(#liveWaveGrad1)"
          />
          <path
            d="M -100,120 C 180,120 400,320 620,330 C 840,340 1020,530 1350,560"
            stroke="#0ea5e9"
            strokeWidth="3"
            strokeOpacity="0.35"
            fill="none"
          />
          <path
            d="M -80,180 C 220,160 340,370 650,410 C 960,450 1150,670 1540,740"
            stroke="#0284c7"
            strokeWidth="2.2"
            strokeOpacity="0.45"
            fill="none"
          />
          <path
            d="M -110,230 C 180,210 320,430 680,470 C 1040,510 1200,750 1540,810"
            stroke="#38bdf8"
            strokeWidth="1.8"
            strokeOpacity="0.6"
            strokeDasharray="12 16"
            fill="none"
          />
          <path
            d="M -60,10 C 220,40 350,170 520,200 C 690,230 850,370 1100,420"
            stroke="#7dd3fc"
            strokeWidth="3.5"
            strokeOpacity="0.4"
            fill="none"
          />
        </g>

        {/* ── GRUPO DERECHO: ONDAS FLUIDAS ── */}
        <g>
          <path
            d="M 1560,500 C 1280,500 1100,670 850,720 C 600,770 320,830 -80,860 L -80,980 L 1560,980 Z"
            fill="url(#liveWaveGradRight1)"
          />
          <path
            d="M 1560,620 C 1240,610 1060,760 780,800 C 500,840 220,870 -70,890 L -70,980 L 1560,980 Z"
            fill="url(#liveWaveGradRight2)"
          />
          <path
            d="M 1540,440 C 1300,460 1140,640 880,690 C 620,740 300,810 -80,830"
            stroke="#0284c7"
            strokeWidth="2.4"
            strokeOpacity="0.5"
            fill="none"
          />
          <path
            d="M 1540,560 C 1220,550 1050,710 790,750 C 530,790 240,840 -80,850"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeOpacity="0.65"
            strokeDasharray="10 14"
            fill="none"
          />
          <path
            d="M 1540,360 C 1350,400 1200,570 980,620 C 760,670 540,750 200,780"
            stroke="#7dd3fc"
            strokeWidth="1.8"
            strokeOpacity="0.4"
            fill="none"
          />
        </g>

        {/* ── CIRCUITOS PCB (TOP RIGHT) ── */}
        <g stroke="#0284c7" strokeOpacity="0.42" strokeWidth="1.8" fill="none">
          <path d="M 900,100 L 980,100 L 1040,160 L 1220,160 L 1260,200 L 1380,200" />
          <path d="M 950,140 L 1020,140 L 1070,190 L 1180,190 L 1220,230 L 1340,230" />
          <path d="M 1010,70 L 1060,70 L 1120,130 L 1280,130 L 1320,170 L 1400,170" />
          <path d="M 1120,220 L 1160,220 L 1200,260 L 1300,260" />
          <path d="M 880,170 L 920,170 L 960,210 L 1060,210" />
          <path d="M 1080,40 L 1130,40 L 1170,80 L 1270,80" />
        </g>

        <g stroke="#00b4ff" strokeWidth="2" strokeOpacity="0.75" fill="none">
          <path d="M 1040,160 L 1220,160 L 1260,200" strokeDasharray="12 16" />
          <path d="M 1070,190 L 1180,190" strokeDasharray="10 14" />
        </g>

        <g fill="#0284c7" fillOpacity="0.6">
          <circle cx="900" cy="100" r="4" />
          <circle cx="950" cy="140" r="3.5" />
          <circle cx="1010" cy="70" r="4" />
          <circle cx="880" cy="170" r="3" />
          <circle cx="1080" cy="40" r="3.5" />
          <circle cx="1270" cy="80" r="4" />
          <circle cx="1380" cy="200" r="4.5" />
          <circle cx="1340" cy="230" r="4" />
          <circle cx="1400" cy="170" r="4.5" />
          <circle cx="1300" cy="260" r="3.5" />
          <circle cx="1060" cy="210" r="3.5" />

          <circle cx="1380" cy="200" r="8" stroke="#00b4ff" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
          <circle cx="1010" cy="70" r="7" stroke="#00b4ff" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
          <circle cx="900" cy="100" r="7" stroke="#00b4ff" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
        </g>

        {/* ── CIRCUITOS PCB (BOTTOM LEFT) ── */}
        <g stroke="#0284c7" strokeOpacity="0.38" strokeWidth="1.8" fill="none">
          <path d="M 60,720 L 160,720 L 220,660 L 380,660 L 440,600 L 580,600" />
          <path d="M 100,760 L 190,760 L 250,700 L 420,700 L 470,650 L 590,650" />
          <path d="M 140,800 L 230,800 L 290,740 L 460,740 L 510,690 L 630,690" />
          <path d="M 300,630 L 350,630 L 390,590 L 480,590" />
          <path d="M 40,680 L 110,680 L 160,630 L 260,630" />
        </g>

        <g stroke="#00b4ff" strokeWidth="2" strokeOpacity="0.75" fill="none">
          <path d="M 220,660 L 380,660" strokeDasharray="12 16" />
          <path d="M 250,700 L 420,700" strokeDasharray="10 14" />
        </g>

        <g fill="#0284c7" fillOpacity="0.6">
          <circle cx="60" cy="720" r="4" />
          <circle cx="100" cy="760" r="3.5" />
          <circle cx="140" cy="800" r="4" />
          <circle cx="40" cy="680" r="3.5" />
          <circle cx="260" cy="630" r="3.5" />
          <circle cx="480" cy="590" r="3.5" />
          <circle cx="580" cy="600" r="4" />
          <circle cx="590" cy="650" r="4" />
          <circle cx="630" cy="690" r="4.5" />

          <circle cx="580" cy="600" r="7.5" stroke="#00b4ff" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
          <circle cx="60" cy="720" r="7" stroke="#00b4ff" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
        </g>

        {/* ── ELEMENTOS TECNOLÓGICOS INTERMEDIOS ── */}
        <g stroke="#0284c7" strokeOpacity="0.25" strokeWidth="1.5" fill="none">
          <path d="M 720,380 L 760,420 L 860,420 L 900,460" />
          <path d="M 640,490 L 680,490 L 720,530 L 790,530" />
        </g>
        <g fill="#0284c7" fillOpacity="0.4">
          <circle cx="720" cy="380" r="3" />
          <circle cx="900" cy="460" r="3.5" />
          <circle cx="640" cy="490" r="3" />
          <circle cx="790" cy="530" r="3" />
        </g>
      </svg>
    </div>
  )
}
