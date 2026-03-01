/**
 * DirtRoadSVG — Wide, photorealistic dirt road using actual texture image
 * Uses an SVG clipPath on a real dirt photo to create the winding road shape.
 * The road is intentionally WIDE — like a real road a car can drive down.
 * No bushes, no cartoon elements.
 */

const DIRT_TEXTURE = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663338020430/rPAxFHVjLXmDzqyI.jpg";

/**
 * The winding road shape — very wide, filling most of the viewBox width.
 * ViewBox is 600 wide, road spans roughly 50-550 (500px wide = ~83% of container).
 * Gentle S-curves give natural winding feel without being too extreme.
 */
const roadClipPath = `
  M 30,0
  C 25,150 10,300 40,500
  C 70,700 100,800 110,1000
  C 120,1200 60,1350 30,1500
  C 0,1650 50,1800 80,2000
  C 110,2200 40,2300 30,2400

  L 570,2400

  C 560,2300 490,2200 520,2000
  C 550,1800 600,1650 570,1500
  C 540,1350 480,1200 490,1000
  C 500,800 530,700 560,500
  C 590,300 575,150 570,0
  Z
`;

export default function DirtRoadSVG({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 600 2400"
        className="w-full h-full relative"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Clip path defining the winding road shape */}
          <clipPath id="roadClip">
            <path d={roadClipPath} />
          </clipPath>

          {/* Soft drop shadow for road depth */}
          <filter id="roadShadow" x="-5%" y="-1%" width="110%" height="102%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="10" result="blur" />
            <feOffset dx="0" dy="6" result="offsetBlur" />
            <feFlood floodColor="#1a0e05" floodOpacity="0.3" result="color" />
            <feComposite in="color" in2="offsetBlur" operator="in" result="shadow" />
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Very subtle edge roughness — just enough to not look perfectly cut */}
          <filter id="roughEdge" x="-3%" y="-1%" width="106%" height="102%">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.015 0.003"
              numOctaves="3"
              seed="12"
              result="warp"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="warp"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Dark vignette overlay for road edges — gives depth */}
          <linearGradient id="edgeDarken" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000" stopOpacity="0.2" />
            <stop offset="8%" stopColor="#000" stopOpacity="0.08" />
            <stop offset="20%" stopColor="#000" stopOpacity="0" />
            <stop offset="80%" stopColor="#000" stopOpacity="0" />
            <stop offset="92%" stopColor="#000" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.2" />
          </linearGradient>

          {/* Subtle center wear pattern */}
          <linearGradient id="centerWear" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000" stopOpacity="0" />
            <stop offset="35%" stopColor="#fff" stopOpacity="0.04" />
            <stop offset="50%" stopColor="#fff" stopOpacity="0.06" />
            <stop offset="65%" stopColor="#fff" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Shadow layer behind the road for depth */}
        <path
          d={roadClipPath}
          fill="#2C1810"
          opacity="0.15"
          transform="translate(3, 5)"
          filter="url(#roughEdge)"
        />

        {/* Road surface — real dirt texture clipped to the wide winding shape */}
        <g clipPath="url(#roadClip)" filter="url(#roughEdge)">
          {/* Tile the dirt texture across the full road width and height */}
          {[0, 600, 1200, 1800].map((yOffset) => (
            <image
              key={yOffset}
              href={DIRT_TEXTURE}
              x="0"
              y={yOffset}
              width="600"
              height="600"
              preserveAspectRatio="xMidYMid slice"
            />
          ))}
        </g>

        {/* Edge darkening overlay for depth */}
        <g clipPath="url(#roadClip)">
          <rect x="0" y="0" width="600" height="2400" fill="url(#edgeDarken)" />
        </g>

        {/* Center wear — lighter strip down the middle where tires don't go */}
        <g clipPath="url(#roadClip)">
          <rect x="0" y="0" width="600" height="2400" fill="url(#centerWear)" />
        </g>

        {/* Subtle tire track impressions */}
        <g clipPath="url(#roadClip)" opacity="0.06">
          <path
            d={`
              M 200,0 C 195,150 180,300 210,500 C 240,700 270,800 280,1000
              C 290,1200 230,1350 200,1500 C 170,1650 220,1800 250,2000
              C 280,2200 210,2300 200,2400
            `}
            fill="none"
            stroke="#3E2723"
            strokeWidth="4"
          />
          <path
            d={`
              M 400,0 C 395,150 380,300 410,500 C 440,700 470,800 480,1000
              C 490,1200 430,1350 400,1500 C 370,1650 420,1800 450,2000
              C 480,2200 410,2300 400,2400
            `}
            fill="none"
            stroke="#3E2723"
            strokeWidth="4"
          />
        </g>
      </svg>
    </div>
  );
}
