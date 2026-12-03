// Original cartoon avatars for Optional (drawn from scratch, no existing characters).
(function(){
  function eyes(kind){
    if (kind === 'happy') return '<path d="M23.5 33q2.5-3 5 0M35.5 33q2.5-3 5 0" fill="none" stroke="#2A2420" stroke-width="1.8" stroke-linecap="round"/>';
    if (kind === 'wink') return '<ellipse cx="26.2" cy="32.4" rx="2.6" ry="3.4" fill="#2A2420"/><circle cx="27.1" cy="31.2" r="1" fill="#fff"/><path d="M35.5 33q2.5-3 5 0" fill="none" stroke="#2A2420" stroke-width="1.8" stroke-linecap="round"/>';
    return '<ellipse cx="26.2" cy="32.4" rx="2.6" ry="3.4" fill="#2A2420"/><ellipse cx="37.8" cy="32.4" rx="2.6" ry="3.4" fill="#2A2420"/>' +
           '<circle cx="27.1" cy="31.2" r="1" fill="#fff"/><circle cx="38.7" cy="31.2" r="1" fill="#fff"/><circle cx="25.6" cy="33.8" r="0.5" fill="#fff"/><circle cx="37.2" cy="33.8" r="0.5" fill="#fff"/>';
  }
  function face(skin, eyeKind, mouth){
    var m = mouth === 'open'
      ? '<path d="M29 38.5q3 3.6 6 0z" fill="#8C3B33"/>'
      : '<path d="M29.3 38.6q2.7 2.2 5.4 0" fill="none" stroke="#2A2420" stroke-width="1.5" stroke-linecap="round"/>';
    return '<ellipse cx="18.6" cy="33" rx="2" ry="2.8" fill="' + skin + '"/><ellipse cx="45.4" cy="33" rx="2" ry="2.8" fill="' + skin + '"/>' +
           '<ellipse cx="32" cy="31" rx="13.6" ry="14" fill="' + skin + '"/>' +
           '<ellipse cx="22.6" cy="36.6" rx="2.4" ry="1.3" fill="#E98A86" opacity="0.55"/><ellipse cx="41.4" cy="36.6" rx="2.4" ry="1.3" fill="#E98A86" opacity="0.55"/>' +
           eyes(eyeKind) + m;
  }
  function body(skin, shirt){
    return '<rect x="28.5" y="42" width="7" height="6" fill="' + skin + '"/>' +
           '<path d="M12 64c0-11 8.5-17 20-17s20 6 20 17z" fill="' + shirt + '"/>';
  }
  function svg(bg, inner){
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="' + bg + '"/>' + inner + '</svg>';
  }
  window.OPTIONAL_AVATARS = {
    // Aliens (Dec 2026). "alien" is the default picture: everyone feels a bit alien in some way.
    'alien': { name: 'Alien', svg: svg('#2C3E4A', '<g fill="#F7F2E9" opacity="0.8"><circle cx="9" cy="12" r="0.9"/><circle cx="55" cy="10" r="1.1"/><circle cx="57" cy="24" r="0.7"/><circle cx="8" cy="28" r="0.7"/></g>' +
        '<line x1="26" y1="16" x2="22" y2="8" stroke="#4F5C3A" stroke-width="2.2" stroke-linecap="round"/><circle cx="21.5" cy="7.5" r="2.4" fill="#E0A24E"/>' +
        '<line x1="38" y1="16" x2="42" y2="8" stroke="#4F5C3A" stroke-width="2.2" stroke-linecap="round"/><circle cx="42.5" cy="7.5" r="2.4" fill="#E0A24E"/>' +
        '<path d="M14 64c0-11 8-17.5 18-17.5S50 53 50 64z" fill="#C9733D"/>' +
        '<ellipse cx="32" cy="30" rx="15" ry="15.5" fill="#8A9A62"/>' +
        '<circle cx="32" cy="27" r="7" fill="#FBF6EA"/><circle cx="33" cy="27.5" r="3.6" fill="#34302A"/><circle cx="34.3" cy="26" r="1.2" fill="#fff"/>' +
        '<path d="M28 37q4 2.8 8 0" fill="none" stroke="#34302A" stroke-width="1.6" stroke-linecap="round"/>') },
    'alien-friendly': { name: 'Friendly alien', svg: svg('#7FA7C9',
        '<line x1="25" y1="15" x2="21" y2="7" stroke="#5E6B44" stroke-width="2.2" stroke-linecap="round"/><circle cx="20.5" cy="6.5" r="2.6" fill="#E6CE9C"/>' +
        '<line x1="39" y1="15" x2="43" y2="7" stroke="#5E6B44" stroke-width="2.2" stroke-linecap="round"/><circle cx="43.5" cy="6.5" r="2.6" fill="#E6CE9C"/>' +
        '<path d="M14 64c0-11 8-17.5 18-17.5S50 53 50 64z" fill="#8A9A62"/>' +
        '<ellipse cx="32" cy="29" rx="15" ry="16" fill="#A9BC7A"/>' +
        '<ellipse cx="26" cy="28" rx="4.2" ry="5.4" fill="#34302A"/><ellipse cx="38" cy="28" rx="4.2" ry="5.4" fill="#34302A"/>' +
        '<circle cx="27.3" cy="26.2" r="1.4" fill="#fff"/><circle cx="39.3" cy="26.2" r="1.4" fill="#fff"/>' +
        '<path d="M28.5 36.5q3.5 2.8 7 0" fill="none" stroke="#34302A" stroke-width="1.6" stroke-linecap="round"/>' +
        '<ellipse cx="21" cy="34" rx="2.2" ry="1.2" fill="#E98A86" opacity="0.55"/><ellipse cx="43" cy="34" rx="2.2" ry="1.2" fill="#E98A86" opacity="0.55"/>') },
    'alien-chill': { name: 'Chill alien', svg: svg('#C9B48A',
        '<line x1="32" y1="13" x2="32" y2="6.5" stroke="#5E6B44" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="5.5" r="2.6" fill="#E0A24E"/>' +
        '<path d="M14 64c0-11 8-17.5 18-17.5S50 53 50 64z" fill="#6E8455"/>' +
        '<ellipse cx="32" cy="29" rx="16" ry="15.5" fill="#B5C98A"/>' +
        '<path d="M22.5 28.5q3.5 3 7 0M34.5 28.5q3.5 3 7 0" fill="none" stroke="#34302A" stroke-width="1.9" stroke-linecap="round"/>' +
        '<path d="M28.5 35.5q3.5 2.4 7 0" fill="none" stroke="#34302A" stroke-width="1.6" stroke-linecap="round"/>' +
        '<ellipse cx="21" cy="33" rx="2.4" ry="1.3" fill="#E98A86" opacity="0.5"/><ellipse cx="43" cy="33" rx="2.4" ry="1.3" fill="#E98A86" opacity="0.5"/>') },
    'alien-music': { name: 'Alien with headphones', svg: svg('#A85E67',
        '<path d="M14 64c0-11 8-17.5 18-17.5S50 53 50 64z" fill="#2C3E4A"/>' +
        '<ellipse cx="32" cy="30" rx="15" ry="15.5" fill="#A9BC7A"/>' +
        '<path d="M16.5 30a15.5 15.5 0 0 1 31 0" fill="none" stroke="#34302A" stroke-width="2.6"/>' +
        '<rect x="12.5" y="26.5" width="6.5" height="10" rx="3" fill="#E0A24E"/><rect x="45" y="26.5" width="6.5" height="10" rx="3" fill="#E0A24E"/>' +
        '<ellipse cx="26.5" cy="29" rx="3.6" ry="4.6" fill="#34302A"/><ellipse cx="37.5" cy="29" rx="3.6" ry="4.6" fill="#34302A"/>' +
        '<circle cx="27.6" cy="27.5" r="1.2" fill="#fff"/><circle cx="38.6" cy="27.5" r="1.2" fill="#fff"/>' +
        '<path d="M28.5 37q3.5 2.6 7 0" fill="none" stroke="#34302A" stroke-width="1.6" stroke-linecap="round"/>') },
    'alien-hoodie': { name: 'Alien in a hoodie', svg: svg('#7FA7C9',
        '<path d="M12 64c0-10 5-16 11-19-5-4-7-9-7-15 0-10 7-17 16-17s16 7 16 17c0 6-2 11-7 15 6 3 11 9 11 19z" fill="#E0A24E"/>' +
        '<ellipse cx="32" cy="31" rx="11.5" ry="12" fill="#A9BC7A"/>' +
        '<ellipse cx="27.5" cy="30" rx="3.2" ry="4" fill="#34302A"/><ellipse cx="36.5" cy="30" rx="3.2" ry="4" fill="#34302A"/>' +
        '<circle cx="28.4" cy="28.7" r="1.1" fill="#fff"/><circle cx="37.4" cy="28.7" r="1.1" fill="#fff"/>' +
        '<path d="M29 37q3 2.2 6 0" fill="none" stroke="#34302A" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M28 50l-1 7M36 50l1 7" stroke="#FBF6EA" stroke-width="1.6" stroke-linecap="round"/>') },
    'alien-blob': { name: 'Blob alien', svg: svg('#E6CE9C',
        '<path d="M32 16q1-8 6-9" fill="none" stroke="#4F5C3A" stroke-width="2.2" stroke-linecap="round"/><circle cx="38.8" cy="6.8" r="2.6" fill="#A85E67"/>' +
        '<ellipse cx="32" cy="57" rx="17" ry="3" fill="#34302A" opacity="0.15"/>' +
        '<path d="M14 40c0-14 8-24 18-24s18 10 18 24-8 15-18 15-18-1-18-15z" fill="#8A9A62"/>' +
        '<ellipse cx="26" cy="35" rx="3.6" ry="4.6" fill="#34302A"/><ellipse cx="38" cy="35" rx="3.6" ry="4.6" fill="#34302A"/>' +
        '<circle cx="27.1" cy="33.5" r="1.2" fill="#fff"/><circle cx="39.1" cy="33.5" r="1.2" fill="#fff"/>' +
        '<path d="M28.5 43q3.5 2.6 7 0" fill="none" stroke="#34302A" stroke-width="1.6" stroke-linecap="round"/>' +
        '<ellipse cx="20.5" cy="41" rx="2.2" ry="1.2" fill="#E98A86" opacity="0.6"/><ellipse cx="43.5" cy="41" rx="2.2" ry="1.2" fill="#E98A86" opacity="0.6"/>') },
    spiky: { name: 'Spiky hair', svg: svg('#7FA7C9',
      body('#F2C9A0', '#A4532A') +
      face('#F2C9A0', 'round', 'smile') +
      '<path d="M17.6 30c-1-9 5-15.5 14.4-15.5S47.5 21 46.4 30l-3-4-2 3.5-2.4-5.5-2.6 4.8-2.8-6-2.6 6-2.6-4.8-2.4 5.5-2-3.5z" fill="#3A2A22"/>' +
      '<path d="M25 13l3 4 1.5-6 3 5 2.5-6 2 6.5 3-4 .5 5" fill="#3A2A22"/>') },
    longhair: { name: 'Long hair with bangs', svg: svg('#E7B65C',
      '<path d="M16.5 30c0-11 7-17 15.5-17s15.5 6 15.5 17v22H16.5z" fill="#5B2E1F"/>' +
      body('#E4B48A', '#4F5C3A') +
      face('#E4B48A', 'round', 'open') +
      '<path d="M18 29c0-9 6-14.5 14-14.5S46 20 46 29c-4-1-6-4-7-7-2 4-7 6-12 6-3 0-6-.5-9 1z" fill="#5B2E1F"/>') },
    afro: { name: 'Afro puffs', svg: svg('#B86B78',
      '<circle cx="15" cy="20" r="8" fill="#241814"/><circle cx="49" cy="20" r="8" fill="#241814"/>' +
      body('#8A5634', '#E7B65C') +
      face('#8A5634', 'happy', 'open') +
      '<path d="M18.2 28c.6-8.5 6.6-13.6 13.8-13.6S45.2 19.5 45.8 28c-3.5-3.2-8-5-13.8-5s-10.3 1.8-13.8 5z" fill="#241814"/>') },
    locs: { name: 'Locs', svg: svg('#6E8455',
      '<path d="M17 28c0-9 6.5-14.5 15-14.5S47 19 47 28v4h-30z" fill="#2E1E16"/>' +
      '<g stroke="#2E1E16" stroke-width="3.6" stroke-linecap="round"><path d="M18 30v20M22 31v21M42 31v21M46 30v20"/></g>' +
      body('#6B4228', '#F7F2E9') +
      face('#6B4228', 'round', 'smile') +
      '<path d="M18.5 27.5c1.5-7 7-12 13.5-12s12 5 13.5 12c-2.5-1.5-4-4-5-6-2 3-5 4.5-8.5 4.5s-6.5-1.5-8.5-4.5c-1 2-2.5 4.5-5 6z" fill="#2E1E16"/>' +
      '<rect x="17" y="24" width="30" height="3" rx="1.5" fill="#A4532A"/>') },
    scarf: { name: 'Head scarf', svg: svg('#4F7FA0',
      '<path d="M14.5 34c0-13 7.5-21 17.5-21s17.5 8 17.5 21v12c-4 6-10.5 9-17.5 9s-13.5-3-17.5-9z" fill="#C46A3E"/>' +
      body('#C9926A', '#C46A3E') +
      '<ellipse cx="32" cy="32.5" rx="12" ry="12.6" fill="#C9926A"/>' +
      '<ellipse cx="23" cy="37.4" rx="2.3" ry="1.2" fill="#E98A86" opacity="0.55"/><ellipse cx="41" cy="37.4" rx="2.3" ry="1.2" fill="#E98A86" opacity="0.55"/>' +
      eyes('round') + '<path d="M29.3 39q2.7 2.2 5.4 0" fill="none" stroke="#2A2420" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M20 25c3-4.5 7-6.5 12-6.5s9 2 12 6.5" fill="none" stroke="#E7A07A" stroke-width="2.4" stroke-linecap="round"/>') },
    bun: { name: 'Top bun', svg: svg('#A4532A',
      '<circle cx="32" cy="12.5" r="6.5" fill="#1F1B1A"/>' +
      body('#F6D7B8', '#7FA7C9') +
      face('#F6D7B8', 'wink', 'smile') +
      '<path d="M18.2 29c0-8.5 6-14 13.8-14s13.8 5.5 13.8 14c-2-3-3.5-4.2-6-5.2-1 2.2-3 3.2-5 3.2 1-1.5 1.2-3 .8-4.4-2.5 2.5-6 3.6-9.6 3.4 1-1 1.6-2 1.8-3-3.4 1.3-6 3.4-9.6 6z" fill="#1F1B1A"/>') },
    beard: { name: 'Beard and glasses', svg: svg('#E7B65C',
      body('#D9A47C', '#2C3E4A') +
      face('#D9A47C', 'round', 'smile') +
      '<path d="M18.6 33c0 9 5.5 13.6 13.4 13.6S45.4 42 45.4 33c-1.5 3.5-4 5-6 4.6-2-.4-4.2-1.4-7.4-1.4s-5.4 1-7.4 1.4c-2 .4-4.5-1.1-6-4.6z" fill="#4A3426"/>' +
      '<path d="M28.6 39.2q3.4 2 6.8 0" fill="none" stroke="#2A2420" stroke-width="1.5" stroke-linecap="round"/>' +
      '<g fill="none" stroke="#2A2420" stroke-width="1.4"><circle cx="26.2" cy="32.4" r="4.4"/><circle cx="37.8" cy="32.4" r="4.4"/><path d="M30.6 32.2h2.8M21.8 31.6l-3-1M42.2 31.6l3-1"/></g>' +
      '<path d="M19.4 25c1.5-6 6.4-9.6 12.6-9.6S43.1 19 44.6 25c-3.8-2.4-8-3.4-12.6-3.4S23.2 22.6 19.4 25z" fill="#4A3426"/>') },
    curly: { name: 'Curly bob', svg: svg('#B86B78',
      '<g fill="#1F1412"><circle cx="18" cy="28" r="5.5"/><circle cx="17" cy="37" r="5"/><circle cx="20" cy="45" r="4.5"/><circle cx="46" cy="28" r="5.5"/><circle cx="47" cy="37" r="5"/><circle cx="44" cy="45" r="4.5"/></g>' +
      body('#7A4A2E', '#6E8455') +
      face('#7A4A2E', 'happy', 'smile') +
      '<g fill="#1F1412"><circle cx="22" cy="21" r="5.5"/><circle cx="29" cy="17.5" r="5.5"/><circle cx="36" cy="17.5" r="5.5"/><circle cx="42.5" cy="21" r="5.5"/><circle cx="19" cy="26" r="4.5"/><circle cx="45" cy="26" r="4.5"/></g>') },
    fade: { name: 'Fade and goatee', svg: svg('#4F7FA0',
      body('#5C3A24', '#E7B65C') +
      face('#5C3A24', 'round', 'smile') +
      '<path d="M19.2 27.5c1-7.4 6.3-12 12.8-12s11.8 4.6 12.8 12c-3.6-2.2-8-3.3-12.8-3.3s-9.2 1.1-12.8 3.3z" fill="#1A1210"/>' +
      '<path d="M19 28.5c-.4-1.2-.5-2.4-.3-3.6M45 28.5c.4-1.2.5-2.4.3-3.6" stroke="#1A1210" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>' +
      '<path d="M28.4 41.6c1 2.6 2.2 3.6 3.6 3.6s2.6-1 3.6-3.6c-1.2.6-2.4.9-3.6.9s-2.4-.3-3.6-.9z" fill="#1A1210"/>') },
    twists: { name: 'Twists', svg: svg('#B86B78',
      body('#7A4A2E', '#2C3E4A') +
      face('#7A4A2E', 'happy', 'open') +
      '<g fill="#1F1412"><rect x="19" y="13" width="4.2" height="13" rx="2.1" transform="rotate(-18 21 19)"/><rect x="24.4" y="10.6" width="4.2" height="13" rx="2.1" transform="rotate(-8 26.5 17)"/><rect x="29.9" y="9.8" width="4.2" height="13" rx="2.1"/><rect x="35.4" y="10.6" width="4.2" height="13" rx="2.1" transform="rotate(8 37.5 17)"/><rect x="40.8" y="13" width="4.2" height="13" rx="2.1" transform="rotate(18 43 19)"/></g>' +
      '<path d="M18.6 28c1.4-5.6 6.8-9 13.4-9s12 3.4 13.4 9c-3.8-1.8-8.4-2.8-13.4-2.8S22.4 26.2 18.6 28z" fill="#1F1412"/>') },
    sidepart: { name: 'Side part', svg: svg('#E7B65C',
      body('#EBC69E', '#6E8455') +
      face('#EBC69E', 'round', 'smile') +
      '<path d="M18.4 29c-.6-9 5.6-14.6 13.6-14.6S46.2 20 45.6 29c-1.4-3.4-3.4-5.4-6-6.4-3.6 1.6-8.6 2.2-13.6 1.2-2.6-.5-5 1.6-7.6 5.2z" fill="#181414"/>' +
      '<path d="M27 15.8c-1.2 2.6-1.4 5.4-.8 8" stroke="#3A3434" stroke-width="1.2" stroke-linecap="round"/>') },
    halfup: { name: 'Half-up with bangs', svg: svg('#7FA7C9',
      '<path d="M16.6 30c0-10.6 6.8-16.6 15.4-16.6S47.4 19.4 47.4 30v18H16.6z" fill="#141010"/>' +
      '<circle cx="32" cy="12.2" r="4.6" fill="#141010"/>' +
      body('#F0CDA8', '#B86B78') +
      face('#F0CDA8', 'round', 'open') +
      '<path d="M18.2 29.4c0-8.6 6-14.4 13.8-14.4s13.8 5.8 13.8 14.4c-1.6-.6-3-1.8-3.8-3.6-.4 1.6-1.4 2.6-2.8 3.2-.6-1.8-1.8-3.2-3.4-4-.8 1.8-2.4 3-4.4 3.4-.2-1.4-.8-2.6-1.8-3.4-1.4 2.6-3.6 4-6.2 4.4-.4-1-.8-1.8-1.6-2.4-1 1.2-1.6 2-3.6 2.4z" fill="#141010"/>') },
    glasses2: { name: 'Bob and glasses', svg: svg('#6E8455',
      '<path d="M16.4 31c0-10.4 6.8-16.4 15.6-16.4S47.6 20.6 47.6 31v9.6c-2 1.6-4 2.2-6 2.2V30H23v12.8c-2 0-4-.6-6-2.2z" fill="#2A211E"/>' +
      body('#E2B58C', '#E7B65C') +
      face('#E2B58C', 'round', 'smile') +
      '<g fill="none" stroke="#2A2420" stroke-width="1.4"><rect x="21.6" y="28.4" width="9" height="7.6" rx="2.4"/><rect x="33.4" y="28.4" width="9" height="7.6" rx="2.4"/><path d="M30.6 31.6h2.8"/></g>' +
      '<path d="M18 28.6c0-8.4 6-13.8 14-13.8s14 5.4 14 13.8c-4-2.6-8.6-3.4-14-3.4s-10 .8-14 3.4z" fill="#2A211E"/>') },
    pup: { name: 'Pup friend', svg: svg('#E7B65C',
      '<path d="M14 64c0-10 8-16 18-16s18 6 18 16z" fill="#F7F2E9"/>' +
      '<ellipse cx="32" cy="32" rx="14.5" ry="13.5" fill="#F7F2E9"/>' +
      '<path d="M18.5 22c-5 1-7 8-5.4 15 3.4-1 6-4.8 7.6-9.8zM45.5 22c5 1 7 8 5.4 15-3.4-1-6-4.8-7.6-9.8z" fill="#8A5634"/>' +
      '<ellipse cx="38.5" cy="27" rx="5" ry="4.4" fill="#C9926A" opacity="0.7"/>' +
      eyes('round') +
      '<ellipse cx="32" cy="37.4" rx="2.8" ry="2" fill="#2A2420"/>' +
      '<path d="M32 39.4v1.6M28.6 41.2q3.4 2.6 6.8 0" fill="none" stroke="#2A2420" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M30.8 42.4q1.2 3.2 2.4 0z" fill="#E98A86"/>') },
    frog: { name: 'Frog friend', svg: svg('#4F7FA0',
      '<path d="M12 64c0-10 9-15 20-15s20 5 20 15z" fill="#7FA35C"/>' +
      '<ellipse cx="32" cy="35" rx="16" ry="12" fill="#7FA35C"/>' +
      '<circle cx="23.5" cy="24.5" r="6.4" fill="#7FA35C"/><circle cx="40.5" cy="24.5" r="6.4" fill="#7FA35C"/>' +
      '<circle cx="23.5" cy="24.5" r="4.2" fill="#FBF6EA"/><circle cx="40.5" cy="24.5" r="4.2" fill="#FBF6EA"/>' +
      '<circle cx="24.2" cy="25" r="2.4" fill="#2A2420"/><circle cx="41.2" cy="25" r="2.4" fill="#2A2420"/>' +
      '<circle cx="25" cy="24.1" r="0.8" fill="#fff"/><circle cx="42" cy="24.1" r="0.8" fill="#fff"/>' +
      '<path d="M22 37q10 7 20 0" fill="none" stroke="#2A2420" stroke-width="1.6" stroke-linecap="round"/>' +
      '<ellipse cx="21" cy="35" rx="2.4" ry="1.3" fill="#E98A86" opacity="0.6"/><ellipse cx="43" cy="35" rx="2.4" ry="1.3" fill="#E98A86" opacity="0.6"/>') },
    owl: { name: 'Owl friend', svg: svg('#2C3E4A',
      '<path d="M15 64c0-12 7-20 17-20s17 8 17 20z" fill="#A4532A"/>' +
      '<path d="M17 24l3-9 6 6M47 24l-3-9-6 6" fill="#A4532A"/>' +
      '<ellipse cx="32" cy="31" rx="15" ry="13.5" fill="#A4532A"/>' +
      '<circle cx="25.4" cy="30" r="6.2" fill="#F7F2E9"/><circle cx="38.6" cy="30" r="6.2" fill="#F7F2E9"/>' +
      '<circle cx="25.8" cy="30.4" r="3" fill="#2A2420"/><circle cx="38.2" cy="30.4" r="3" fill="#2A2420"/>' +
      '<circle cx="26.8" cy="29.2" r="1" fill="#fff"/><circle cx="39.2" cy="29.2" r="1" fill="#fff"/>' +
      '<path d="M30 35.6h4l-2 3.4z" fill="#E7B65C"/>' +
      '<path d="M24 50q2 2 4 0M30 52q2 2 4 0M36 50q2 2 4 0" fill="none" stroke="#F7F2E9" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>') },
    bunny: { name: 'Bunny friend', svg: svg('#B86B78',
      '<ellipse cx="24.5" cy="13" rx="4.2" ry="11" fill="#F7F2E9"/><ellipse cx="39.5" cy="13" rx="4.2" ry="11" fill="#F7F2E9"/>' +
      '<ellipse cx="24.5" cy="13.5" rx="2" ry="8" fill="#F4C9C4"/><ellipse cx="39.5" cy="13.5" rx="2" ry="8" fill="#F4C9C4"/>' +
      '<path d="M14 64c0-10 8-16 18-16s18 6 18 16z" fill="#F7F2E9"/>' +
      '<ellipse cx="32" cy="33" rx="14" ry="13" fill="#F7F2E9"/>' +
      eyes('happy') +
      '<path d="M30.8 36.6h2.4l-1.2 1.4z" fill="#E98A86"/><path d="M32 38q-1.4 1.8-3 1M32 38q1.4 1.8 3 1" fill="none" stroke="#2A2420" stroke-width="1.2" stroke-linecap="round"/>' +
      '<rect x="30.4" y="39.6" width="3.2" height="2.6" rx="0.6" fill="#FBF6EA" stroke="#C9B8A6" stroke-width="0.5"/>' +
      '<ellipse cx="22.6" cy="37.4" rx="2.4" ry="1.3" fill="#E98A86" opacity="0.6"/><ellipse cx="41.4" cy="37.4" rx="2.4" ry="1.3" fill="#E98A86" opacity="0.6"/>') },
    cat: { name: 'Cat friend', svg: svg('#6E8455',
      '<path d="M18 26l-2-13 10 7zM46 26l2-13-10 7z" fill="#E7A35C"/><path d="M19.5 22l-1-6 5 3.5zM44.5 22l1-6-5 3.5z" fill="#F4C9C4"/>' +
      '<path d="M14 64c0-10 8-16 18-16s18 6 18 16z" fill="#E7A35C"/>' +
      '<ellipse cx="32" cy="32" rx="15" ry="13.5" fill="#E7A35C"/>' +
      '<path d="M32 19v5M28 20l1.5 4M36 20l-1.5 4" stroke="#C47A35" stroke-width="1.6" stroke-linecap="round"/>' +
      eyes('round') +
      '<path d="M30.6 36.6h2.8l-1.4 1.6z" fill="#B85A5A"/><path d="M32 38.2q-1.6 2-3.4 1.2M32 38.2q1.6 2 3.4 1.2" fill="none" stroke="#2A2420" stroke-width="1.2" stroke-linecap="round"/>' +
      '<g stroke="#2A2420" stroke-width="0.9" stroke-linecap="round"><path d="M19 35h6M19 38l6-1M45 35h-6M45 38l-6-1"/></g>' +
      '<ellipse cx="22.6" cy="37" rx="2.3" ry="1.2" fill="#E98A86" opacity="0.5"/><ellipse cx="41.4" cy="37" rx="2.3" ry="1.2" fill="#E98A86" opacity="0.5"/>') }
  };
})();
