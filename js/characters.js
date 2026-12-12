/* 말랑마을 친구들 — 오리지널 캐릭터 SVG */
(function (root) {
  const INK = '#2B2420';
  const eye = (x, y, r = 6) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.33}" fill="#fff"/>`;
  const blush = (x1, x2, y, c = '#F7A6A0') =>
    `<ellipse cx="${x1}" cy="${y}" rx="10" ry="5.5" fill="${c}" opacity=".75"/><ellipse cx="${x2}" cy="${y}" rx="10" ry="5.5" fill="${c}" opacity=".75"/>`;
  const line = (d, w = 3, c = INK) =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  function spikes(cx, cy, ro, ri, n, fill) {
    let p = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (Math.PI * i) / n - Math.PI / 2;
      const r = i % 2 ? ri : ro;
      p.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a) * 0.92).toFixed(1));
    }
    return `<polygon points="${p.join(' ')}" fill="${fill}" stroke="${fill}" stroke-width="6" stroke-linejoin="round"/>`;
  }

  function wool(cx, cy, rx, ry, n, r) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n;
      s += `<circle cx="${(cx + rx * Math.cos(a)).toFixed(1)}" cy="${(cy + ry * Math.sin(a)).toFixed(1)}" r="${r}" fill="#fff" stroke="#E4DCCF" stroke-width="2.5"/>`;
    }
    return s + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff"/>`;
  }

  const ART = {
    hedgehog: () => `
      ${spikes(100, 112, 86, 64, 15, '#8A5A3B')}
      ${spikes(100, 112, 72, 58, 15, '#A8724C')}
      <circle cx="64" cy="70" r="11" fill="#E8C29C"/><circle cx="136" cy="70" r="11" fill="#E8C29C"/>
      <ellipse cx="100" cy="120" rx="56" ry="50" fill="#F6DFC3"/>
      ${line('M72 101 L88 95', 3.2, '#6B4A33')}${line('M128 101 L112 95', 3.2, '#6B4A33')}
      ${eye(82, 113)}${eye(118, 113)}
      <ellipse cx="100" cy="126" rx="5.5" ry="4.2" fill="#4A3428"/>
      ${line('M92 137 q4 -3.5 8 0 q4 3.5 8 0', 2.6)}
      ${blush(68, 132, 130)}
      <path d="M152 78 q-7 11 0 15 q7 -4 0 -15z" fill="#9ED8F5"/>
      <ellipse cx="80" cy="170" rx="13" ry="7" fill="#E8C29C"/><ellipse cx="120" cy="170" rx="13" ry="7" fill="#E8C29C"/>`,

    penguin: () => `
      <ellipse cx="44" cy="122" rx="12" ry="30" fill="#28324C" transform="rotate(22 44 122)"/>
      <ellipse cx="156" cy="122" rx="12" ry="30" fill="#28324C" transform="rotate(-22 156 122)"/>
      <ellipse cx="100" cy="112" rx="60" ry="70" fill="#34405E"/>
      <circle cx="84" cy="94" r="25" fill="#fff"/><circle cx="116" cy="94" r="25" fill="#fff"/>
      <ellipse cx="100" cy="128" rx="42" ry="46" fill="#fff"/>
      ${line('M74 78 L91 83', 3.4)}${line('M126 78 L109 83', 3.4)}
      ${eye(86, 94)}${eye(114, 94)}
      <path d="M90 104 L110 104 L100 116 Z" fill="#FFA94D" stroke="#FFA94D" stroke-width="3" stroke-linejoin="round"/>
      ${blush(70, 130, 110)}
      <path d="M50 130 Q100 150 150 130 L151 142 Q100 162 49 142 Z" fill="#E85D5D"/>
      <path d="M120 140 L132 176 L118 178 L110 146 Z" fill="#D94A4A"/>
      <ellipse cx="82" cy="182" rx="15" ry="6" fill="#FFA94D"/><ellipse cx="118" cy="182" rx="15" ry="6" fill="#FFA94D"/>`,

    hamster: () => `
      <circle cx="60" cy="60" r="17" fill="#E4A04C"/><circle cx="60" cy="60" r="8" fill="#F7C6B4"/>
      <circle cx="140" cy="60" r="17" fill="#E4A04C"/><circle cx="140" cy="60" r="8" fill="#F7C6B4"/>
      <ellipse cx="100" cy="114" rx="72" ry="64" fill="#F2B866"/>
      <ellipse cx="100" cy="134" rx="48" ry="42" fill="#FFF6EA"/>
      <circle cx="60" cy="128" r="26" fill="#FFF6EA"/><circle cx="140" cy="128" r="26" fill="#FFF6EA"/>
      ${blush(58, 142, 128, '#F8A29C')}
      ${eye(82, 104, 6.5)}${eye(118, 104, 6.5)}
      <path d="M96 116 h8 l-4 4 z" fill="#F28B8B" stroke="#F28B8B" stroke-width="3" stroke-linejoin="round"/>
      ${line('M91 124 q4.5 5 9 0 q4.5 5 9 0', 2.6)}
      <ellipse cx="100" cy="154" rx="9" ry="15" fill="#4A3B33"/>
      ${line('M100 141 v26', 2, '#EDE3D6')}
      <circle cx="87" cy="156" r="8.5" fill="#F7C6B4"/><circle cx="113" cy="156" r="8.5" fill="#F7C6B4"/>
      <ellipse cx="80" cy="176" rx="12" ry="6" fill="#E4A04C"/><ellipse cx="120" cy="176" rx="12" ry="6" fill="#E4A04C"/>`,

    raccoon: () => `
      <g transform="rotate(-28 160 150)">
        <ellipse cx="160" cy="150" rx="15" ry="38" fill="#9AA0A8"/>
        <rect x="145" y="128" width="30" height="8" fill="#4E535B"/><rect x="145" y="146" width="30" height="8" fill="#4E535B"/>
        <path d="M146 166 h28 a15 22 0 0 1 -28 0z" fill="#4E535B"/>
      </g>
      <path d="M50 76 L60 30 L90 58 Z" fill="#9AA0A8" stroke="#9AA0A8" stroke-width="8" stroke-linejoin="round"/>
      <path d="M150 76 L140 30 L110 58 Z" fill="#9AA0A8" stroke="#9AA0A8" stroke-width="8" stroke-linejoin="round"/>
      <path d="M60 64 L63 44 L76 56 Z" fill="#4E535B"/><path d="M140 64 L137 44 L124 56 Z" fill="#4E535B"/>
      <ellipse cx="100" cy="112" rx="64" ry="60" fill="#AEB4BC"/>
      <path d="M48 108 Q100 82 152 108 Q144 130 120 122 Q100 112 80 122 Q56 130 48 108 Z" fill="#4E535B"/>
      <circle cx="80" cy="108" r="8" fill="#fff"/><circle cx="120" cy="108" r="8" fill="#fff"/>
      ${eye(81, 108, 4.8)}${eye(121, 108, 4.8)}
      <ellipse cx="100" cy="138" rx="30" ry="20" fill="#F4F4F2"/>
      <ellipse cx="100" cy="128" rx="7" ry="5" fill="#2F3237"/>
      ${line('M92 140 q8 6 17 -3', 2.6)}
      ${blush(66, 134, 140)}
      <ellipse cx="82" cy="172" rx="13" ry="7" fill="#4E535B"/><ellipse cx="118" cy="172" rx="13" ry="7" fill="#4E535B"/>`,

    otter: () => `
      <circle cx="58" cy="70" r="10" fill="#8A5E40"/><circle cx="142" cy="70" r="10" fill="#8A5E40"/>
      <ellipse cx="100" cy="118" rx="62" ry="66" fill="#A27350"/>
      <ellipse cx="100" cy="158" rx="40" ry="24" fill="#E4C8A8"/>
      <ellipse cx="100" cy="114" rx="34" ry="23" fill="#EED7BD"/>
      ${line('M74 98 q8 6 16 0', 3.2)}${line('M110 98 q8 6 16 0', 3.2)}
      <ellipse cx="100" cy="108" rx="8" ry="5.5" fill="#3B2A20"/>
      ${line('M93 117 q7 6 14 0', 2.6)}
      ${line('M70 112 L56 108 M70 118 L56 120', 1.8, '#7A5238')}${line('M130 112 L144 108 M130 118 L144 120', 1.8, '#7A5238')}
      ${blush(70, 130, 126)}
      <path d="M80 160 Q100 132 120 160 Z" fill="#F7B6C2"/>
      ${line('M100 140 V160 M90 146 L94 160 M110 146 L106 160', 1.8, '#E58FA2')}
      <circle cx="80" cy="158" r="9" fill="#8A5E40"/><circle cx="120" cy="158" r="9" fill="#8A5E40"/>
      <text x="146" y="56" font-family="sans-serif" font-weight="700" font-size="18" fill="#B9A99A">z</text>
      <text x="160" y="40" font-family="sans-serif" font-weight="700" font-size="13" fill="#CFC2B5">z</text>`,

    mole: () => `
      ${line('M94 52 q4 -12 10 -2 q3 -10 8 0', 3.2, '#55485F')}
      <ellipse cx="100" cy="114" rx="62" ry="62" fill="#6E5F7A"/>
      <ellipse cx="100" cy="126" rx="42" ry="34" fill="#857596"/>
      <circle cx="80" cy="104" r="14" fill="#fff" fill-opacity=".35" stroke="#2E2736" stroke-width="3"/>
      <circle cx="120" cy="104" r="14" fill="#fff" fill-opacity=".35" stroke="#2E2736" stroke-width="3"/>
      ${line('M94 103 q6 -4 12 0', 3, '#2E2736')}
      ${eye(80, 105, 3.8)}${eye(120, 105, 3.8)}
      <ellipse cx="100" cy="126" rx="13" ry="9.5" fill="#F49AB5"/>
      <ellipse cx="96" cy="123" rx="4" ry="2.4" fill="#fff" opacity=".6"/>
      ${line('M93 142 q7 5 14 0', 2.6)}
      ${blush(64, 136, 128, '#F2A0BE')}
      <ellipse cx="52" cy="150" rx="19" ry="15" fill="#F7B5C8"/><ellipse cx="148" cy="150" rx="19" ry="15" fill="#F7B5C8"/>
      ${line('M40 158 v6 M48 160 v6 M56 160 v6 M144 160 v6 M152 160 v6 M160 158 v6', 2.4, '#D98AA5')}`,

    duck: () => `
      <ellipse cx="40" cy="100" rx="13" ry="28" fill="#FFC61A" transform="rotate(-38 40 100)"/>
      <ellipse cx="160" cy="100" rx="13" ry="28" fill="#FFC61A" transform="rotate(38 160 100)"/>
      <ellipse cx="100" cy="120" rx="60" ry="62" fill="#FFD84D"/>
      <path d="M94 60 q-8 -18 4 -22 q-2 10 6 14 q4 -14 14 -10 q-10 8 -8 20 Z" fill="#FFC61A"/>
      ${eye(80, 104, 7.5)}${eye(120, 104, 7.5)}
      <circle cx="77" cy="108" r="1.8" fill="#fff"/><circle cx="117" cy="108" r="1.8" fill="#fff"/>
      <path d="M82 124 Q100 152 118 124 Z" fill="#D9534A"/>
      <ellipse cx="100" cy="140" rx="8" ry="5" fill="#F48A8A"/>
      <ellipse cx="100" cy="122" rx="22" ry="8.5" fill="#FF9A3C"/>
      ${blush(64, 136, 124)}
      <path d="M160 52 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#FFB703"/>
      <path d="M34 54 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" fill="#FFB703"/>
      <ellipse cx="82" cy="182" rx="15" ry="6" fill="#FF9A3C"/><ellipse cx="118" cy="182" rx="15" ry="6" fill="#FF9A3C"/>`,

    sheep: () => `
      <ellipse cx="82" cy="178" rx="8" ry="7" fill="#8C7B6B"/><ellipse cx="118" cy="178" rx="8" ry="7" fill="#8C7B6B"/>
      ${wool(100, 116, 58, 56, 14, 22)}
      <ellipse cx="56" cy="112" rx="16" ry="8" fill="#E5C2A2" transform="rotate(25 56 112)"/>
      <ellipse cx="144" cy="112" rx="16" ry="8" fill="#E5C2A2" transform="rotate(-25 144 112)"/>
      <ellipse cx="100" cy="122" rx="36" ry="34" fill="#F4DDC6"/>
      <circle cx="86" cy="90" r="13" fill="#fff"/><circle cx="114" cy="90" r="13" fill="#fff"/><circle cx="100" cy="84" r="14" fill="#fff"/>
      ${line('M80 120 q6 -7 12 0', 3)}${line('M108 120 q6 -7 12 0', 3)}
      ${line('M94 134 q6 5 12 0', 2.6)}
      ${blush(78, 122, 132)}
      <path d="M152 62 c-4 -6 -12 -2 -8 4 l8 8 8 -8 c4 -6 -4 -10 -8 -4z" fill="#F78FA7"/>`,
  };

  const CHARS = {
    hedgehog: { name: '고슴이', animal: '고슴도치', color: '#FBE3D0', accent: '#C27A4E' },
    penguin:  { name: '펭군',   animal: '펭귄',     color: '#DCE5F7', accent: '#3E5A9E' },
    hamster:  { name: '햄찌',   animal: '햄스터',   color: '#FFEBC4', accent: '#D98E2B' },
    raccoon:  { name: '너구링', animal: '너구리',   color: '#E3E6EB', accent: '#5D6470' },
    otter:    { name: '수달이', animal: '수달',     color: '#EFE2D2', accent: '#9A6B45' },
    mole:     { name: '두더',   animal: '두더지',   color: '#EBDFF2', accent: '#7D5D9A' },
    duck:     { name: '꽥꽥이', animal: '오리',     color: '#FFF3B5', accent: '#D99A00' },
    sheep:    { name: '몽실이', animal: '양',       color: '#E2F2E4', accent: '#4F9A62' },
  };
  const ORDER = ['hedgehog', 'penguin', 'hamster', 'raccoon', 'otter', 'mole', 'duck', 'sheep'];

  function svg(id, opts = {}) {
    const bg = opts.bg ? `<circle cx="100" cy="108" r="96" fill="${CHARS[id].color}"/>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${CHARS[id].name}" class="${opts.cls || ''}">${bg}${ART[id]()}</svg>`;
  }

  const api = { CHARS, ORDER, svg };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Mallang = Object.assign(root.Mallang || {}, api);
})(this);
