'use client'
import { forwardRef } from 'react'

const KonOgon = forwardRef(function KonOgon({ className = '' }, ref) {
  return (
    <svg ref={ref} className={className} viewBox="0 0 480 580" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bodyGlow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#e8362d" stopOpacity="0.18"/>
          <stop offset="100%" stopColor="#e8362d" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="flameGlow" cx="50%" cy="80%" r="60%">
          <stop offset="0%" stopColor="#fefe78" stopOpacity="0.12"/>
          <stop offset="100%" stopColor="#fefe78" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="240" cy="330" rx="200" ry="200" fill="url(#bodyGlow)"/>
      <ellipse cx="340" cy="460" rx="120" ry="100" fill="url(#flameGlow)"/>
      {/* Tail flames */}
      <path d="M318 310 Q370 280 390 240 Q375 265 360 258 Q388 228 382 195 Q362 224 352 215 Q368 188 360 170 Q338 200 344 222 Q326 205 322 220 Q334 244 332 264 Q316 252 312 268 Q326 274 322 292 Z" fill="#e8362d" opacity="0.75"/>
      <path d="M325 295 Q368 265 384 228 Q372 250 358 245 Q378 218 375 190 Q356 215 348 208 Q358 185 352 170 Q334 196 338 215 Q322 200 318 215 Q328 238 326 257 Q312 246 310 260 Q322 268 318 284 Z" fill="#fefe78" opacity="0.22"/>
      {/* Sparks */}
      <circle cx="392" cy="162" r="3.5" fill="#fefe78" opacity="0.85"/>
      <circle cx="408" cy="185" r="2" fill="#fefe78" opacity="0.6"/>
      <circle cx="378" cy="148" r="2.5" fill="#e8362d" opacity="0.7"/>
      <circle cx="400" cy="140" r="1.5" fill="#fefe78" opacity="0.9"/>
      <circle cx="364" cy="162" r="2" fill="#fefe78" opacity="0.5"/>
      <circle cx="415" cy="205" r="3" fill="#e8362d" opacity="0.4"/>
      {/* Body */}
      <ellipse cx="218" cy="310" rx="115" ry="68" transform="rotate(-12 218 310)" fill="#e8362d"/>
      <ellipse cx="298" cy="280" rx="52" ry="42" transform="rotate(-18 298 280)" fill="#e8362d"/>
      <ellipse cx="138" cy="290" rx="44" ry="38" transform="rotate(8 138 290)" fill="#e8362d"/>
      {/* Neck */}
      <path d="M 118 258 L 98 195 Q 95 178 108 168 L 148 158 Q 162 155 165 172 L 158 235 Z" fill="#e8362d"/>
      {/* Head */}
      <ellipse cx="120" cy="150" rx="38" ry="30" transform="rotate(-25 120 150)" fill="#e8362d"/>
      {/* Muzzle */}
      <path d="M 88 162 Q 76 157 78 170 Q 80 183 93 178 Q 102 174 100 162 Z" fill="#e8362d"/>
      <ellipse cx="84" cy="170" rx="4" ry="3" transform="rotate(-15 84 170)" fill="#c42820"/>
      {/* Eye */}
      <circle cx="112" cy="146" r="5" fill="#0e0e0e"/>
      <circle cx="113" cy="145" r="2" fill="#fefe78" opacity="0.6"/>
      {/* Ear */}
      <path d="M 133 128 L 140 108 L 152 122 Z" fill="#e8362d"/>
      <path d="M 136 126 L 141 112 L 149 121 Z" fill="#c42820"/>
      {/* Mane flames */}
      <path d="M 148 158 Q 162 128 156 95 Q 168 118 174 106 Q 178 133 182 120 Q 186 148 190 136 Q 193 158 188 168 Q 172 172 155 168 Z" fill="#e8362d"/>
      <path d="M 152 155 Q 164 126 160 98 Q 170 118 175 108 Q 178 130 181 120 Q 184 144 187 134 Q 189 154 185 163 Z" fill="#c42820" opacity="0.6"/>
      <path d="M 158 148 Q 168 122 166 100 Q 174 118 178 110 Q 180 130 183 121 Q 185 142 182 155 Z" fill="#fefe78" opacity="0.18"/>
      <circle cx="192" cy="112" r="3" fill="#fefe78" opacity="0.8"/>
      <circle cx="178" cy="90" r="2" fill="#fefe78" opacity="0.6"/>
      <circle cx="168" cy="95" r="2.5" fill="#fefe78" opacity="0.5"/>
      {/* Front legs */}
      <path d="M 118 322 L 105 388 Q 103 398 112 400 L 124 400 Q 133 398 132 388 L 134 326 Z" fill="#e8362d"/>
      <path d="M 148 328 L 160 395 Q 162 404 171 402 L 182 400 Q 190 397 188 388 L 170 322 Z" fill="#c42820"/>
      {/* Hind legs */}
      <path d="M 252 355 L 242 420 Q 240 430 250 432 L 262 432 Q 271 430 270 420 L 272 358 Z" fill="#e8362d"/>
      <path d="M 288 348 L 295 415 Q 297 425 307 424 L 318 421 Q 326 418 323 408 L 308 344 Z" fill="#c42820"/>
      {/* Hooves */}
      <rect x="103" y="396" width="32" height="10" rx="2" fill="#7b0023"/>
      <rect x="159" y="396" width="32" height="10" rx="2" fill="#7b0023"/>
      <rect x="240" y="428" width="32" height="10" rx="2" fill="#7b0023"/>
      <rect x="295" y="420" width="32" height="10" rx="2" fill="#7b0023"/>
      {/* Shadow */}
      <ellipse cx="215" cy="448" rx="145" ry="12" fill="#e8362d" opacity="0.08"/>
      {/* Body wisps */}
      <path d="M 195 238 Q 205 218 200 200 Q 210 216 214 208 Q 216 225 218 218 Q 220 232 216 240 Z" fill="#fefe78" opacity="0.14"/>
      <path d="M 175 245 Q 183 228 179 214 Q 188 228 190 222 Q 192 234 188 242 Z" fill="#fefe78" opacity="0.1"/>
    </svg>
  )
})

export default KonOgon
