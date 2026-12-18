/* Drawn illustrations for the text questions (400 × 300, palette from the brief).
   Each entry is a function so it can use the map outline from js/map-data.js. */
(() => {
  const svg = (inner, label) =>
    `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${inner}</svg>`;
  const sparkle = (x, y, s, c = "#F5C542", cls = "twinkle") =>
    `<path class="${cls}" style="transform-origin:${x}px ${y}px" d="M${x},${y - s}Q${x + s * .18},${y - s * .18} ${x + s},${y}Q${x + s * .18},${y + s * .18} ${x},${y + s}Q${x - s * .18},${y + s * .18} ${x - s},${y}Q${x - s * .18},${y - s * .18} ${x},${y - s}Z" fill="${c}"/>`;
  const EN = "font-family:Manrope,system-ui,sans-serif";
  const KO = "font-family:Pretendard,'Apple SD Gothic Neo','Malgun Gothic',sans-serif";

  window.ILLUS = {
    /* Kazakhstan on the world stage */
    size: () => svg(`
      <rect width="400" height="300" fill="#E5F7FA"/>
      <circle cx="200" cy="150" r="150" fill="#D3F1F7"/>
      <g fill="none" stroke="#BFE9F2" stroke-width="1.5"><ellipse cx="200" cy="150" rx="150" ry="60"/><ellipse cx="200" cy="150" rx="70" ry="150"/><path d="M50,150H350M200,0V300"/></g>
      <path d="${window.MAP.kz}" transform="translate(42 66) scale(.316)" fill="#00AFCA" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>
      <text x="196" y="164" text-anchor="middle" style="${EN};font-weight:800;font-size:20px;letter-spacing:-.5px" fill="#fff">QAZAQSTAN</text>
      <g class="bob"><circle cx="330" cy="222" r="30" fill="#F5C542"/><circle cx="330" cy="222" r="23" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 4"/>
      <text x="330" y="232" text-anchor="middle" style="${EN};font-weight:800;font-size:28px" fill="#173C4A">?</text></g>
      ${sparkle(70, 60, 10)}${sparkle(345, 80, 7, "#00AFCA")}${sparkle(90, 240, 6)}`, "세계 지도 위의 카자흐스탄"),

    /* Apple and the Tian Shan */
    apple: () => svg(`
      <rect width="400" height="300" fill="#E5F7FA"/>
      <path d="M0,210L60,120L100,165L160,80L220,170L270,110L330,180L370,130L400,160V300H0Z" fill="#BFE9F2"/>
      <path d="M160,80L178,107L166,104L156,114L146,102ZM270,110L284,131L272,128L262,136ZM60,120L72,138L60,134L52,140Z" fill="#fff"/>
      <path d="M0,240C80,220 140,236 200,228C270,220 330,236 400,226V300H0Z" fill="#A8E0C0"/>
      <ellipse cx="200" cy="258" rx="66" ry="10" fill="#173C4A" opacity=".12"/>
      <g class="bob">
        <path d="M200,118C170,96 126,110 126,158C126,210 164,252 200,242C236,252 274,210 274,158C274,110 230,96 200,118Z" fill="#E5533D"/>
        <path d="M200,118C170,96 126,110 126,158C126,182 134,204 146,220C138,198 138,168 150,144C162,122 184,116 200,118Z" fill="#C9412D" opacity=".5"/>
        <ellipse cx="162" cy="150" rx="11" ry="24" transform="rotate(-22 162 150)" fill="#fff" opacity=".4"/>
        <path d="M200,120C198,104 201,92 208,82" fill="none" stroke="#7A4B2A" stroke-width="6" stroke-linecap="round"/>
        <path d="M206,98C222,74 252,74 262,86C248,104 224,108 206,98Z" fill="#3BB273"/>
      </g>
      ${sparkle(300, 70, 9)}${sparkle(90, 80, 6, "#00AFCA")}`, "톈산산맥 앞의 빨간 사과"),

    /* Rocket launch from the steppe */
    rocket: () => svg(`
      <defs><linearGradient id="rk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00AFCA"/><stop offset=".7" stop-color="#8FDDEB"/><stop offset="1" stop-color="#FDF1C9"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#rk-sky)"/>
      <g fill="#fff">${[[40, 40], [90, 90], [330, 50], [360, 120], [70, 150], [300, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join("")}</g>
      <rect y="262" width="400" height="38" fill="#F2E2A8"/>
      <g stroke="#173C4A" stroke-opacity=".45" stroke-width="2" fill="none"><path d="M140,262V110M160,262V110M140,110H160"/><path d="M140,130L160,150L140,170L160,190L140,210L160,230L140,250"/><path d="M160,140H182M160,200H184"/></g>
      <g class="lift">
        <path d="M196,214Q210,262 224,214Z" fill="#F5C542"/><path d="M202,214Q210,246 218,214Z" fill="#FFF4CC"/>
        <path d="M198,150L184,214H198Z M222,150L236,214H222Z" fill="#fff" stroke="#173C4A" stroke-width="2" stroke-linejoin="round"/>
        <rect x="196" y="88" width="28" height="128" rx="6" fill="#fff" stroke="#173C4A" stroke-width="2"/>
        <path d="M196,92Q210,44 224,92Z" fill="#fff" stroke="#173C4A" stroke-width="2" stroke-linejoin="round"/>
        <rect x="196" y="120" width="28" height="10" fill="#00AFCA"/>
        <circle cx="210" cy="106" r="6" fill="#8FDDEB" stroke="#173C4A" stroke-width="2"/>
      </g>
      <g fill="#fff" stroke="#CDEEF4" stroke-width="2"><circle cx="176" cy="266" r="18"/><circle cx="200" cy="272" r="22"/><circle cx="226" cy="268" r="20"/><circle cx="250" cy="274" r="16"/><circle cx="156" cy="276" r="14"/></g>
      ${sparkle(320, 90, 9, "#F5C542")}`, "초원에서 하늘로 발사되는 로켓"),

    /* Korea and Kazakhstan, friends */
    friends: () => svg(`
      <rect width="400" height="300" fill="#E5F7FA"/>
      <g fill="#CDEEF4">${[[40, 50, 5], [360, 60, 7], [60, 250, 6], [340, 240, 5], [200, 30, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
      <g class="bob"><path d="M40,70H206A20,20 0 0 1 226,90V140A20,20 0 0 1 206,160H96L70,186L74,160H60A20,20 0 0 1 40,140V90A20,20 0 0 1 60,70Z" fill="#00AFCA"/>
      <text x="133" y="128" text-anchor="middle" style="${EN};font-weight:800;font-size:36px" fill="#fff">Сәлем!</text></g>
      <g class="bob2"><path d="M180,140H340A20,20 0 0 1 360,160V210A20,20 0 0 1 340,230H326L330,256L304,230H200A20,20 0 0 1 180,210V160A20,20 0 0 1 200,140Z" fill="#fff" stroke="#BFE9F2" stroke-width="2"/>
      <text x="270" y="197" text-anchor="middle" style="${KO};font-weight:800;font-size:32px" fill="#173C4A">안녕하세요!</text></g>
      <path class="beat" style="transform-origin:318px 92px" d="M318,112C296,96 290,84 296,76C302,68 314,70 318,80C322,70 334,68 340,76C346,84 340,96 318,112Z" fill="#F5C542"/>`, "카자흐어와 한국어 인사 말풍선"),

    /* Wild tulips on the steppe */
    tulip: () => {
      const t = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">
        <path d="M0,8Q-4,60 0,120" fill="none" stroke="#3BA466" stroke-width="5" stroke-linecap="round"/>
        <path d="M0,90C-24,66 -34,50 -36,34C-18,46 -6,62 0,90Z" fill="#4DB878"/>
        <path d="M-16,0C-19,-22 -12,-34 -7,-40L0,-28L7,-40C12,-34 19,-22 16,0C12,12 -12,12 -16,0Z" fill="${c}"/>
        <path d="M-7,-40L0,-28L7,-40C3,-28 3,-10 0,8C-3,-10 -3,-28 -7,-40Z" fill="#fff" opacity=".22"/></g>`;
      return svg(`
        <rect width="400" height="300" fill="#E5F7FA"/>
        <circle cx="320" cy="70" r="34" fill="#F5C542"/><circle cx="320" cy="70" r="48" fill="#F5C542" opacity=".2"/>
        <path d="M0,190L70,130L120,170L190,110L250,165L310,125L400,175V300H0Z" fill="#C8ECF3"/>
        <path d="M0,220C90,190 160,214 230,204C300,194 350,210 400,200V300H0Z" fill="#A8E0B4"/>
        <path d="M0,256C100,236 190,250 270,244C330,240 370,248 400,244V300H0Z" fill="#8BD3A0"/>
        <g class="sway">${t(140, 170, 1, "#E5533D")}${t(205, 150, 1.15, "#F5C542")}${t(270, 176, .95, "#F28B82")}</g>
        ${t(60, 238, .5, "#E5533D")}${t(340, 236, .55, "#F5C542")}`, "초원에 핀 야생 튤립");
    },

    /* Astronaut */
    astronaut: () => svg(`
      <defs><linearGradient id="as-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00AFCA"/><stop offset="1" stop-color="#0093AB"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#as-bg)"/>
      <g fill="#fff">${[[40, 40, 2], [80, 120, 1.5], [340, 40, 2.5], [370, 150, 1.5], [300, 250, 2], [60, 230, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
      <circle cx="350" cy="250" r="60" fill="#F5C542"/><ellipse cx="350" cy="250" rx="92" ry="16" fill="none" stroke="#FFE59A" stroke-width="5" transform="rotate(-18 350 250)"/>
      <g class="bob">
        <path d="M120,300C120,236 160,214 200,214C240,214 280,236 280,300Z" fill="#fff"/>
        <rect x="176" y="240" width="48" height="30" rx="6" fill="#E5F7FA" stroke="#BFE9F2" stroke-width="2"/>
        <circle cx="190" cy="255" r="5" fill="#00AFCA"/><circle cx="210" cy="255" r="5" fill="#F5C542"/>
        <circle cx="200" cy="140" r="78" fill="#fff"/>
        <rect x="146" y="102" width="108" height="78" rx="38" fill="#173C4A"/>
        <path d="M160,124C170,112 186,108 200,108" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
        <circle cx="232" cy="160" r="6" fill="#F5C542"/><circle cx="218" cy="150" r="2.5" fill="#fff"/>
        <path d="M200,62V44" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="200" cy="40" r="7" fill="#F5C542"/>
      </g>
      ${sparkle(90, 80, 9, "#fff")}`, "우주복을 입은 우주인"),

    /* Thank you in Kazakh */
    thanks: () => svg(`
      <rect width="400" height="300" fill="#E5F7FA"/>
      <g fill="none" stroke="#F5C542" stroke-width="3" stroke-linecap="round" opacity=".8">
        <path d="M30,40C30,22 52,22 52,38C52,48 40,48 40,40"/><path d="M370,260C370,278 348,278 348,262C348,252 360,252 360,260"/></g>
      <g class="bob"><path d="M60,60H340A24,24 0 0 1 364,84V164A24,24 0 0 1 340,188H150L112,222L118,188H60A24,24 0 0 1 36,164V84A24,24 0 0 1 60,60Z" fill="#00AFCA"/>
      <text x="200" y="146" text-anchor="middle" style="${EN};font-weight:800;font-size:58px;letter-spacing:-1px" fill="#fff">Рақмет!</text></g>
      <g class="bob2"><path d="M214,204H342A18,18 0 0 1 360,222V254A18,18 0 0 1 342,272H232A18,18 0 0 1 214,254Z" fill="#fff" stroke="#BFE9F2" stroke-width="2"/>
      <text x="287" y="247" text-anchor="middle" style="${KO};font-weight:700;font-size:24px" fill="#173C4A">= 고마워요!</text></g>
      ${sparkle(352, 46, 10)}${sparkle(60, 236, 8, "#00AFCA")}`, "카자흐어 '라흐메트' 말풍선")
  };
})();
