"use client";

export function MadhubaniBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.18]">
      <svg
        className="absolute w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="student-life-pattern"
            x="0"
            y="0"
            width="500"
            height="500"
            patternUnits="userSpaceOnUse"
          >
            {/* Student Studying (top left) - soft blue pastel */}
            <g opacity="0.4">
              {/* Head */}
              <circle cx="60" cy="50" r="8" fill="none" stroke="#87CEEB" strokeWidth="1.5" />
              {/* Body sitting */}
              <line x1="60" y1="58" x2="60" y2="75" stroke="#87CEEB" strokeWidth="1.5" />
              {/* Arms holding book */}
              <line x1="60" y1="62" x2="48" y2="68" stroke="#87CEEB" strokeWidth="1.5" />
              <line x1="60" y1="62" x2="72" y2="68" stroke="#87CEEB" strokeWidth="1.5" />
              {/* Book */}
              <rect x="45" y="65" width="30" height="20" fill="none" stroke="#87CEEB" strokeWidth="1.2" rx="2" />
              <line x1="60" y1="65" x2="60" y2="85" stroke="#87CEEB" strokeWidth="0.8" />
              {/* Legs */}
              <line x1="58" y1="75" x2="55" y2="90" stroke="#87CEEB" strokeWidth="1.2" />
              <line x1="62" y1="75" x2="65" y2="90" stroke="#87CEEB" strokeWidth="1.2" />
            </g>
            
            {/* Athlete/Sports (top right) - soft pink pastel */}
            <g opacity="0.4">
              {/* Head */}
              <circle cx="440" cy="50" r="8" fill="none" stroke="#FFB6C1" strokeWidth="1.5" />
              {/* Body */}
              <line x1="440" y1="58" x2="440" y2="75" stroke="#FFB6C1" strokeWidth="1.5" />
              {/* Arms raised in celebration */}
              <line x1="440" y1="62" x2="420" y2="45" stroke="#FFB6C1" strokeWidth="1.5" />
              <line x1="440" y1="62" x2="460" y2="45" stroke="#FFB6C1" strokeWidth="1.5" />
              {/* Legs in motion */}
              <line x1="438" y1="75" x2="430" y2="95" stroke="#FFB6C1" strokeWidth="1.2" />
              <line x1="442" y1="75" x2="450" y2="95" stroke="#FFB6C1" strokeWidth="1.2" />
              {/* Ball */}
              <circle cx="460" cy="35" r="4" fill="none" stroke="#FFB6C1" strokeWidth="1" />
            </g>
            
            {/* Graduation (middle center) - soft yellow pastel */}
            <g opacity="0.4">
              {/* Head */}
              <circle cx="250" cy="70" r="8" fill="none" stroke="#FFEB99" strokeWidth="1.5" />
              {/* Body in robes */}
              <path d="M 250 78 L 240 95 L 260 95 Z" fill="none" stroke="#FFEB99" strokeWidth="1.5" />
              {/* Arms */}
              <line x1="243" y1="80" x2="230" y2="75" stroke="#FFEB99" strokeWidth="1.2" />
              <line x1="257" y1="80" x2="270" y2="75" stroke="#FFEB99" strokeWidth="1.2" />
              {/* Graduation cap */}
              <rect x="240" y="56" width="20" height="3" fill="none" stroke="#FFEB99" strokeWidth="1.2" />
              <line x1="250" y1="59" x2="250" y2="62" stroke="#FFEB99" strokeWidth="1.2" />
              {/* Diploma */}
              <rect x="265" y="78" width="18" height="10" fill="none" stroke="#FFEB99" strokeWidth="1" rx="1" />
              <line x1="268" y1="81" x2="279" y2="81" stroke="#FFEB99" strokeWidth="0.8" />
            </g>
            
            {/* Engineer/Creative Work (bottom left) - soft teal pastel */}
            <g opacity="0.4">
              {/* Head */}
              <circle cx="80" cy="420" r="8" fill="none" stroke="#98D8C8" strokeWidth="1.5" />
              {/* Body */}
              <line x1="80" y1="428" x2="80" y2="450" stroke="#98D8C8" strokeWidth="1.5" />
              {/* Arms at drafting table */}
              <line x1="80" y1="432" x2="60" y2="440" stroke="#98D8C8" strokeWidth="1.5" />
              <line x1="80" y1="432" x2="100" y2="440" stroke="#98D8C8" strokeWidth="1.5" />
              {/* Drafting board/desk */}
              <rect x="55" y="445" width="50" height="8" fill="none" stroke="#98D8C8" strokeWidth="1.2" rx="1" />
              {/* Tools/pen */}
              <line x1="70" y1="442" x2="70" y2="455" stroke="#98D8C8" strokeWidth="1" />
              <line x1="85" y1="442" x2="85" y2="455" stroke="#98D8C8" strokeWidth="1" />
            </g>
            
            {/* Interconnecting paths/lines showing connection */}
            <line x1="90" y1="95" x2="200" y2="250" stroke="#87CEEB" strokeWidth="0.8" opacity="0.3" strokeDasharray="3,3" />
            <line x1="410" y1="95" x2="300" y2="250" stroke="#FFB6C1" strokeWidth="0.8" opacity="0.3" strokeDasharray="3,3" />
            <line x1="80" y1="410" x2="250" y2="300" stroke="#98D8C8" strokeWidth="0.8" opacity="0.3" strokeDasharray="3,3" />
            <line x1="420" y1="410" x2="250" y2="300" stroke="#FFEB99" strokeWidth="0.8" opacity="0.3" strokeDasharray="3,3" />
            
            {/* Central inspiration point */}
            <circle cx="250" cy="250" r="15" fill="none" stroke="#FFD700" strokeWidth="1" opacity="0.5" />
            <circle cx="250" cy="250" r="10" fill="none" stroke="#FFD700" strokeWidth="0.8" opacity="0.3" />
            
            {/* Decorative flourishes */}
            <path d="M 20 20 Q 30 15 40 20" fill="none" stroke="#87CEEB" strokeWidth="0.8" opacity="0.3" />
            <path d="M 460 480 Q 470 475 480 480" fill="none" stroke="#FFB6C1" strokeWidth="0.8" opacity="0.3" />
            <path d="M 480 20 Q 470 30 480 40" fill="none" stroke="#98D8C8" strokeWidth="0.8" opacity="0.3" />
            <path d="M 20 480 Q 30 470 40 480" fill="none" stroke="#FFEB99" strokeWidth="0.8" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#student-life-pattern)" />
      </svg>
    </div>
  );
}
