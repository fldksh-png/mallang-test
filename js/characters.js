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
    koala: () => `
      <circle cx="50" cy="76" r="29" fill="#A5ADB8"/><circle cx="50" cy="78" r="17" fill="#EDEFF2"/>
      <circle cx="150" cy="76" r="29" fill="#A5ADB8"/><circle cx="150" cy="78" r="17" fill="#EDEFF2"/>
      <circle cx="164" cy="56" r="7" fill="#F7A8C0"/><circle cx="172" cy="64" r="7" fill="#F7A8C0"/><circle cx="164" cy="70" r="7" fill="#F7A8C0"/><circle cx="157" cy="63" r="7" fill="#F7A8C0"/><circle cx="164" cy="63" r="4.5" fill="#FFE07A"/>
      <ellipse cx="100" cy="118" rx="58" ry="60" fill="#B6BDC7"/>
      <ellipse cx="100" cy="162" rx="32" ry="18" fill="#E3E6EA"/>
      ${line('M72 106 q8 6 16 0', 3.2)}${line('M112 106 q8 6 16 0', 3.2)}
      <ellipse cx="100" cy="122" rx="12" ry="15" fill="#3D3F47"/>
      <ellipse cx="96" cy="115" rx="3.5" ry="2.5" fill="#fff" opacity=".5"/>
      ${line('M93 142 q7 5 14 0', 2.6)}
      ${blush(68, 132, 130)}
      <path d="M126 168 q20 -20 34 -10 q-14 18 -34 10z" fill="#7FC48E"/>${line('M126 168 l26 -12', 1.8, '#5EA36E')}
      <circle cx="124" cy="164" r="9" fill="#A5ADB8"/>
      <ellipse cx="82" cy="176" rx="12" ry="6" fill="#A5ADB8"/><ellipse cx="118" cy="176" rx="12" ry="6" fill="#A5ADB8"/>`,

    turtle: () => `
      <ellipse cx="46" cy="164" rx="14" ry="9" fill="#B8DFA0"/><ellipse cx="154" cy="164" rx="14" ry="9" fill="#B8DFA0"/>
      <ellipse cx="100" cy="134" rx="70" ry="54" fill="#5E9E5A" stroke="#8CC084" stroke-width="7"/>
      <path d="M100 108 l20 12 v22 l-20 12 l-20 -12 v-22z" fill="#4C8549"/>
      ${line('M80 120 L50 110 M120 120 L150 110 M80 142 L52 156 M120 142 L148 156 M100 154 V182', 3, '#4C8549')}
      <circle cx="100" cy="82" r="42" fill="#B8DFA0"/>
      ${line('M76 70 H90', 3.2)}${line('M110 70 H124', 3.2)}
      ${eye(83, 82)}${eye(117, 82)}
      ${line('M94 99 H106', 2.6)}
      ${blush(70, 130, 94)}`,

    deer: () => `
      ${line('M78 62 L68 30 M71 42 L56 36 M74 52 L60 52', 6, '#8A5A3B')}
      ${line('M122 62 L132 30 M129 42 L144 36 M126 52 L140 52', 6, '#8A5A3B')}
      <ellipse cx="50" cy="88" rx="20" ry="10" fill="#D9A06B" transform="rotate(-22 50 88)"/><ellipse cx="50" cy="88" rx="12" ry="5" fill="#F2C9A8" transform="rotate(-22 50 88)"/>
      <ellipse cx="150" cy="88" rx="20" ry="10" fill="#D9A06B" transform="rotate(22 150 88)"/><ellipse cx="150" cy="88" rx="12" ry="5" fill="#F2C9A8" transform="rotate(22 150 88)"/>
      <ellipse cx="100" cy="118" rx="56" ry="62" fill="#DDA770"/>
      <circle cx="80" cy="80" r="4" fill="#FFF3E2"/><circle cx="120" cy="80" r="4" fill="#FFF3E2"/><circle cx="100" cy="70" r="4.5" fill="#FFF3E2"/><circle cx="90" cy="64" r="3" fill="#FFF3E2"/><circle cx="110" cy="64" r="3" fill="#FFF3E2"/>
      ${eye(82, 108, 6.5)}${eye(118, 108, 6.5)}
      ${line('M73 103 l-4 -3 M127 103 l4 -3', 2.2)}
      <ellipse cx="100" cy="140" rx="26" ry="19" fill="#FBEAD6"/>
      <ellipse cx="100" cy="131" rx="7" ry="5" fill="#4A3428"/>
      ${line('M93 145 q7 5 14 0', 2.4)}
      ${blush(70, 130, 124)}
      <path d="M150 140 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill="#FFD166"/>`,

    owl: () => `
      <path d="M52 76 L50 46 L76 64 Z" fill="#6A5142"/><path d="M148 76 L150 46 L124 64 Z" fill="#6A5142"/>
      <ellipse cx="40" cy="128" rx="12" ry="30" fill="#6A5142" transform="rotate(12 40 128)"/>
      <ellipse cx="160" cy="128" rx="12" ry="30" fill="#6A5142" transform="rotate(-12 160 128)"/>
      <ellipse cx="100" cy="118" rx="60" ry="64" fill="#7E6250"/>
      <circle cx="80" cy="102" r="24" fill="#F0E1CF"/><circle cx="120" cy="102" r="24" fill="#F0E1CF"/>
      ${eye(80, 103, 9)}${eye(120, 103, 9)}
      ${line('M66 90 L94 94', 3.4)}${line('M134 90 L106 94', 3.4)}
      <path d="M93 116 h14 l-7 10z" fill="#F2B23E" stroke="#F2B23E" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="100" cy="156" rx="34" ry="22" fill="#CDB49C"/>
      ${line('M86 148 l4 4 4 -4 M104 148 l4 4 4 -4 M95 160 l4 4 4 -4', 2, '#A68B72')}
      <path d="M58 54 L100 38 L142 54 L100 70 Z" fill="#2F2A3A"/><rect x="80" y="56" width="40" height="12" rx="3" fill="#2F2A3A"/>
      ${line('M142 54 V76', 2.4, '#FFD166')}<circle cx="142" cy="78" r="4" fill="#FFD166"/>
      <ellipse cx="84" cy="180" rx="11" ry="5" fill="#F2B23E"/><ellipse cx="116" cy="180" rx="11" ry="5" fill="#F2B23E"/>`,

    beaver: () => `
      <ellipse cx="158" cy="160" rx="17" ry="30" fill="#6B4A2E" transform="rotate(-35 158 160)"/>
      ${line('M150 146 l18 20 M144 156 l18 20 M162 142 l-14 26', 1.6, '#55391F')}
      <circle cx="60" cy="68" r="11" fill="#8E5E39"/><circle cx="140" cy="68" r="11" fill="#8E5E39"/>
      <ellipse cx="100" cy="118" rx="60" ry="62" fill="#A87449"/>
      <ellipse cx="100" cy="132" rx="30" ry="20" fill="#EBCDAA"/>
      ${line('M76 98 H90', 3)}${line('M110 98 H124', 3)}
      ${eye(83, 108)}${eye(117, 108)}
      <ellipse cx="100" cy="123" rx="8" ry="5.5" fill="#3B2A20"/>
      <rect x="94" y="134" width="6" height="10" rx="1.5" fill="#fff" stroke="#D8C2A8" stroke-width="1.2"/><rect x="100" y="134" width="6" height="10" rx="1.5" fill="#fff" stroke="#D8C2A8" stroke-width="1.2"/>
      ${blush(68, 132, 124)}
      <g transform="rotate(-30 52 150)"><rect x="47" y="132" width="10" height="36" rx="4" fill="#9AA3AE"/><path d="M40 126 a12 12 0 1 1 24 0 h-7 v-6 h-10 v6z" fill="#9AA3AE"/></g>
      <circle cx="56" cy="152" r="9" fill="#8E5E39"/>
      <ellipse cx="82" cy="178" rx="12" ry="6" fill="#8E5E39"/><ellipse cx="118" cy="178" rx="12" ry="6" fill="#8E5E39"/>`,

    whale: () => `
      ${line('M100 64 q-4 -14 -14 -20 M100 64 q4 -14 14 -20 M100 64 V40', 4, '#9FD3F5')}
      <path d="M100 30 c-4 -6 -12 -2 -8 4 l8 8 8 -8 c4 -6 -4 -10 -8 -4z" fill="#F78FA7"/>
      <ellipse cx="38" cy="140" rx="12" ry="22" fill="#74AEDF" transform="rotate(-40 38 140)"/>
      <ellipse cx="162" cy="140" rx="12" ry="22" fill="#74AEDF" transform="rotate(40 162 140)"/>
      <ellipse cx="100" cy="124" rx="66" ry="58" fill="#8CC2EE"/>
      <ellipse cx="100" cy="152" rx="44" ry="28" fill="#E3F1FC"/>
      ${line('M82 140 v22 M100 138 v26 M118 140 v22', 1.6, '#C5DFF3')}
      ${eye(80, 112, 6.5)}${eye(120, 112, 6.5)}
      <circle cx="82" cy="109" r="1.6" fill="#fff"/><circle cx="122" cy="109" r="1.6" fill="#fff"/>
      ${line('M93 128 q7 6 14 0', 2.6)}
      ${blush(66, 134, 126)}
      <path d="M156 70 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#FFD166"/>
      <path d="M40 76 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#FFD166"/>`,

    dog: () => `
      <ellipse cx="100" cy="118" rx="58" ry="60" fill="#EDBE78"/>
      <ellipse cx="50" cy="104" rx="16" ry="32" fill="#C98C45" transform="rotate(18 50 104)"/>
      <ellipse cx="150" cy="104" rx="16" ry="32" fill="#C98C45" transform="rotate(-18 150 104)"/>
      ${eye(82, 106, 6.5)}${eye(118, 106, 6.5)}
      <ellipse cx="100" cy="134" rx="27" ry="19" fill="#FFF1DC"/>
      <ellipse cx="100" cy="124" rx="8.5" ry="6" fill="#3A2A22"/>
      ${line('M90 134 q5 6 10 0 q5 6 10 0', 2.4)}
      <path d="M96 138 h8 v7 a4 4 0 0 1 -8 0z" fill="#F48A8A"/>
      ${blush(68, 132, 124)}
      <path d="M62 166 Q100 182 138 166 L100 190 Z" fill="#6CC3A0"/>
      <ellipse cx="80" cy="178" rx="12" ry="6" fill="#C98C45"/><ellipse cx="120" cy="178" rx="12" ry="6" fill="#C98C45"/>`,

    fox: () => `
      <g transform="rotate(32 44 150)"><ellipse cx="44" cy="150" rx="18" ry="36" fill="#F08A3C"/><ellipse cx="44" cy="178" rx="12" ry="12" fill="#FFF4E8"/></g>
      <path d="M48 78 L56 30 L90 60 Z" fill="#F3913F" stroke="#F3913F" stroke-width="8" stroke-linejoin="round"/>
      <path d="M152 78 L144 30 L110 60 Z" fill="#F3913F" stroke="#F3913F" stroke-width="8" stroke-linejoin="round"/>
      <path d="M53 44 L56 30 L66 40 Z" fill="#4A3428" stroke="#4A3428" stroke-width="4" stroke-linejoin="round"/>
      <path d="M147 44 L144 30 L134 40 Z" fill="#4A3428" stroke="#4A3428" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="100" cy="114" rx="60" ry="60" fill="#F3913F"/>
      <path d="M42 118 Q100 104 158 118 Q152 166 100 172 Q48 166 42 118 Z" fill="#FFF4E8"/>
      ${line('M72 92 L90 96', 3.4)}${line('M110 92 L128 88', 3.4)}
      ${eye(82, 106)}${eye(118, 106)}
      <ellipse cx="100" cy="128" rx="6.5" ry="4.5" fill="#3A2A22"/>
      ${line('M90 138 q8 6 18 -3', 2.6)}
      ${blush(64, 136, 128)}
      <ellipse cx="82" cy="176" rx="12" ry="6" fill="#4A3428"/><ellipse cx="118" cy="176" rx="12" ry="6" fill="#4A3428"/>`,

    monkey: () => `
      <circle cx="42" cy="106" r="19" fill="#9B6A4A"/><circle cx="42" cy="106" r="10" fill="#F4C9A8"/>
      <circle cx="158" cy="106" r="19" fill="#9B6A4A"/><circle cx="158" cy="106" r="10" fill="#F4C9A8"/>
      <ellipse cx="100" cy="170" rx="34" ry="16" fill="#8A5C3E"/>
      <ellipse cx="100" cy="110" rx="58" ry="58" fill="#9B6A4A"/>
      <circle cx="84" cy="104" r="23" fill="#F4C9A8"/><circle cx="116" cy="104" r="23" fill="#F4C9A8"/>
      <ellipse cx="100" cy="130" rx="36" ry="24" fill="#F4C9A8"/>
      <path d="M46 78 Q100 58 154 78 L152 90 Q100 70 48 90 Z" fill="#E85D5D"/>
      <path d="M150 82 l18 -6 -4 14z" fill="#E85D5D"/>
      ${eye(85, 104)}${eye(115, 104)}
      ${line('M94 118 h1 M105 118 h1', 3)}
      <path d="M84 130 Q100 152 116 130 Z" fill="#D9534A"/><path d="M86 130 h28 v4 h-28z" fill="#fff"/>
      ${blush(66, 134, 126)}`,
  };

  /* 16유형: MBTI, 이름, 별명, 궁합(best)/상극(worst) */
  const CHARS = {
    turtle:   { mbti: 'ISTJ', name: '거부기',   animal: '거북이',   color: '#DDF0D3', accent: '#3F8A4A' },
    hedgehog: { mbti: 'ISFJ', name: '고슴이',   animal: '고슴도치', color: '#FBE3D0', accent: '#C27A4E' },
    deer:     { mbti: 'INFJ', name: '사슴비',   animal: '사슴',     color: '#F6E6D3', accent: '#A86A3A' },
    owl:      { mbti: 'INTJ', name: '부엉박사', animal: '부엉이',   color: '#E7E0EE', accent: '#5B4A7A' },
    beaver:   { mbti: 'ISTP', name: '비버리',   animal: '비버',     color: '#EFE1D2', accent: '#8A5A33' },
    koala:    { mbti: 'ISFP', name: '코알이',   animal: '코알라',   color: '#E5EAF0', accent: '#5F6B7A' },
    whale:    { mbti: 'INFP', name: '고래뭉',   animal: '아기 고래', color: '#DCEEFB', accent: '#3C83C4' },
    mole:     { mbti: 'INTP', name: '두더',     animal: '두더지',   color: '#EBDFF2', accent: '#7D5D9A' },
    monkey:   { mbti: 'ESTP', name: '몽키',     animal: '원숭이',   color: '#FBE0D6', accent: '#C2493E' },
    hamster:  { mbti: 'ESFP', name: '햄찌',     animal: '햄스터',   color: '#FFEBC4', accent: '#D98E2B' },
    duck:     { mbti: 'ENFP', name: '꽥꽥이',   animal: '오리',     color: '#FFF3B5', accent: '#C98E00' },
    raccoon:  { mbti: 'ENTP', name: '너구링',   animal: '너구리',   color: '#E3E6EB', accent: '#5D6470' },
    penguin:  { mbti: 'ESTJ', name: '펭군',     animal: '펭귄',     color: '#DCE5F7', accent: '#3E5A9E' },
    sheep:    { mbti: 'ESFJ', name: '몽실이',   animal: '양',       color: '#E2F2E4', accent: '#4F9A62' },
    dog:      { mbti: 'ENFJ', name: '댕댕이',   animal: '강아지',   color: '#FFEACC', accent: '#C27A1E' },
    fox:      { mbti: 'ENTJ', name: '여울이',   animal: '여우',     color: '#FFE2CC', accent: '#D0601C' },
  };
  const ORDER = Object.keys(CHARS);
  const BY_MBTI = {};
  ORDER.forEach((id) => (BY_MBTI[CHARS[id].mbti] = id));
  // 많이 알려진 MBTI 궁합표 기준
  const MATCH = {
    ISTJ: ['ESFP', 'ENFP'], ISFJ: ['ESFP', 'ENTP'], INFJ: ['ENFP', 'ESTP'], INTJ: ['ENFP', 'ESFP'],
    ISTP: ['ESFJ', 'ENFJ'], ISFP: ['ENFJ', 'ENTJ'], INFP: ['ENFJ', 'ESTJ'], INTP: ['ENTJ', 'ESFJ'],
    ESTP: ['ISFJ', 'INFJ'], ESFP: ['ISFJ', 'INTJ'], ENFP: ['INFJ', 'ISTJ'], ENTP: ['INFJ', 'ISFJ'],
    ESTJ: ['ISTP', 'INFP'], ESFJ: ['ISFP', 'INTP'], ENFJ: ['INFP', 'ISTP'], ENTJ: ['INTP', 'ISFP'],
  };
  ORDER.forEach((id) => {
    const [b, w] = MATCH[CHARS[id].mbti];
    CHARS[id].best = BY_MBTI[b];
    CHARS[id].worst = BY_MBTI[w];
  });

  function svg(id, opts = {}) {
    const bg = opts.bg ? `<circle cx="100" cy="108" r="96" fill="${CHARS[id].color}"/>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${CHARS[id].name}" class="${opts.cls || ''}">${bg}${ART[id]()}</svg>`;
  }

  const api = { CHARS, ORDER, BY_MBTI, svg };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Mallang = Object.assign(root.Mallang || {}, api);
})(this);
