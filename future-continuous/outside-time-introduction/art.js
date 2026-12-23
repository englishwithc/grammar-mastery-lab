/* ============================================================
   OUTSIDE TIME — illustrated SVG art library
   Every scene is self-contained (no external images or fonts).
   ============================================================ */
(function () {
  'use strict';

  let uidCounter = 0;
  const uid = (prefix) => `${prefix}${++uidCounter}`;

  const INK = '#17132f';
  const SKIN = '#f3b07d';
  const SKIN_DARK = '#d98a5c';
  const HAIR = '#2b1b2f';
  const HOODIE = '#ff9a3c';
  const HOODIE_DARK = '#e1791e';
  const BACKPACK = '#20c7b6';
  const PANTS = '#29305c';
  const SHOE = '#ff5a5a';

  const ink = (w = 5, extra = '') =>
    `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}`;

  /* ------------------------------------------------------------
     Leo, floating (reused in the cinematic, splash page & bubble)
     ------------------------------------------------------------ */
  function leoFloatMarkup() {
    return `
      <g class="leo-float-body">
        <!-- back arm, raised -->
        <path d="M78 112 C58 105 43 91 32 72" fill="none" ${ink(24)}/>
        <path d="M78 112 C58 105 43 91 32 72" fill="none" stroke="${HOODIE}" stroke-width="14" stroke-linecap="round"/>
        <circle cx="28" cy="64" r="11" fill="${SKIN}" ${ink(5)}/>

        <!-- backpack -->
        <rect x="47" y="98" width="39" height="68" rx="14" fill="${BACKPACK}" ${ink(5)}/>
        <rect x="54" y="121" width="23" height="21" rx="7" fill="#139b91" ${ink(3)}/>

        <!-- back leg, bent -->
        <path d="M112 160 Q132 183 150 171" fill="none" ${ink(30)}/>
        <path d="M112 160 Q132 183 150 171" fill="none" stroke="${PANTS}" stroke-width="19" stroke-linecap="round"/>
        <g transform="rotate(28 158 167)">
          <ellipse cx="158" cy="167" rx="17" ry="10" fill="${SHOE}" ${ink(5)}/>
          <path d="M147 171 Q158 176 169 171" fill="none" stroke="#fff4dc" stroke-width="3.5" stroke-linecap="round"/>
        </g>

        <!-- front leg -->
        <path d="M87 160 Q76 186 80 213" fill="none" ${ink(30)}/>
        <path d="M87 160 Q76 186 80 213" fill="none" stroke="${PANTS}" stroke-width="19" stroke-linecap="round"/>
        <g transform="rotate(-8 79 222)">
          <ellipse cx="79" cy="222" rx="18" ry="10" fill="${SHOE}" ${ink(5)}/>
          <path d="M67 226 Q79 231 91 226" fill="none" stroke="#fff4dc" stroke-width="3.5" stroke-linecap="round"/>
        </g>

        <!-- hoodie torso -->
        <path d="M74 100 C83 91 117 91 126 100 L134 159 C118 169 82 169 66 159 Z" fill="${HOODIE}" ${ink(6)}/>
        <path d="M79 104 Q100 116 121 104" fill="none" stroke="${HOODIE_DARK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M84 141 L116 141 L121 155 Q100 164 79 155 Z" fill="#ef8a2d" ${ink(4)}/>
        <path d="M94 166 L97 177 M106 166 L103 177" fill="none" stroke="#fff4dc" stroke-width="4" stroke-linecap="round"/>

        <!-- backpack straps -->
        <path d="M84 103 C78 118 79 134 83 145" fill="none" ${ink(10)}/>
        <path d="M84 103 C78 118 79 134 83 145" fill="none" stroke="#2fe0cc" stroke-width="4" stroke-linecap="round"/>
        <path d="M117 103 C123 118 122 134 118 146" fill="none" ${ink(10)}/>
        <path d="M117 103 C123 118 122 134 118 146" fill="none" stroke="#2fe0cc" stroke-width="4" stroke-linecap="round"/>

        <!-- head -->
        <circle cx="69" cy="67" r="7" fill="${SKIN}" ${ink(4)}/>
        <circle cx="100" cy="62" r="31" fill="${SKIN}" ${ink(6)}/>
        <path d="M69 60 C65 39 80 25 100 27 C120 25 136 39 132 60 C125 52 121 47 114 44 C104 53 88 48 80 41 C77 48 73 55 69 60 Z" fill="${HAIR}" ${ink(5)}/>
        <path d="M84 37 Q98 31 112 36" fill="none" stroke="#4a2f4c" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="88" cy="63" rx="5.5" ry="6.5" fill="#fff8ee" ${ink(3)}/>
        <circle cx="89.5" cy="61.5" r="2.8" fill="${INK}"/>
        <circle cx="90.4" cy="60.3" r="0.9" fill="#fff"/>
        <ellipse cx="112" cy="63" rx="5.5" ry="6.5" fill="#fff8ee" ${ink(3)}/>
        <circle cx="113.5" cy="61.5" r="2.8" fill="${INK}"/>
        <circle cx="114.4" cy="60.3" r="0.9" fill="#fff"/>
        <path d="M81 53 Q88 50 94 54 M106 54 Q112 50 119 53" fill="none" stroke="${HAIR}" stroke-width="3" stroke-linecap="round"/>
        <path d="M100 69 Q98 73 102 74" fill="none" stroke="${SKIN_DARK}" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="100" cy="84" rx="7.5" ry="5.5" fill="#6b2034" ${ink(3)}/>
        <ellipse cx="100" cy="86" rx="4" ry="2.4" fill="#ff7a8a"/>
        <circle cx="80" cy="77" r="6" fill="#ff6d7d" opacity=".4"/>
        <circle cx="120" cy="77" r="6" fill="#ff6d7d" opacity=".4"/>

        <!-- front arm, reaching out -->
        <path d="M123 112 Q148 124 166 106" fill="none" ${ink(24)}/>
        <path d="M123 112 Q148 124 166 106" fill="none" stroke="${HOODIE}" stroke-width="14" stroke-linecap="round"/>
        <circle cx="170" cy="99" r="11" fill="${SKIN}" ${ink(5)}/>
      </g>`;
  }

  function leoFloat() {
    return `<svg viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" class="art-svg leo-float-svg" aria-hidden="true" focusable="false">${leoFloatMarkup()}</svg>`;
  }

  /* ------------------------------------------------------------
     Cinematic supporting art
     ------------------------------------------------------------ */
  function watch() {
    const ticks = Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      const r1 = i % 3 === 0 ? 34 : 38;
      const r2 = 42;
      return `<line x1="${65 + Math.sin(a) * r1}" y1="${88 - Math.cos(a) * r1}" x2="${65 + Math.sin(a) * r2}" y2="${88 - Math.cos(a) * r2}" stroke="${INK}" stroke-width="${i % 3 === 0 ? 4 : 2.5}" stroke-linecap="round"/>`;
    }).join('');
    return `<svg viewBox="0 0 130 160" xmlns="http://www.w3.org/2000/svg" class="art-svg" aria-hidden="true" focusable="false">
      <circle cx="65" cy="20" r="14" fill="none" ${ink(7)}/>
      <rect x="52" y="31" width="26" height="16" rx="5" fill="#ffc53d" ${ink(5)}/>
      <circle cx="65" cy="92" r="57" fill="#ffc53d" ${ink(6)}/>
      <circle cx="65" cy="92" r="45" fill="#fff4dc" ${ink(4)}/>
      ${ticks}
      <path d="M65 92 L46 62 L55 55 L68 74 L82 55 L92 64 L74 86 L92 108" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="65" cy="92" r="5" fill="#ff5a5a" ${ink(3)}/>
      <path d="M12 30 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#fff4dc" opacity=".9"/>
      <path d="M112 128 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#fff4dc" opacity=".8"/>
    </svg>`;
  }

  function earth() {
    return `<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg" class="art-svg" aria-hidden="true" focusable="false">
      <circle cx="75" cy="75" r="58" fill="#4fa8ff" opacity=".16"/>
      <circle cx="75" cy="75" r="49" fill="#2e86e6" ${ink(6)}/>
      <path d="M39 62 C48 48 63 43 74 48 C85 53 78 65 91 68 C101 70 99 83 87 85 C74 87 72 74 60 77 C49 80 37 75 39 62 Z" fill="#58d68d"/>
      <path d="M95 97 C108 91 122 96 123 107 C124 117 111 124 99 119 C87 114 84 103 95 97 Z" fill="#58d68d"/>
      <path d="M48 108 C54 101 64 102 66 110 C67 118 57 122 50 118 C45 115 45 111 48 108 Z" fill="#58d68d"/>
      <path d="M43 86 C52 78 68 79 76 86" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".55"/>
      <path d="M92 53 C102 48 114 51 119 58" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".55"/>
      <circle cx="75" cy="75" r="49" fill="none" stroke="#ffffff" stroke-width="3" opacity=".22"/>
    </svg>`;
  }

  function manholeCover() {
    return `<svg viewBox="0 0 170 100" xmlns="http://www.w3.org/2000/svg" class="art-svg" aria-hidden="true" focusable="false">
      <ellipse cx="85" cy="53" rx="76" ry="38" fill="#7d8bc2" ${ink(6)}/>
      <ellipse cx="85" cy="49" rx="64" ry="29" fill="#566294" ${ink(4)}/>
      <path d="M34 48 Q85 34 136 48 M38 59 Q85 72 132 59 M58 30 Q50 50 58 70 M85 24 Q85 48 85 72 M112 30 Q120 50 112 70" fill="none" stroke="#3b4675" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="63" y="42" width="44" height="13" rx="6.5" fill="#2f3968" ${ink(4)}/>
      <path d="M28 37 Q73 20 126 34" fill="none" stroke="#b9c5f2" stroke-width="4" stroke-linecap="round" opacity=".55"/>
      <path d="M11 26 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#fff4dc" opacity=".8"/>
      <path d="M151 78 l2.5 7 7 2.5 -7 2.5 -2.5 7 -2.5 -7 -7 -2.5 7 -2.5z" fill="#35f2ff" opacity=".8"/>
    </svg>`;
  }

  function skyline() {
    let seed = 20261216;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    let x = -30;
    let i = 0;
    let blocks = '';
    let windows = '';
    const tones = ['#0b0c28', '#0e0f2f', '#121137', '#0a0b24'];
    while (x < 1480) {
      const w = 58 + rand() * 78;
      const h = 82 + rand() * 165;
      const y = 330 - h;
      blocks += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${tones[i % tones.length]}"/>`;
      if (i % 4 === 0) {
        blocks += `<rect x="${(x + w * 0.38).toFixed(1)}" y="${(y - 28).toFixed(1)}" width="${(w * 0.24).toFixed(1)}" height="28" fill="#0b0c27"/><line x1="${(x + w * 0.5).toFixed(1)}" y1="${(y - 28).toFixed(1)}" x2="${(x + w * 0.5).toFixed(1)}" y2="${(y - 50).toFixed(1)}" stroke="#0b0c27" stroke-width="4"/><circle cx="${(x + w * 0.5).toFixed(1)}" cy="${(y - 53).toFixed(1)}" r="4" fill="#ff5a6e"/>`;
      }
      if (i % 5 === 2) {
        blocks += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(w * 0.5).toFixed(1)} -24 l${(w * 0.5).toFixed(1)} 24z" fill="#0c0d2a"/>`;
      }
      for (let wy = y + 18; wy < 316; wy += 27) {
        for (let wx = x + 12; wx < x + w - 13; wx += 21) {
          if (rand() > 0.5) {
            const warm = rand() > 0.75;
            windows += `<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="8" height="11" rx="1.5" fill="${warm ? '#ffe2a0' : '#ffb65e'}" opacity="${(0.22 + rand() * 0.55).toFixed(2)}"/>`;
          }
        }
      }
      x += w + 3 + rand() * 9;
      i++;
    }
    return `<svg viewBox="0 0 1440 330" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" class="art-svg" aria-hidden="true" focusable="false">${blocks}${windows}</svg>`;
  }

  /* ------------------------------------------------------------
     Timeline bubbles — the past
     ------------------------------------------------------------ */
  function baby() {
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="art-svg" aria-hidden="true" focusable="false">
      <rect width="200" height="200" fill="#ffd8cb"/>
      <circle cx="25" cy="24" r="44" fill="#ffc6b3"/>
      <circle cx="178" cy="180" r="54" fill="#ffc1ac"/>
      <g fill="#fff4dc" opacity=".75">
        <circle cx="34" cy="74" r="5"/><circle cx="168" cy="42" r="6"/><circle cx="158" cy="90" r="4"/><circle cx="52" cy="38" r="3.5"/>
      </g>
      <rect y="164" width="200" height="36" fill="#f1a798"/>
      <ellipse cx="100" cy="179" rx="76" ry="12" fill="#d88175" opacity=".55"/>

      <!-- toy block -->
      <g transform="rotate(-9 44 151)">
        <rect x="24" y="131" width="40" height="40" rx="6" fill="#ffc53d" ${ink(5)}/>
        <text x="44" y="161" text-anchor="middle" font-family="'Trebuchet MS', Arial, sans-serif" font-weight="900" font-size="25" fill="${INK}">L</text>
      </g>

      <!-- rattle -->
      <g transform="rotate(18 165 138)">
        <line x1="164" y1="142" x2="164" y2="176" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
        <line x1="164" y1="142" x2="164" y2="176" stroke="#35c7e8" stroke-width="5" stroke-linecap="round"/>
        <circle cx="164" cy="131" r="16" fill="#fff4dc" ${ink(5)}/>
        <circle cx="164" cy="131" r="7" fill="#ff8a5c" ${ink(3)}/>
      </g>

      <!-- baby arms -->
      <path d="M73 146 Q52 150 45 161" fill="none" ${ink(22)}/>
      <path d="M73 146 Q52 150 45 161" fill="none" stroke="${SKIN}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="44" cy="162" r="8" fill="${SKIN}" ${ink(4)}/>
      <path d="M130 146 Q151 150 158 161" fill="none" ${ink(22)}/>
      <path d="M130 146 Q151 150 158 161" fill="none" stroke="${SKIN}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="159" cy="162" r="8" fill="${SKIN}" ${ink(4)}/>

      <!-- feet -->
      <ellipse cx="77" cy="185" rx="19" ry="11" fill="${SKIN}" ${ink(5)}/>
      <ellipse cx="127" cy="185" rx="19" ry="11" fill="${SKIN}" ${ink(5)}/>

      <!-- onesie body -->
      <path d="M64 137 Q100 122 136 137 Q151 159 144 179 Q100 195 56 179 Q49 159 64 137 Z" fill="${BACKPACK}" ${ink(5)}/>
      <path d="M84 135 Q100 145 116 135" fill="none" stroke="#0f8f86" stroke-width="4" stroke-linecap="round"/>
      <circle cx="100" cy="154" r="4" fill="#fff4dc" ${ink(2)}/>
      <circle cx="100" cy="169" r="4" fill="#fff4dc" ${ink(2)}/>

      <!-- head -->
      <circle cx="58" cy="99" r="8" fill="${SKIN}" ${ink(4)}/>
      <circle cx="142" cy="99" r="8" fill="${SKIN}" ${ink(4)}/>
      <circle cx="100" cy="94" r="44" fill="${SKIN}" ${ink(6)}/>
      <path d="M100 50 C96 37 108 29 117 37 C123 43 117 51 109 46" fill="none" stroke="${HAIR}" stroke-width="9" stroke-linecap="round"/>
      <path d="M80 55 Q86 45 94 47 M118 51 Q124 46 130 53" fill="none" stroke="${HAIR}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="85" cy="96" r="5" fill="${INK}"/>
      <circle cx="86.8" cy="94.3" r="1.7" fill="#fff"/>
      <circle cx="115" cy="96" r="5" fill="${INK}"/>
      <circle cx="116.8" cy="94.3" r="1.7" fill="#fff"/>
      <circle cx="72" cy="108" r="7" fill="#ff6d7d" opacity=".4"/>
      <circle cx="128" cy="108" r="7" fill="#ff6d7d" opacity=".4"/>

      <!-- pacifier -->
      <circle cx="100" cy="118" r="20" fill="none" stroke="#ff5a5a" stroke-width="5"/>
      <ellipse cx="100" cy="116" rx="17" ry="13" fill="#ffc53d" ${ink(5)}/>
      <circle cx="100" cy="116" r="5.5" fill="#ff8a5c" ${ink(3)}/>
    </svg>`;
  }

  function five() {
    const bunting = ['#ff5a5a', '#20c7b6', '#fff4dc', '#8b5cf6', '#ff9a3c']
      .map((c, i) => `<path d="M${8 + i * 42} 0 l22 0 l-11 28z" fill="${c}" ${ink(3)}/>`)
      .join('');
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="art-svg" aria-hidden="true" focusable="false">
      <rect width="200" height="200" fill="#ffe17d"/>
      <circle cx="162" cy="26" r="48" fill="#ffd45e"/>
      <circle cx="20" cy="158" r="42" fill="#ffd45e" opacity=".7"/>
      ${bunting}
      <g fill="#ff5a5a"><circle cx="30" cy="62" r="4"/><circle cx="170" cy="72" r="5"/><circle cx="44" cy="112" r="3.5"/></g>
      <g fill="#20c7b6"><circle cx="150" cy="100" r="4"/><circle cx="178" cy="130" r="3"/><circle cx="22" cy="92" r="3"/></g>
      <g fill="#8b5cf6"><circle cx="142" cy="52" r="3.5"/><circle cx="64" cy="44" r="4"/><circle cx="190" cy="82" r="3.5"/></g>

      <!-- balloons -->
      <line x1="24" y1="58" x2="36" y2="112" stroke="${INK}" stroke-width="2.5"/>
      <ellipse cx="24" cy="44" rx="17" ry="21" fill="#ff5a5a" ${ink(4)}/>
      <path d="M21 37 Q24 31 29 35" fill="none" stroke="#ffb3b3" stroke-width="3" stroke-linecap="round"/>
      <line x1="176" y1="62" x2="164" y2="114" stroke="${INK}" stroke-width="2.5"/>
      <ellipse cx="177" cy="48" rx="17" ry="21" fill="#20c7b6" ${ink(4)}/>
      <path d="M174 41 Q177 35 182 39" fill="none" stroke="#a8fff4" stroke-width="3" stroke-linecap="round"/>

      <!-- Leo behind the table -->
      <path d="M67 108 Q100 92 133 108 L141 150 L59 150 Z" fill="${HOODIE}" ${ink(6)}/>
      <path d="M82 108 Q100 120 118 108" fill="none" stroke="${HOODIE_DARK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M72 112 Q48 126 54 146" fill="none" ${ink(23)}/>
      <path d="M72 112 Q48 126 54 146" fill="none" stroke="${HOODIE}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="55" cy="147" r="9" fill="${SKIN}" ${ink(4)}/>
      <path d="M128 112 Q152 126 146 146" fill="none" ${ink(23)}/>
      <path d="M128 112 Q152 126 146 146" fill="none" stroke="${HOODIE}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="145" cy="147" r="9" fill="${SKIN}" ${ink(4)}/>

      <circle cx="70" cy="73" r="7" fill="${SKIN}" ${ink(4)}/>
      <circle cx="100" cy="69" r="32" fill="${SKIN}" ${ink(6)}/>
      <path d="M68 67 C64 45 79 31 100 33 C121 31 136 45 132 67 C125 58 120 53 113 50 C103 59 87 54 79 47 C76 54 72 61 68 67 Z" fill="${HAIR}" ${ink(5)}/>
      <ellipse cx="88" cy="70" rx="5.5" ry="6.5" fill="#fff8ee" ${ink(3)}/>
      <circle cx="89.5" cy="69" r="2.8" fill="${INK}"/>
      <ellipse cx="112" cy="70" rx="5.5" ry="6.5" fill="#fff8ee" ${ink(3)}/>
      <circle cx="113.5" cy="69" r="2.8" fill="${INK}"/>
      <path d="M80 60 Q88 56 95 60 M105 60 Q112 56 120 60" fill="none" stroke="${HAIR}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="100" cy="90" rx="8" ry="6.5" fill="#6b2034" ${ink(3)}/>
      <ellipse cx="100" cy="92" rx="4.5" ry="2.8" fill="#ff7a8a"/>
      <circle cx="79" cy="83" r="6.5" fill="#ff6d7d" opacity=".42"/>
      <circle cx="121" cy="83" r="6.5" fill="#ff6d7d" opacity=".42"/>

      <!-- party hat -->
      <path d="M86 51 L100 12 L114 51 Z" fill="#ff5a5a" ${ink(5)}/>
      <path d="M91 38 L109 38 M94 28 L106 28" fill="none" stroke="#fff4dc" stroke-width="4" stroke-linecap="round"/>
      <circle cx="100" cy="10" r="5.5" fill="#20c7b6" ${ink(4)}/>

      <!-- table -->
      <rect x="0" y="152" width="200" height="48" fill="#fff4dc" ${ink(5)}/>
      <g stroke="#ff8a8a" stroke-width="5" opacity=".45">
        <line x1="24" y1="153" x2="24" y2="200"/><line x1="61" y1="153" x2="61" y2="200"/><line x1="100" y1="153" x2="100" y2="200"/><line x1="139" y1="153" x2="139" y2="200"/><line x1="176" y1="153" x2="176" y2="200"/>
      </g>

      <!-- cake -->
      <ellipse cx="100" cy="159" rx="67" ry="10" fill="#ffffff" ${ink(4)}/>
      <rect x="57" y="117" width="86" height="41" rx="10" fill="#ff7a8a" ${ink(5)}/>
      <path d="M58 124 Q67 136 76 124 Q85 136 94 124 Q103 136 112 124 Q121 136 130 124 Q138 134 143 124 L143 118 Q100 112 57 118 Z" fill="#fff4dc" ${ink(4)}/>
      <g fill="#fff4dc" opacity=".9">
        <circle cx="72" cy="146" r="3"/><circle cx="128" cy="146" r="3"/><circle cx="64" cy="139" r="2.2"/><circle cx="136" cy="139" r="2.2"/>
      </g>
      <text x="100" y="151" text-anchor="middle" font-family="Impact, 'Arial Black', sans-serif" font-size="31" fill="#fff4dc" stroke="${INK}" stroke-width="2" paint-order="stroke">5</text>
      <rect x="96" y="96" width="8" height="22" rx="3" fill="#35c7e8" ${ink(3)}/>
      <path d="M100 80 Q95 90 100 95 Q105 90 100 80 Z" fill="#ffcf3d" ${ink(3)}/>
    </svg>`;
  }

  function school() {
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="art-svg" aria-hidden="true" focusable="false">
      <rect width="200" height="200" fill="#bfe9ff"/>
      <circle cx="26" cy="28" r="31" fill="#fff1a8" opacity=".7"/>
      <circle cx="26" cy="28" r="19" fill="#ffd45e" ${ink(4)}/>
      <g fill="#ffffff" opacity=".95">
        <ellipse cx="82" cy="32" rx="22" ry="9"/><ellipse cx="100" cy="27" rx="16" ry="11"/><ellipse cx="116" cy="33" rx="15" ry="8"/>
        <ellipse cx="168" cy="30" rx="18" ry="7"/><ellipse cx="182" cy="26" rx="11" ry="8"/>
      </g>
      <path d="M0 166 Q100 152 200 166 L200 200 L0 200 Z" fill="#8edb8a" ${ink(5)}/>

      <!-- school building -->
      <rect x="69" y="65" width="116" height="103" fill="#f28d6e" ${ink(5)}/>
      <path d="M61 69 L127 29 L193 69 Z" fill="#6c3f7a" ${ink(5)}/>
      <rect x="66" y="66" width="122" height="7" fill="#a9584f" opacity=".55"/>
      <circle cx="127" cy="66" r="13" fill="#fff4dc" ${ink(4)}/>
      <path d="M127 58 L127 66 L133 69" fill="none" ${ink(3)}/>
      <g fill="#bfe9ff" ${ink(4)}>
        <rect x="82" y="82" width="23" height="31" rx="3"/>
        <rect x="149" y="80" width="23" height="31" rx="3"/>
      </g>
      <g stroke="${INK}" stroke-width="3">
        <line x1="93.5" y1="83" x2="93.5" y2="112"/><line x1="83" y1="97" x2="104" y2="97"/>
        <line x1="160.5" y1="81" x2="160.5" y2="110"/><line x1="150" y1="95" x2="171" y2="95"/>
      </g>
      <rect x="101" y="103" width="50" height="15" rx="4" fill="#fff4dc" ${ink(3)}/>
      <text x="126" y="114.5" text-anchor="middle" font-family="'Trebuchet MS', Arial, sans-serif" font-weight="900" font-size="9.5" letter-spacing="1" fill="${INK}">SCHOOL</text>
      <rect x="114" y="121" width="26" height="47" rx="11" fill="#6c3f7a" ${ink(5)}/>
      <circle cx="133" cy="146" r="2.5" fill="#ffd45e"/>
      <rect x="73" y="160" width="108" height="9" fill="#d97458" ${ink(4)}/>
      <path d="M30 172 L76 172 L69 184 L24 184 Z M122 172 L178 172 L185 184 L129 184 Z" fill="#fff4dc" ${ink(4)}/>
      <line x1="50" y1="172" x2="47" y2="184" stroke="${INK}" stroke-width="3"/>
      <line x1="146" y1="172" x2="150" y2="184" stroke="${INK}" stroke-width="3"/>

      <!-- Leo in front, waving -->
      <ellipse cx="51" cy="195" rx="31" ry="6" fill="#4ca85a" opacity=".45"/>
      <rect x="56" y="134" width="28" height="41" rx="9" fill="${BACKPACK}" ${ink(5)}/>
      <rect x="62" y="148" width="16" height="14" rx="4" fill="#139b91" ${ink(3)}/>
      <rect x="43" y="171" width="13" height="25" rx="6" fill="${PANTS}" ${ink(5)}/>
      <rect x="60" y="171" width="13" height="25" rx="6" fill="${PANTS}" ${ink(5)}/>
      <ellipse cx="48" cy="197" rx="12" ry="6" fill="${SHOE}" ${ink(4)}/>
      <ellipse cx="66" cy="197" rx="12" ry="6" fill="${SHOE}" ${ink(4)}/>
      <rect x="35" y="131" width="42" height="45" rx="13" fill="${HOODIE}" ${ink(5)}/>
      <path d="M39 143 Q23 135 18 117" fill="none" ${ink(18)}/>
      <path d="M39 143 Q23 135 18 117" fill="none" stroke="${HOODIE}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="17" cy="112" r="8" fill="${SKIN}" ${ink(4)}/>
      <path d="M64 145 Q72 153 73 162" fill="none" ${ink(18)}/>
      <path d="M64 145 Q72 153 73 162" fill="none" stroke="${HOODIE}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="74" cy="164" r="7.5" fill="${SKIN}" ${ink(4)}/>
      <path d="M43 133 Q49 161 54 133" fill="none" ${ink(9)}/>
      <path d="M43 133 Q49 161 54 133" fill="none" stroke="#2fe0cc" stroke-width="4" stroke-linecap="round"/>
      <circle cx="36" cy="105" r="7" fill="${SKIN}" ${ink(4)}/>
      <circle cx="56" cy="104" r="25" fill="${SKIN}" ${ink(5)}/>
      <path d="M32 101 C30 81 42 70 58 71 C73 70 84 81 81 102 C75 92 70 88 62 86 C53 94 40 90 36 85 C35 90 34 96 32 101 Z" fill="${HAIR}" ${ink(5)}/>
      <ellipse cx="48" cy="105" rx="4.5" ry="5.5" fill="#fff8ee" ${ink(3)}/>
      <circle cx="49" cy="104" r="2.3" fill="${INK}"/>
      <ellipse cx="67" cy="105" rx="4.5" ry="5.5" fill="#fff8ee" ${ink(3)}/>
      <circle cx="68" cy="104" r="2.3" fill="${INK}"/>
      <path d="M43 97 Q48 94 53 97 M62 97 Q67 94 72 97" fill="none" stroke="${HAIR}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M52 116 Q58 123 65 116" fill="none" ${ink(3.5)}/>
      <circle cx="42" cy="115" r="5" fill="#ff6d7d" opacity=".42"/>
      <circle cx="72" cy="115" r="5" fill="#ff6d7d" opacity=".42"/>
      <path d="M17 104 l-5 -7 M23 100 l2 -8 M11 110 l-8 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  }

  function manhole() {
    const bg = uid('mhbg');
    const glow = uid('mhglow');
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="art-svg" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="${bg}" cx="52%" cy="45%" r="75%">
          <stop offset="0" stop-color="#352087"/>
          <stop offset=".55" stop-color="#15103f"/>
          <stop offset="1" stop-color="#070617"/>
        </radialGradient>
        <radialGradient id="${glow}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#35f2ff" stop-opacity=".9"/>
          <stop offset=".55" stop-color="#8b5cf6" stop-opacity=".45"/>
          <stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="url(#${bg})"/>
      <g fill="#fff4dc">
        <circle cx="22" cy="28" r="2.5"/><circle cx="56" cy="18" r="1.8"/><circle cx="172" cy="34" r="2.2"/><circle cx="186" cy="88" r="1.5"/><circle cx="20" cy="98" r="1.5"/><circle cx="72" cy="40" r="1.2"/><circle cx="148" cy="60" r="1.3"/>
      </g>
      <g stroke="#35f2ff" stroke-width="3" stroke-linecap="round" opacity=".38">
        <line x1="15" y1="20" x2="48" y2="58"/><line x1="38" y1="10" x2="66" y2="42"/><line x1="162" y1="20" x2="142" y2="48"/><line x1="186" y1="48" x2="160" y2="76"/>
      </g>

      <!-- flying cover -->
      <g transform="rotate(-24 42 48)">
        <ellipse cx="42" cy="48" rx="34" ry="17" fill="#7d8bc2" ${ink(5)}/>
        <ellipse cx="42" cy="45" rx="26" ry="11" fill="#566294" ${ink(3)}/>
        <rect x="30" y="41" width="24" height="7" rx="3.5" fill="#2f3968" stroke="${INK}" stroke-width="3"/>
      </g>

      <!-- portal -->
      <ellipse cx="105" cy="169" rx="84" ry="30" fill="#8394d8" ${ink(5)}/>
      <ellipse cx="105" cy="167" rx="74" ry="24" fill="#090622" ${ink(4)}/>
      <g class="art-swirl" style="transform-origin:105px 167px">
        <ellipse cx="105" cy="167" rx="60" ry="17" fill="none" stroke="#35f2ff" stroke-width="7" stroke-dasharray="22 14" stroke-linecap="round"/>
        <ellipse cx="105" cy="167" rx="42" ry="11" fill="none" stroke="#b06bff" stroke-width="7" stroke-dasharray="16 11" stroke-linecap="round"/>
        <ellipse cx="105" cy="167" rx="24" ry="6" fill="none" stroke="#ff7bd5" stroke-width="6" stroke-dasharray="11 8" stroke-linecap="round"/>
        <ellipse cx="105" cy="167" rx="10" ry="3" fill="#ff7bd5"/>
      </g>
      <ellipse cx="105" cy="166" rx="66" ry="19" fill="url(#${glow})" opacity=".6"/>

      <!-- Leo falling in -->
      <g transform="translate(12 2) scale(.66) rotate(30 100 120)">${leoFloatMarkup()}</g>
      <ellipse cx="105" cy="168" rx="75" ry="24" fill="none" stroke="#a9b9ff" stroke-width="4" opacity=".85"/>
      <ellipse cx="105" cy="171" rx="54" ry="12" fill="url(#${glow})" opacity=".5"/>
      <g fill="#fff4dc">
        <path d="M30 86 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3z"/>
        <path d="M170 112 l2.5 7 7 2.5 -7 2.5 -2.5 7 -2.5 -7 -7 -2.5 7 -2.5z" fill="#35f2ff"/>
        <circle cx="153" cy="152" r="3" fill="#ff7bd5"/>
      </g>
    </svg>`;
  }

  /* ------------------------------------------------------------
     Timeline bubbles — the future
     ------------------------------------------------------------ */
  function football() {
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="art-svg" aria-hidden="true" focusable="false">
      <rect width="200" height="200" fill="#0d2147"/>
      <circle cx="100" cy="86" r="90" fill="#17356b" opacity=".55"/>
      <g opacity=".75">
        <rect x="0" y="0" width="200" height="58" fill="#0a1735"/>
        <g fill="#ffc53d"><circle cx="13" cy="22" r="2"/><circle cx="34" cy="30" r="2"/><circle cx="58" cy="18" r="2"/><circle cx="82" cy="30" r="2"/><circle cx="109" cy="20" r="2"/><circle cx="132" cy="31" r="2"/><circle cx="158" cy="19" r="2"/><circle cx="182" cy="29" r="2"/></g>
        <g fill="#35c7e8"><circle cx="24" cy="38" r="2"/><circle cx="70" cy="40" r="2"/><circle cx="120" cy="39" r="2"/><circle cx="168" cy="41" r="2"/></g>
        <g fill="#ff5a5a"><circle cx="46" cy="19" r="2"/><circle cx="96" cy="37" r="2"/><circle cx="144" cy="43" r="2"/></g>
      </g>
      <!-- floodlights -->
      <g>
        <line x1="38" y1="0" x2="38" y2="28" stroke="${INK}" stroke-width="5"/>
        <rect x="16" y="24" width="44" height="16" rx="5" fill="#fff4dc" ${ink(4)}/>
        <line x1="160" y1="0" x2="160" y2="28" stroke="${INK}" stroke-width="5"/>
        <rect x="138" y="24" width="44" height="16" rx="5" fill="#fff4dc" ${ink(4)}/>
        <g fill="#ffe89a"><circle cx="26" cy="32" r="3"/><circle cx="38" cy="32" r="3"/><circle cx="50" cy="32" r="3"/><circle cx="148" cy="32" r="3"/><circle cx="160" cy="32" r="3"/><circle cx="172" cy="32" r="3"/></g>
        <path d="M16 40 L8 100 L68 100 L60 40 Z M184 40 L192 100 L132 100 L140 40 Z" fill="#fff4dc" opacity=".1"/>
      </g>

      <!-- pitch -->
      <path d="M0 82 Q100 64 200 82 L200 200 L0 200 Z" fill="#2ea663"/>
      <path d="M0 104 Q100 86 200 104 L200 122 Q100 104 0 122 Z" fill="#37b673" opacity=".8"/>
      <path d="M0 146 Q100 128 200 146 L200 166 Q100 148 0 166 Z" fill="#37b673" opacity=".7"/>
      <path d="M58 200 Q100 116 200 100" fill="none" stroke="#fff4dc" stroke-width="4" opacity=".75"/>
      <ellipse cx="181" cy="100" rx="66" ry="15" fill="none" stroke="#fff4dc" stroke-width="3" opacity=".55"/>

      <!-- goal -->
      <g>
        <rect x="143" y="84" width="50" height="68" fill="none" stroke="${INK}" stroke-width="5"/>
        <rect x="146" y="87" width="44" height="62" fill="#d9f6ff" opacity=".14"/>
        <g stroke="#fff4dc" stroke-width="2" opacity=".65">
          <line x1="157" y1="87" x2="157" y2="149"/><line x1="168" y1="87" x2="168" y2="149"/><line x1="179" y1="87" x2="179" y2="149"/>
          <line x1="146" y1="100" x2="190" y2="100"/><line x1="146" y1="114" x2="190" y2="114"/><line x1="146" y1="128" x2="190" y2="128"/><line x1="146" y1="142" x2="190" y2="142"/>
        </g>
        <rect x="139" y="82" width="6" height="72" rx="3" fill="#fff4dc" ${ink(4)}/>
        <rect x="141" y="80" width="54" height="6" rx="3" fill="#fff4dc" ${ink(4)}/>
      </g>

      <!-- Leo, football kit -->
      <g class="art-runner-svg">
        <path d="M71 161 Q58 178 44 175" fill="none" ${ink(22)}/>
        <path d="M71 161 Q58 178 44 175" fill="none" stroke="${PANTS}" stroke-width="12" stroke-linecap="round"/>
        <ellipse cx="39" cy="176" rx="11" ry="6" fill="${SHOE}" ${ink(4)}/>
        <path d="M87 161 Q104 174 123 165" fill="none" ${ink(22)}/>
        <path d="M87 161 Q104 174 123 165" fill="none" stroke="${SKIN}" stroke-width="12" stroke-linecap="round"/>
        <g transform="rotate(24 132 161)">
          <ellipse cx="132" cy="161" rx="12" ry="7" fill="${SHOE}" ${ink(4)}/>
        </g>
        <path d="M70 127 Q100 117 104 127 L101 164 Q86 170 68 164 Z" fill="#ff5a5a" ${ink(5)}/>
        <path d="M70 164 Q86 169 101 164 L100 176 Q84 181 68 176 Z" fill="#fff4dc" ${ink(5)}/>
        <text x="86" y="151" text-anchor="middle" font-family="Impact, 'Arial Black', sans-serif" font-size="21" fill="#fff4dc">9</text>
        <!-- arms -->
        <path d="M72 132 Q50 130 36 115" fill="none" ${ink(18)}/>
        <path d="M72 132 Q50 130 36 115" fill="none" stroke="#ff5a5a" stroke-width="10" stroke-linecap="round"/>
        <circle cx="32" cy="110" r="7.5" fill="${SKIN}" ${ink(4)}/>
        <path d="M101 131 Q123 135 137 123" fill="none" ${ink(18)}/>
        <path d="M101 131 Q123 135 137 123" fill="none" stroke="#ff5a5a" stroke-width="10" stroke-linecap="round"/>
        <circle cx="141" cy="120" r="7.5" fill="${SKIN}" ${ink(4)}/>
        <!-- head -->
        <circle cx="84" cy="101" r="25" fill="${SKIN}" ${ink(5)}/>
        <path d="M59 97 C57 77 70 66 86 68 C102 67 112 78 108 98 C102 88 96 84 88 82 C80 90 67 86 63 82 C62 87 61 92 59 97 Z" fill="${HAIR}" ${ink(5)}/>
        <ellipse cx="77" cy="101" rx="4.5" ry="5.5" fill="#fff8ee" ${ink(3)}/>
        <circle cx="78" cy="100" r="2.3" fill="${INK}"/>
        <ellipse cx="95" cy="101" rx="4.5" ry="5.5" fill="#fff8ee" ${ink(3)}/>
        <circle cx="96" cy="100" r="2.3" fill="${INK}"/>
        <path d="M71 94 Q77 91 82 94 M90 94 Q95 91 101 94" fill="none" stroke="${HAIR}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M81 111 Q88 118 95 111" fill="none" ${ink(3.5)}/>
        <circle cx="69" cy="110" r="5" fill="#ff6d7d" opacity=".42"/>
        <!-- motion -->
        <path d="M28 131 L14 130 M30 144 L18 146 M44 108 L38 100" fill="none" stroke="#fff4dc" stroke-width="3.5" stroke-linecap="round" opacity=".75"/>
      </g>

      <!-- ball -->
      <g class="art-ball">
        <circle cx="151" cy="158" r="16" fill="#fff8ee" ${ink(5)}/>
        <path d="M151 146 l5 4 -2 6 -6 0 -2 -6z" fill="${INK}"/>
        <path d="M135 155 l5 1 2 5 -4 3 M165 153 l-4 2 -2 5 4 3 M147 173 l1 -5 5 -2 4 4" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <path d="M130 146 Q139 136 151 136" fill="none" stroke="#fff4dc" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      <path d="M126 166 Q134 174 144 177" fill="none" stroke="#fff4dc" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    </svg>`;
  }

  function plane() {
    const sky = uid('sky');
    const win = uid('win');
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="art-svg" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5cc5ff"/><stop offset="1" stop-color="#d9f6ff"/>
        </linearGradient>
        <clipPath id="${win}"><circle cx="101" cy="111" r="22"/></clipPath>
      </defs>
      <rect width="200" height="200" fill="url(#${sky})"/>
      <circle cx="170" cy="34" r="23" fill="#fff1a8" opacity=".7"/>
      <circle cx="170" cy="34" r="15" fill="#ffd45e" ${ink(4)}/>
      <!-- clouds -->
      <g class="art-cloud c1" fill="#ffffff" opacity=".95">
        <ellipse cx="36" cy="62" rx="26" ry="10"/><ellipse cx="52" cy="55" rx="18" ry="12"/><ellipse cx="68" cy="63" rx="17" ry="8"/>
      </g>
      <g class="art-cloud c2" fill="#ffffff" opacity=".9">
        <ellipse cx="148" cy="158" rx="34" ry="12"/><ellipse cx="168" cy="149" rx="21" ry="13"/><ellipse cx="124" cy="162" rx="20" ry="8"/>
      </g>
      <g class="art-cloud c3" fill="#ffffff" opacity=".8">
        <ellipse cx="38" cy="172" rx="35" ry="11"/><ellipse cx="58" cy="164" rx="22" ry="13"/><ellipse cx="16" cy="174" rx="20" ry="8"/>
      </g>

      <!-- plane -->
      <g class="art-plane">
        <!-- tail -->
        <path d="M24 100 L30 52 L58 94 Z" fill="#ff5a5a" ${ink(5)}/>
        <path d="M26 70 L44 62 L44 86 Z" fill="#fff4dc" opacity=".35"/>
        <!-- far wing -->
        <path d="M92 118 L106 86 L124 89 L116 121 Z" fill="#dfe9ff" ${ink(4)}/>
        <!-- body -->
        <path d="M11 123 C48 99 138 92 184 108 C194 112 192 123 181 127 C138 146 55 148 20 140 C8 137 4 129 11 123 Z" fill="#fff8ec" ${ink(5)}/>
        <!-- stripe -->
        <path d="M17 134 C62 147 140 143 184 127 L178 134 C139 151 59 153 20 141 Z" fill="#ff5a5a" ${ink(4)}/>
        <!-- cockpit -->
        <path d="M152 103 Q173 105 187 113 Q178 120 157 119 Z" fill="#35c7e8" ${ink(4)}/>
        <!-- tail little wing -->
        <path d="M58 117 L84 106 L106 109 L89 120 Z" fill="#ff9a3c" ${ink(4)}/>
        <!-- windows -->
        <g fill="#35c7e8" stroke="${INK}" stroke-width="3">
          <circle cx="52" cy="122" r="4.5"/><circle cx="69" cy="120" r="4.5"/><circle cx="131" cy="117" r="4.5"/><circle cx="145" cy="116" r="4.5"/>
        </g>
        <!-- hero window -->
        <circle cx="101" cy="111" r="25" fill="#fff8ec" ${ink(5)}/>
        <g clip-path="url(#${win})">
          <circle cx="101" cy="111" r="22" fill="#9ddcff"/>
          <path d="M80 128 Q101 112 122 128 L122 140 L80 140 Z" fill="${HOODIE}" ${ink(4)}/>
          <circle cx="101" cy="113" r="15" fill="${SKIN}" ${ink(4)}/>
          <path d="M86 111 C85 99 93 92 102 93 C112 92 118 100 116 112 C112 105 108 102 103 101 C98 107 91 104 88 101 Z" fill="${HAIR}"/>
          <circle cx="96" cy="113" r="2.6" fill="${INK}"/><circle cx="107" cy="113" r="2.6" fill="${INK}"/>
          <path d="M96 120 Q101 124 106 120" fill="none" ${ink(2.5)}/>
          <path d="M86 99 Q101 88 116 99" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
          <rect x="83" y="96" width="7" height="11" rx="3.5" fill="#ff5a5a" ${ink(3)}/>
          <rect x="112" y="96" width="7" height="11" rx="3.5" fill="#ff5a5a" ${ink(3)}/>
        </g>
        <circle cx="101" cy="111" r="25" fill="none" ${ink(5)}/>
        <path d="M91 102 Q95 97 102 96" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
        <!-- engine -->
        <path d="M83 141 Q84 153 99 153 L119 153 Q122 147 112 141 Z" fill="#c9d6f5" ${ink(4)}/>
        <ellipse cx="96" cy="151" rx="11" ry="4" fill="#35c7e8" ${ink(3)}/>
      </g>
      <!-- flight trails -->
      <g class="art-trail" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".75">
        <line x1="8" y1="154" x2="28" y2="154"/><line x1="2" y1="166" x2="18" y2="166"/>
      </g>
      <g fill="#fff4dc" opacity=".8">
        <path d="M176 82 l2.5 7 7 2.5 -7 2.5 -2.5 7 -2.5 -7 -7 -2.5 7 -2.5z"/>
      </g>
    </svg>`;
  }

  function farm() {
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="art-svg" aria-hidden="true" focusable="false">
      <rect width="200" height="200" fill="#a9e6ff"/>
      <circle cx="34" cy="34" r="30" fill="#fff1a8" opacity=".75"/>
      <g class="art-sun">
        <circle cx="34" cy="34" r="19" fill="#ffd45e" ${ink(4)}/>
        <g stroke="${INK}" stroke-width="4" stroke-linecap="round"><line x1="34" y1="5" x2="34" y2="11"/><line x1="11" y1="12" x2="16" y2="17"/><line x1="4" y1="35" x2="10" y2="35"/><line x1="57" y1="12" x2="52" y2="17"/></g>
      </g>
      <g class="art-cloud c1" fill="#ffffff" opacity=".95">
        <ellipse cx="112" cy="34" rx="25" ry="10"/><ellipse cx="130" cy="28" rx="18" ry="12"/><ellipse cx="146" cy="35" rx="17" ry="8"/>
      </g>
      <g class="art-cloud c2" fill="#ffffff" opacity=".85">
        <ellipse cx="24" cy="76" rx="23" ry="8"/><ellipse cx="39" cy="71" rx="15" ry="10"/>
      </g>

      <!-- rolling hills -->
      <path d="M0 124 Q60 98 118 121 Q164 140 200 114 L200 200 L0 200 Z" fill="#6dca72" ${ink(5)}/>
      <path d="M0 156 Q70 138 132 153 Q170 162 200 150 L200 200 L0 200 Z" fill="#49ad5f" ${ink(5)}/>
      <!-- field rows -->
      <g fill="none" stroke="#2e8c4f" stroke-width="4" stroke-linecap="round" opacity=".55">
        <path d="M14 186 Q56 174 101 180"/><path d="M96 190 Q140 178 190 184"/>
      </g>

      <!-- barn -->
      <g>
        <rect x="124" y="86" width="64" height="64" fill="#e6573f" ${ink(5)}/>
        <path d="M116 90 L156 58 L196 90 Z" fill="#6f3348" ${ink(5)}/>
        <path d="M156 66 L188 90" fill="none" stroke="#fff4dc" stroke-width="4" stroke-linecap="round" opacity=".7"/>
        <rect x="136" y="108" width="20" height="42" rx="5" fill="#a63a2e" ${ink(4)}/>
        <path d="M136 108 L156 150 M156 108 L136 150" fill="none" stroke="#fff4dc" stroke-width="3.5" opacity=".85"/>
        <rect x="162" y="104" width="18" height="18" rx="3" fill="#fff4dc" ${ink(4)}/>
        <path d="M171 104 L171 122 M162 113 L180 113" fill="none" ${ink(3)}/>
        <path d="M165 86 Q171 80 177 86" fill="none" ${ink(4)}/>
        <rect x="120" y="121" width="5" height="29" fill="#fff4dc" ${ink(3)}/>
        <rect x="184" y="121" width="5" height="29" fill="#fff4dc" ${ink(3)}/>
      </g>

      <!-- fence -->
      <g stroke="${INK}" stroke-width="4" stroke-linecap="round">
        <line x1="8" y1="138" x2="8" y2="160"/><line x1="24" y1="136" x2="24" y2="158"/><line x1="40" y1="134" x2="40" y2="156"/>
        <line x1="2" y1="144" x2="45" y2="140"/><line x1="2" y1="152" x2="45" y2="148"/>
      </g>

      <!-- Leo working -->
      <ellipse cx="82" cy="195" rx="42" ry="7" fill="#26743f" opacity=".45"/>
      <g class="art-runner-svg">
        <!-- legs / boots -->
        <rect x="65" y="166" width="15" height="25" rx="6" fill="#3f82dc" ${ink(5)}/>
        <rect x="84" y="166" width="15" height="25" rx="6" fill="#3f82dc" ${ink(5)}/>
        <ellipse cx="71" cy="193" rx="13" ry="6.5" fill="#8d5a3b" ${ink(4)}/>
        <ellipse cx="91" cy="193" rx="13" ry="6.5" fill="#8d5a3b" ${ink(4)}/>
        <!-- shirt + overalls -->
        <rect x="58" y="124" width="48" height="48" rx="13" fill="#fff4dc" ${ink(5)}/>
        <path d="M62 136 L102 136 L104 172 L60 172 Z" fill="#3f82dc" ${ink(5)}/>
        <path d="M65 136 L68 124 M99 136 L96 124" fill="none" ${ink(5)}/>
        <rect x="77" y="144" width="12" height="12" rx="3" fill="#2e65b6" ${ink(3)}/>
        <!-- arms -->
        <path d="M61 134 Q45 141 43 153" fill="none" ${ink(19)}/>
        <path d="M61 134 Q45 141 43 153" fill="none" stroke="#fff4dc" stroke-width="11" stroke-linecap="round"/>
        <circle cx="43" cy="156" r="7.5" fill="${SKIN}" ${ink(4)}/>
        <path d="M103 132 Q127 136 139 150" fill="none" ${ink(19)}/>
        <path d="M103 132 Q127 136 139 150" fill="none" stroke="#fff4dc" stroke-width="11" stroke-linecap="round"/>
        <circle cx="143" cy="153" r="7.5" fill="${SKIN}" ${ink(4)}/>
        <!-- bucket -->
        <g transform="rotate(8 156 170)">
          <path d="M140 153 Q156 143 172 153" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
          <path d="M143 156 L150 187 L165 187 L172 156 Z" fill="#b9c6e9" ${ink(4)}/>
          <ellipse cx="157.5" cy="156" rx="14.5" ry="4.5" fill="#e9f1ff" ${ink(3)}/>
          <circle cx="153" cy="161" r="2" fill="#ffc53d"/><circle cx="161" cy="162" r="2" fill="#ffc53d"/><circle cx="157" cy="165" r="2" fill="#ffc53d"/>
        </g>
        <!-- feed scatter -->
        <g fill="#ffc53d"><circle cx="127" cy="168" r="2.4"/><circle cx="133" cy="174" r="2"/><circle cx="120" cy="178" r="2"/><circle cx="128" cy="182" r="2"/></g>
        <!-- head -->
        <circle cx="82" cy="98" r="25" fill="${SKIN}" ${ink(5)}/>
        <path d="M58 97 C57 82 67 72 82 73 C97 72 107 83 106 98 C101 90 95 87 88 85 C81 92 68 88 64 83 C62 88 60 92 58 97 Z" fill="${HAIR}" ${ink(5)}/>
        <ellipse cx="74" cy="99" rx="4.5" ry="5.5" fill="#fff8ee" ${ink(3)}/>
        <circle cx="75" cy="98" r="2.3" fill="${INK}"/>
        <ellipse cx="92" cy="99" rx="4.5" ry="5.5" fill="#fff8ee" ${ink(3)}/>
        <circle cx="93" cy="98" r="2.3" fill="${INK}"/>
        <path d="M68 92 Q74 89 79 92 M87 92 Q92 89 98 92" fill="none" stroke="${HAIR}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M78 109 Q84 115 91 109" fill="none" ${ink(3.5)}/>
        <circle cx="67" cy="107" r="5" fill="#ff6d7d" opacity=".42"/>
        <circle cx="98" cy="107" r="5" fill="#ff6d7d" opacity=".42"/>
        <!-- straw hat -->
        <ellipse cx="82" cy="81" rx="35" ry="10" fill="#ffd166" ${ink(5)}/>
        <path d="M61 80 Q62 55 82 54 Q102 55 103 80 Z" fill="#ffd166" ${ink(5)}/>
        <path d="M62 75 Q82 82 102 75" fill="none" stroke="#ff5a5a" stroke-width="5" stroke-linecap="round"/>
      </g>

      <!-- chickens -->
      <g class="art-chicken ch1">
        <ellipse cx="116" cy="179" rx="14" ry="10" fill="#fff4dc" ${ink(4)}/>
        <circle cx="127" cy="171" r="7.5" fill="#fff4dc" ${ink(4)}/>
        <path d="M131 167 l6 3 -6 3z" fill="#ffc53d" ${ink(2.5)}/>
        <path d="M124 164 q2 -6 5 -1 q3 -6 5 0" fill="#ff5a5a" ${ink(2.5)}/>
        <circle cx="129" cy="170" r="1.6" fill="${INK}"/>
        <path d="M104 178 l-6 -5 M104 183 l-7 1" fill="none" ${ink(3)}/>
        <g fill="none" ${ink(3)}><line x1="118" y1="188" x2="118" y2="195"/><line x1="124" y1="188" x2="124" y2="195"/></g>
      </g>
      <g class="art-chicken ch2">
        <ellipse cx="160" cy="184" rx="12" ry="9" fill="#f6c28b" ${ink(4)}/>
        <circle cx="150" cy="176" r="7" fill="#f6c28b" ${ink(4)}/>
        <path d="M145 172 l-6 3 6 3z" fill="#ffc53d" ${ink(2.5)}/>
        <path d="M151 169 q2 -6 5 -1 q3 -6 5 0" fill="#ff5a5a" ${ink(2.5)}/>
        <circle cx="148" cy="175" r="1.5" fill="${INK}"/>
        <g fill="none" ${ink(3)}><line x1="157" y1="192" x2="157" y2="198"/><line x1="163" y1="192" x2="163" y2="198"/></g>
      </g>
    </svg>`;
  }

  /* ------------------------------------------------------------
     Writing-mission scenes (used only with a time label + picture)
     ------------------------------------------------------------ */
  function running() {
    const sky = uid('sky');
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="art-svg" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffb98a"/><stop offset=".55" stop-color="#ffe4b8"/><stop offset="1" stop-color="#b9e8ff"/>
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#${sky})"/>
      <g class="art-sun">
        <circle cx="158" cy="46" r="26" fill="#fff1a8" opacity=".75"/>
        <circle cx="158" cy="46" r="17" fill="#ffd45e" ${ink(4)}/>
        <g stroke="${INK}" stroke-width="4" stroke-linecap="round"><line x1="158" y1="17" x2="158" y2="23"/><line x1="185" y1="22" x2="180" y2="27"/><line x1="191" y1="46" x2="185" y2="46"/><line x1="131" y1="22" x2="136" y2="27"/></g>
      </g>
      <g fill="#ffffff" opacity=".9">
        <ellipse cx="48" cy="42" rx="25" ry="9"/><ellipse cx="64" cy="36" rx="16" ry="10"/><ellipse cx="80" cy="43" rx="15" ry="7"/>
      </g>
      <!-- hills & trees -->
      <path d="M0 126 Q56 96 124 118 Q164 132 200 112 L200 200 L0 200 Z" fill="#79d27b" ${ink(5)}/>
      <!-- tree left -->
      <g>
        <rect x="23" y="98" width="11" height="58" rx="5" fill="#8b5a3c" ${ink(4)}/>
        <circle cx="29" cy="78" r="27" fill="#3eab63" ${ink(5)}/>
        <circle cx="52" cy="90" r="18" fill="#49ba6c" ${ink(4)}/>
        <circle cx="11" cy="94" r="16" fill="#49ba6c" ${ink(4)}/>
        <circle cx="24" cy="68" r="8" fill="#7edb88" opacity=".7"/>
      </g>
      <!-- tree right -->
      <g>
        <rect x="170" y="94" width="10" height="58" rx="5" fill="#8b5a3c" ${ink(4)}/>
        <circle cx="175" cy="78" r="24" fill="#3eab63" ${ink(5)}/>
        <circle cx="193" cy="92" r="14" fill="#49ba6c" ${ink(4)}/>
      </g>
      <!-- path -->
      <path d="M0 200 Q50 164 100 162 Q150 160 200 180 L200 200 Z" fill="#f3dcb5" ${ink(5)}/>
      <path d="M0 177 Q48 148 102 148 Q152 148 200 166" fill="none" stroke="#d8b985" stroke-width="4" stroke-linecap="round" opacity=".6"/>

      <!-- bird -->
      <path d="M88 74 q8 -8 15 0 q8 -8 15 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M98 99 q8 -7 14 0 q7 -8 14 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".65"/>

      <!-- Leo running -->
      <g class="art-runner-svg">
        <ellipse cx="104" cy="181" rx="34" ry="7" fill="#3b8e4d" opacity=".4"/>
        <!-- lifted leg with a bent knee -->
        <path d="M95 148 Q85 151 82 158 Q86 163 94 164" fill="none" ${ink(22)}/>
        <path d="M95 148 Q85 151 82 158 Q86 163 94 164" fill="none" stroke="${PANTS}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="rotate(-20 94 165)"><ellipse cx="94" cy="165" rx="12" ry="7" fill="${SHOE}" ${ink(4)}/></g>
        <!-- front support leg -->
        <path d="M108 148 Q113 157 114 170" fill="none" ${ink(22)}/>
        <path d="M108 148 Q113 157 114 170" fill="none" stroke="${PANTS}" stroke-width="12" stroke-linecap="round"/>
        <g transform="rotate(-4 116 175)"><ellipse cx="116" cy="175" rx="13" ry="7" fill="${SHOE}" ${ink(4)}/></g>
        <!-- shorts -->
        <path d="M88 137 Q102 131 116 137 L118 153 Q103 160 87 152 Z" fill="${PANTS}" ${ink(5)}/>
        <!-- hoodie body -->
        <path d="M84 100 Q102 90 119 100 L121 139 Q103 148 83 139 Z" fill="#ffc53d" ${ink(5)}/>
        <path d="M96 101 Q102 108 108 101" fill="none" stroke="#e0a321" stroke-width="4" stroke-linecap="round"/>
        <path d="M105 121 L108 132 M111 120 L108 132" fill="none" stroke="#fff4dc" stroke-width="3.5" stroke-linecap="round"/>
        <!-- arms: one pumping up, one swinging down -->
        <path d="M87 107 Q73 111 67 98" fill="none" ${ink(19)}/>
        <path d="M87 107 Q73 111 67 98" fill="none" stroke="#ffc53d" stroke-width="11" stroke-linecap="round"/>
        <circle cx="65" cy="94" r="7.5" fill="${SKIN}" ${ink(4)}/>
        <path d="M118 107 Q132 112 137 125" fill="none" ${ink(19)}/>
        <path d="M118 107 Q132 112 137 125" fill="none" stroke="#ffc53d" stroke-width="11" stroke-linecap="round"/>
        <circle cx="139" cy="129" r="7.5" fill="${SKIN}" ${ink(4)}/>
        <!-- head -->
        <circle cx="104" cy="83" r="24" fill="${SKIN}" ${ink(5)}/>
        <path d="M81 80 C79 61 90 51 105 52 C120 51 130 62 127 82 C122 73 116 69 108 67 C101 75 89 70 85 66 C84 71 83 76 81 80 Z" fill="${HAIR}" ${ink(5)}/>
        <ellipse cx="98" cy="83" rx="4.5" ry="5.5" fill="#fff8ee" ${ink(3)}/>
        <circle cx="99" cy="82" r="2.3" fill="${INK}"/>
        <ellipse cx="115" cy="83" rx="4.5" ry="5.5" fill="#fff8ee" ${ink(3)}/>
        <circle cx="116" cy="82" r="2.3" fill="${INK}"/>
        <path d="M92 76 Q98 73 103 76 M109 76 Q115 73 121 76" fill="none" stroke="${HAIR}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M102 93 Q108 100 114 93" fill="none" ${ink(3.5)}/>
        <circle cx="91" cy="92" r="5" fill="#ff6d7d" opacity=".42"/>
        <!-- little dust puffs behind the runner -->
        <g fill="#fff4dc" opacity=".8">
          <circle cx="136" cy="172" r="4"/><circle cx="145" cy="177" r="3"/><circle cx="130" cy="178" r="2.5"/>
        </g>
        <!-- breeze -->
        <g stroke="#fff4dc" stroke-width="3.5" stroke-linecap="round" opacity=".85">
          <line x1="38" y1="88" x2="22" y2="88"/><line x1="42" y1="98" x2="30" y2="98"/><line x1="138" y1="64" x2="152" y2="64"/>
        </g>
      </g>
      <!-- grass tufts -->
      <g fill="none" stroke="#246b3a" stroke-width="3.5" stroke-linecap="round">
        <path d="M12 182 l3 -10 M19 183 l-1 -9 M34 190 l4 -9 M170 188 l3 -9 M177 188 l-2 -8"/>
      </g>
    </svg>`;
  }

  function skiing() {
    const sky = uid('sky');
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="art-svg" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8fd8ff"/><stop offset="1" stop-color="#e8f9ff"/>
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#${sky})"/>
      <circle cx="164" cy="34" r="28" fill="#fff1a8" opacity=".65"/>
      <circle cx="164" cy="34" r="16" fill="#ffd45e" ${ink(4)}/>
      <g fill="#ffffff" opacity=".9">
        <ellipse cx="40" cy="33" rx="24" ry="8"/><ellipse cx="54" cy="27" rx="15" ry="10"/>
      </g>
      <!-- mountains -->
      <path d="M0 128 L48 50 L92 112 L126 64 L200 142 L200 200 L0 200 Z" fill="#7e9fe0" ${ink(5)}/>
      <path d="M48 50 L31 78 L43 73 L50 82 L61 70 L69 78 Z" fill="#ffffff" ${ink(4)}/>
      <path d="M126 64 L106 96 L121 91 L128 101 L139 90 L149 98 Z" fill="#ffffff" ${ink(4)}/>
      <path d="M0 132 Q55 118 110 130 Q160 140 200 126 L200 200 L0 200 Z" fill="#f2fbff" ${ink(5)}/>
      <!-- snow slope -->
      <path d="M0 164 Q60 146 132 162 Q174 170 200 156 L200 200 L0 200 Z" fill="#d7f1ff" ${ink(5)}/>
      <path d="M20 186 Q76 172 126 182" fill="none" stroke="#b3def5" stroke-width="4" stroke-linecap="round"/>

      <!-- pine trees -->
      <g>
        <path d="M22 132 L38 100 L54 132 Z" fill="#2a8a62" ${ink(4)}/>
        <path d="M25 150 L38 122 L51 150 Z" fill="#34a072" ${ink(4)}/>
        <rect x="34" y="148" width="8" height="20" fill="#7a4a32" ${ink(4)}/>
        <path d="M6 144 L18 120 L30 144 Z" fill="#2a8a62" ${ink(4)}/>
      </g>
      <g>
        <path d="M164 138 L178 108 L192 138 Z" fill="#2a8a62" ${ink(4)}/>
        <path d="M166 156 L178 130 L190 156 Z" fill="#34a072" ${ink(4)}/>
        <rect x="174" y="154" width="8" height="18" fill="#7a4a32" ${ink(4)}/>
      </g>

      <!-- skier -->
      <g class="art-skier">
        <!-- skis -->
        <g transform="rotate(-16 104 168)">
          <rect x="44" y="166" width="92" height="9" rx="4.5" fill="#ff5a5a" ${ink(4)}/>
          <rect x="60" y="174" width="92" height="9" rx="4.5" fill="#35c7e8" ${ink(4)}/>
        </g>
        <!-- legs -->
        <path d="M99 136 Q92 151 84 162" fill="none" ${ink(23)}/>
        <path d="M99 136 Q92 151 84 162" fill="none" stroke="${PANTS}" stroke-width="13" stroke-linecap="round"/>
        <path d="M110 136 Q115 152 125 162" fill="none" ${ink(23)}/>
        <path d="M110 136 Q115 152 125 162" fill="none" stroke="${PANTS}" stroke-width="13" stroke-linecap="round"/>
        <g transform="rotate(-14 80 164)"><ellipse cx="80" cy="164" rx="13" ry="8" fill="#3a4a86" ${ink(4)}/></g>
        <g transform="rotate(-14 130 164)"><ellipse cx="130" cy="164" rx="13" ry="8" fill="#3a4a86" ${ink(4)}/></g>
        <!-- jacket -->
        <path d="M84 93 Q104 83 122 93 L127 135 Q105 145 81 135 Z" fill="#ff5a5a" ${ink(5)}/>
        <path d="M104 93 L104 137" fill="none" stroke="#fff4dc" stroke-width="5" stroke-linecap="round"/>
        <path d="M81 125 Q104 133 127 125" fill="none" stroke="#ffc53d" stroke-width="4" stroke-linecap="round"/>
        <!-- arms + poles -->
        <path d="M85 99 Q63 112 52 102" fill="none" ${ink(19)}/>
        <path d="M85 99 Q63 112 52 102" fill="none" stroke="#ff5a5a" stroke-width="11" stroke-linecap="round"/>
        <circle cx="47" cy="99" r="7.5" fill="#2f3968" ${ink(4)}/>
        <path d="M47 99 L33 168" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <line x1="27" y1="168" x2="39" y2="168" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M124 99 Q142 115 156 105" fill="none" ${ink(19)}/>
        <path d="M124 99 Q142 115 156 105" fill="none" stroke="#ff5a5a" stroke-width="11" stroke-linecap="round"/>
        <circle cx="160" cy="102" r="7.5" fill="#2f3968" ${ink(4)}/>
        <path d="M160 102 L177 168" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <line x1="171" y1="168" x2="183" y2="168" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <!-- head -->
        <circle cx="103" cy="78" r="24" fill="${SKIN}" ${ink(5)}/>
        <path d="M80 75 C78 58 89 48 104 49 C119 48 129 58 126 76 Z" fill="#ffd166" ${ink(5)}/>
        <circle cx="103" cy="44" r="6" fill="#ff5a5a" ${ink(4)}/>
        <!-- goggles -->
        <rect x="84" y="70" width="38" height="15" rx="7.5" fill="#35c7e8" ${ink(4)}/>
        <path d="M94 77 Q99 73 104 77 M108 77 Q113 73 118 77" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>
        <path d="M91 91 Q101 99 112 91" fill="none" ${ink(3.5)}/>
        <circle cx="86" cy="90" r="6" fill="#ff6d7d" opacity=".45"/>
        <circle cx="118" cy="90" r="5" fill="#ff6d7d" opacity=".45"/>
      </g>
      <!-- scarf -->
      <path d="M122 96 Q140 105 133 120 Q148 118 146 104" fill="none" stroke="#ffc53d" stroke-width="9" stroke-linecap="round"/>
      <path d="M122 96 Q140 105 133 120 Q148 118 146 104" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" opacity=".35"/>
      <!-- snow spray -->
      <g fill="#ffffff" class="art-snow">
        <circle cx="53" cy="172" r="6"/><circle cx="42" cy="180" r="4"/><circle cx="64" cy="184" r="4.5"/><circle cx="30" cy="172" r="3"/><circle cx="76" cy="176" r="3"/>
      </g>
    </svg>`;
  }

  function sleeping() {
    const bed = uid('bedsky');
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="art-svg" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${bed}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#19245a"/><stop offset="1" stop-color="#0d1334"/>
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#${bed})"/>
      <!-- window -->
      <rect x="14" y="20" width="58" height="64" rx="6" fill="#0b1030" ${ink(5)}/>
      <circle cx="49" cy="41" r="12" fill="#fff1a8"/>
      <circle cx="43" cy="37" r="11" fill="#0b1030"/>
      <g fill="#fff4dc"><circle cx="28" cy="32" r="1.7"/><circle cx="34" cy="58" r="1.5"/><circle cx="58" cy="62" r="1.8"/><circle cx="24" cy="72" r="1.3"/><circle cx="59" cy="30" r="1.4"/></g>
      <line x1="43" y1="20" x2="43" y2="84" stroke="${INK}" stroke-width="4"/>
      <line x1="14" y1="52" x2="72" y2="52" stroke="${INK}" stroke-width="4"/>
      <path d="M10 20 Q24 42 11 86" fill="none" stroke="#ff7a8a" stroke-width="7" stroke-linecap="round"/>
      <path d="M76 20 Q64 44 77 86" fill="none" stroke="#ff7a8a" stroke-width="7" stroke-linecap="round"/>
      <!-- wall details -->
      <g fill="#fff4dc" opacity=".35"><circle cx="104" cy="28" r="2"/><circle cx="150" cy="44" r="1.5"/><circle cx="180" cy="24" r="2"/><circle cx="122" cy="58" r="1.4"/><circle cx="190" cy="64" r="1.6"/></g>
      <g transform="rotate(-8 118 86)">
        <path d="M104 76 l5 10 11 1 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -1z" fill="#ffd45e" opacity=".6"/>
      </g>
      <!-- nightstand + alarm clock (left of the bed so the time is easy to see) -->
      <g transform="translate(-66 0)">
        <rect x="86" y="126" width="40" height="52" rx="6" fill="#6e4634" ${ink(5)}/>
        <rect x="92" y="146" width="28" height="15" rx="4" fill="#523225" ${ink(3)}/>
        <circle cx="106" cy="153" r="2.5" fill="#ffc53d"/>
        <rect x="92" y="115" width="29" height="19" rx="5" fill="#fff4dc" ${ink(4)}/>
        <text x="106.5" y="129" text-anchor="middle" font-family="'Trebuchet MS', Arial, sans-serif" font-weight="900" font-size="11" fill="${INK}">11:00</text>
        <path d="M96 112 l-3 -6 M117 112 l3 -6" fill="none" ${ink(3)}/>
      </g>
      <!-- bed -->
      <rect x="50" y="172" width="150" height="13" rx="5" fill="#7a4c38" ${ink(5)}/>
      <rect x="126" y="132" width="54" height="44" rx="8" fill="#9b654b" ${ink(5)}/>
      <rect x="136" y="140" width="34" height="20" rx="6" fill="#c88c69" ${ink(4)}/>
      <!-- pillow -->
      <rect x="118" y="141" width="46" height="25" rx="12" fill="#fff8ee" ${ink(5)}/>
      <!-- Leo's head on pillow -->
      <circle cx="116" cy="146" r="20" fill="${SKIN}" ${ink(5)}/>
      <path d="M96 144 C94 127 106 119 119 121 C131 120 139 131 136 147 C129 140 126 136 120 135 C113 142 101 137 98 134 Z" fill="${HAIR}" ${ink(5)}/>
      <path d="M104 149 Q109 144 114 149" fill="none" ${ink(3.5)}/>
      <path d="M118 150 Q122 146 126 150" fill="none" ${ink(3)}/>
      <path d="M109 157 Q115 162 121 157" fill="none" ${ink(3.5)}/>
      <circle cx="103" cy="156" r="5" fill="#ff6d7d" opacity=".45"/>
      <circle cx="126" cy="155" r="4.5" fill="#ff6d7d" opacity=".45"/>
      <!-- blanket -->
      <path d="M70 164 Q104 151 142 160 L190 162 Q196 176 190 190 L62 190 Q54 176 70 164 Z" fill="#20c7b6" ${ink(5)}/>
      <path d="M78 167 Q112 158 146 165" fill="none" stroke="#a8fff4" stroke-width="4" stroke-linecap="round" opacity=".7"/>
      <g fill="#fff4dc" opacity=".8">
        <circle cx="92" cy="176" r="4"/><circle cx="118" cy="171" r="3"/><circle cx="146" cy="178" r="4.5"/><circle cx="168" cy="172" r="3"/><circle cx="78" cy="185" r="3"/><circle cx="102" cy="187" r="2.5"/>
      </g>
      <!-- Zzz -->
      <g fill="#fff4dc" font-family="'Trebuchet MS', Arial, sans-serif" font-weight="900">
        <text x="139" y="118" font-size="17" class="art-z z1">Z</text>
        <text x="157" y="104" font-size="22" class="art-z z2">Z</text>
        <text x="176" y="88" font-size="27" class="art-z z3">Z</text>
      </g>
    </svg>`;
  }

  /* ------------------------------------------------------------
     Export
     ------------------------------------------------------------ */
  window.ART = {
    leoFloatMarkup,
    leoFloat,
    watch,
    earth,
    manholeCover,
    skyline,
    baby,
    five,
    school,
    manhole,
    football,
    plane,
    farm,
    running,
    skiing,
    sleeping
  };
})();
