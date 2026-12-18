const {useState, useEffect, useRef, useMemo, useLayoutEffect, createElement: h, Fragment} = React;
const FEELINGS = ["Love","Longing","Friendship","Gratitude","Regret","Grief","Hope"];
const KEY = "ddk-letters-v1";
const C = window.DDK_CONFIG, live = !!(C.supabaseUrl && C.supabaseKey), mod = C.moderation !== false;
const hdr = {apikey:C.supabaseKey, Authorization:"Bearer " + C.supabaseKey};
function parseSong(u) {
  try {
    const x = new URL(String(u).trim()), h = x.hostname.replace(/^(www|m|music)\./, ""); let id;
    if (x.protocol !== "https:") return null;
    if (h === "youtu.be") id = x.pathname.slice(1); else if (h === "youtube.com") id = x.searchParams.get("v");
    if (id && /^[\w-]{11}$/.test(id)) return {src:"https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1", yt:true};
    const m = h === "open.spotify.com" && x.pathname.match(/\/(track|album|playlist)\/(\w{22})/);
    if (m) return {src:"https://open.spotify.com/embed/" + m[1] + "/" + m[2]};
  } catch (e) {}
  return null;
}
const fixRemote = l => l && {...l, photo:/^[0-9a-f-]{36}\.jpg$/.test(l.photo_path || "") ? C.supabaseUrl + "/storage/v1/object/public/letter-photos/" + l.photo_path : null, song:parseSong(l.song_url) ? l.song_url : null};
const shrink = file => new Promise((ok, no) => {
  const img = new Image(), u = URL.createObjectURL(file);
  img.onload = () => { const s = Math.min(1, 1200 / Math.max(img.width, img.height)), c = document.createElement("canvas");
    c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(u); c.toBlob(b => b ? ok(b) : no(), "image/jpeg", .8); };
  img.onerror = no; img.src = u;
});
const hash = s => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
const WARM = ["Pehla Nasha|Udit Narayan","Kuch Kuch Hota Hai|Udit Narayan","Tujhe Dekha Toh|Kumar Sanu","Tujh Mein Rab Dikhta Hai|Roop Kumar Rathod","Humsafar|Akhil Sachdeva","Dil Diyan Gallan|Atif Aslam","Raataan Lambiyan|Jubin Nautiyal","Kesariya|Arijit Singh","Tum Se Hi|Mohit Chauhan","Ek Ladki Ko Dekha Toh|Kumar Sanu","Yeh Ishq Hai|Shreya Ghoshal","Jashn-E-Bahaara|Javed Ali","Tera Ban Jaunga|Akhil Sachdeva","Kabira|Tochi Raina","Gerua|Arijit Singh","Tum Hi Ho|Arijit Singh"];
const ACHE = ["Channa Mereya|Arijit Singh","Ae Dil Hai Mushkil|Arijit Singh","Lag Jaa Gale|Lata Mangeshkar","Kal Ho Naa Ho|Sonu Nigam","Tum Mile|Neeraj Shridhar","Phir Le Aya Dil|Arijit Singh","Ajab Si|KK","Tose Naina|Arijit Singh","Ve Kamleya|Arijit Singh","Hawayein|Arijit Singh","Agar Tum Saath Ho|Alka Yagnik","Tere Bina|A. R. Rahman","Tujhe Kitna Chahne Lage|Arijit Singh","Raabta|Arijit Singh"];
const PAL = [["#ffd9e3","#fff","#ff5d8f","#7a1f43"],["#ffeab8","#fff","#f2a20c","#6b3a00"],["#d6e6ff","#fff","#ff6b9a","#23407a"],["#d9f2df","#fff","#ff7aa2","#1f5a3a"],["#e6dbff","#fff","#ff6fae","#47276e"],["#ffdcc8","#fff","#e8505b","#6b2a1a"]];
const hrt = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-8-6-22 2-12 14L0 24 12 14C22 2 8-6 0 6Z" fill="${f}"/>`;
const SCENES = [
  (a, b, e, d) => `<g fill="${b}" stroke="${d}" stroke-width="3"><path d="M45 85h45v28q0 14-22 14t-23-14z"/><path d="M110 85h45v28q0 14-22 14t-23-14z"/></g><g fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round"><path d="M90 92q14 0 12 12t-12 9M155 92q14 0 12 12t-12 9M62 108q5 5 10 0M127 108q5 5 10 0"/></g><g fill="${d}"><circle cx="58" cy="100" r="2.5"/><circle cx="76" cy="100" r="2.5"/><circle cx="123" cy="100" r="2.5"/><circle cx="141" cy="100" r="2.5"/></g>${hrt(88,38,1.1,e)}<path d="M67 78q-6-8 0-14M133 78q6-8 0-14" stroke="${b}" stroke-width="3" fill="none"/>`,
  (a, b, e, d) => `<path d="M60 18l22 25-22 42-22-42z" fill="${b}" stroke="${d}" stroke-width="2.5"/><path d="M140 38l20 22-20 38-20-38z" fill="${e}" stroke="${d}" stroke-width="2.5"/><path d="M60 85q30 35 45 65M140 98q-15 30-35 52" stroke="${d}" fill="none" stroke-width="2"/>${hrt(53,34,.55,e)}${hrt(133,52,.5,b)}<circle cx="40" cy="120" r="14" fill="${b}"/><circle cx="165" cy="125" r="10" fill="${b}"/>`,
  (a, b, e, d) => `<path d="M15 112h170" stroke="${d}" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="88" r="23" fill="${b}" stroke="${d}" stroke-width="2.5"/><circle cx="120" cy="88" r="23" fill="${e}" stroke="${d}" stroke-width="2.5"/><g fill="${d}"><circle cx="72" cy="83" r="3"/><circle cx="128" cy="83" r="3"/></g><path d="M97 92l3-4 3 4-3 3z" fill="#ffb703"/><g fill="${e}" opacity=".5"><circle cx="68" cy="94" r="4"/><circle cx="132" cy="94" r="4"/></g>${hrt(88,28,1,e)}`,
  (a, b, e, d) => `<circle cx="155" cy="35" r="18" fill="${b}"/><circle cx="164" cy="30" r="16" fill="${a}"/><g fill="${b}"><circle cx="30" cy="30" r="2"/><circle cx="70" cy="22" r="1.6"/><circle cx="120" cy="30" r="2"/></g><rect x="48" y="68" width="104" height="66" rx="7" fill="${b}" stroke="${d}" stroke-width="3"/><path d="M50 72l50 38 50-38" fill="none" stroke="${d}" stroke-width="3"/>${hrt(88,92,1,e)}`,
  (a, b, e, d) => `<g fill="#f2a20c" stroke="#a65d00" stroke-width="2"><circle cx="72" cy="66" r="20"/><circle cx="104" cy="52" r="23"/><circle cx="137" cy="68" r="19"/></g><g fill="#c76a00"><circle cx="72" cy="66" r="6"/><circle cx="104" cy="52" r="7"/><circle cx="137" cy="68" r="6"/></g><path d="M72 86l28 48M104 75v59M137 87l-30 47" stroke="#4b8a3c" stroke-width="4" stroke-linecap="round"/>${hrt(88,118,1,e)}<path d="M86 128q-8 0-12 6" stroke="${d}" fill="none" stroke-width="2"/>`,
  (a, b, e, d) => `<path d="M32 78a68 52 0 0 1 136 0z" fill="${e}" stroke="${d}" stroke-width="3"/><path d="M100 78v38" stroke="${d}" stroke-width="3"/><circle cx="82" cy="118" r="13" fill="${b}" stroke="${d}" stroke-width="2.5"/><circle cx="118" cy="118" r="13" fill="${b}" stroke="${d}" stroke-width="2.5"/><g fill="${d}"><circle cx="78" cy="116" r="2"/><circle cx="86" cy="116" r="2"/><circle cx="114" cy="116" r="2"/><circle cx="122" cy="116" r="2"/></g><g stroke="${b}" stroke-width="2.5" stroke-linecap="round"><path d="M25 95l-4 12M175 90l-4 12M50 100l-4 12M155 105l-4 12"/></g>${hrt(88,92,.45,b)}`
];
const seedSong = l => { const p = (/^(Longing|Regret|Grief)$/.test(l.feeling) ? ACHE : WARM), s = p[hash(l.name + "s") % p.length].split("|"); return {title:s[0], artist:s[1]}; };
function Art({id}) {
  const n = hash(id), [a, b, e, d] = PAL[n % 6];
  const html = `<rect width="200" height="150" fill="${a}"/>${hrt(14 + n % 30, 10, .6, e)}${hrt(150 + (n >>> 4) % 30, 12, .5, e)}${hrt(110 + (n >>> 7) % 20, 6, .4, b)}${SCENES[(n >>> 2) % 6](a, b, e, d)}`;
  return h("svg", {className:"pic art", viewBox:"0 0 200 150", role:"img", "aria-label":"A cartoon love illustration", dangerouslySetInnerHTML:{__html:html}});
}
const CATS = [
  {src:"assets/cats/ginger.webp", alt:"A ginger kitten beside a folded letter"},
  {src:"assets/cats/calico.webp", alt:"A calico cat resting by a window"},
  {src:"assets/cats/tabby.webp", alt:"A gray tabby dozing on a quilt"}
];
const kittenPoses = [
  "rolling belly-up", "peeking out of a box", "stretching", "reaching up with one paw",
  "yawning", "pouncing", "hugging a toy", "washing a paw",
  "peeking upside down from a chair", "sitting with tucked paws", "sniffing a flower", "standing on hind legs",
  "playing with a ball", "curled up asleep", "exploring a paper bag", "cuddling with a friend"
];
const portraits = [
  ...kittenPoses.map((pose, i) => ({src:"assets/cats/kitten-" + (i + 1) + ".webp", alt:"A kitten " + pose})),
  ...CATS,
  ...Array.from({length:160}, (_, i) => ({
    src:"assets/cats/archive/" + String(i + 1).padStart(3, "0") + ".webp", alt:"A cat accompanying this letter"
  }))
];
const archiveCats = new Map(window.DDK_LETTERS.map((letter, i) => [letter.id, portraits[i % portraits.length]]));
const emptyDraft = () => ({name:"", feeling:"", message:"", song:"", pic:null});

async function newReceipt() {
  const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
  const secret = hex(crypto.getRandomValues(new Uint8Array(32)));
  const digest = hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(secret))));
  const id = [digest.slice(0,8), digest.slice(8,12), digest.slice(12,16), digest.slice(16,20), digest.slice(20,32)].join("-");
  return {id, secret};
}
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function loadMine() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v.filter(l => l && typeof l.name === "string" && typeof l.message === "string" && FEELINGS.includes(l.feeling)) : [];
  } catch (e) { return []; }
}

function Stamp() {
  return h("svg", {className:"stamp", viewBox:"0 0 80 96", "aria-hidden":true},
    h("rect", {x:4,y:4,width:72,height:88,className:"perf"}),
    h("rect", {x:11,y:11,width:58,height:74,fill:"#4b1e46"}),
    h("path", {d:"M40 52C39 62 42 70 38 79M39 68q-10-8-15 0q8 6 15 0M40 73q9-9 15-2q-7 8-15 2", fill:"none",stroke:"#cbd5a8",strokeWidth:2,strokeLinecap:"round"}),
    [0,33,62,97,128,163,192,229,260,294,327].map(r => h("path", {key:r, d:"M40 40C31 33 30 20 37 23C39 17 47 20 45 25C51 25 48 34 40 40Z", transform:`rotate(${r} 40 40)`, fill:"#f2a20c", stroke:"#8a4a00", strokeWidth:.7})),
    [0,51,103,154,206,257,309].map(r => h("path", {key:"i"+r, d:"M40 40q-8-5-4-11q4-3 6 1q4 3-2 10Z", transform:`rotate(${r} 40 40)`, fill:"#ffc23d", stroke:"#8a4a00", strokeWidth:.6})),
    h("circle", {cx:40,cy:40,r:3,fill:"#8a4a00"}));
}

const Petals = () => h("div", {className:"petals", "aria-hidden":true}, Array.from({length:22}, (_, i) =>
  h("i", {key:i, style:{left:(i*47%100)+"%", animationDuration:(9+i%7*2)+"s", animationDelay:-(i*1.7)+"s", scale:String(.6+(i%4)*.2)}})));

const PlayerContext = React.createContext(null);

function LetterPlayer({id, name, song, embed}) {
  const [active, setActive] = React.useContext(PlayerContext);
  const [mode, setMode] = useState("preview");
  const recording = song && window.DDK_SONGS[song.title];
  const open = active === id;
  const label = song ? song.title + " · " + song.artist : "Song for " + name;
  const openPlayer = () => {
    setMode(recording ? "preview" : "embed");
    setActive(open ? null : id);
  };
  return h("div", {className:"songrow"},
    song && h("span", null, "♪ " + label),
    h("button", {type:"button", className:"song", "aria-expanded":open, onClick:openPlayer},
      open ? "Close player" : recording ? "▶ Play preview" : "▶ Play song"),
    open && recording && mode === "preview" && h(Fragment, null,
      h("audio", {controls:true, autoPlay:true, src:recording.preview, "aria-label":label,
        onError:() => setMode("embed")}),
      h("button", {type:"button", className:"link", onClick:() => setMode("embed")}, "Open Apple Music player")),
    open && mode === "embed" && h("iframe", {
      className:"embed" + (embed && embed.yt ? " yt" : ""),
      src:recording ? recording.embed : embed.src,
      title:label, allow:"autoplay; encrypted-media", referrerPolicy:"strict-origin-when-cross-origin"
    }));
}

function Card({letter, fresh, removeLabel, onRemove, busy}) {
  const ref = useRef(), sg = letter.song && parseSong(letter.song), [broken, setBroken] = useState(false), isSeed = letter.id.startsWith("seed-"), song0 = isSeed && seedSong(letter);
  const cat = archiveCats.get(letter.id) || portraits[hash(letter.name + "\n" + letter.message) % portraits.length];
  useLayoutEffect(() => {
    const el = ref.current, wrap = el.parentNode;
    const size = () => wrap.style.gridRowEnd = "span " + Math.ceil((el.offsetHeight + parseFloat(getComputedStyle(wrap).paddingTop) + 26) / 4);
    size();
    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.seen = 1; io.disconnect(); } });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);
  const v = [...letter.name].reduce((n,c) => n + c.charCodeAt(0), 0) % 4;
  return h("li", null, h("article", {ref, id:letter.id, tabIndex:-1, className:`card f-${letter.feeling} v${v}${fresh ? " fresh" : ""}`},
    h("span", {className:"to"}, "To"),
    h("h3", {dir:"auto"}, letter.name),
    h("p", {className:"msg", dir:"auto"}, letter.message),
    letter.photo && h("img", {className:"pic", src:letter.photo, alt:"A photo shared with this letter", loading:"lazy"}),
    !letter.photo && (!broken
      ? h("img", {className:"pic cat", src:cat.src, alt:cat.alt, loading:"lazy", onError:() => setBroken(true)})
      : h(Art, {id:letter.id})),
    (song0 || sg) && h(LetterPlayer, {id:letter.id, name:letter.name, song:song0, embed:sg}),
    h("span", {className:"tag"}, letter.feeling),
    onRemove && h("button", {type:"button", className:"delete-note", disabled:busy, onClick:onRemove},
      removeLabel === "Delete my letter" && h("span", {"aria-hidden":true}, "🗑️"), removeLabel)));
}

function Composer({open, draft, setDraft, onPost, onClose}) {
  const ref = useRef(), lock = useRef(false), photoVersion = useRef(0);
  const [review, setReview] = useState(false);
  const [errors, setErrors] = useState({});
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) { lock.current = false; setReview(false); setErrors({}); d.showModal(); }
    if (!open && d.open) d.close();
  }, [open]);
  const set = k => e => setDraft({...draft, [k]: e.target.value});
  async function pick(e) {
    const version = ++photoVersion.current;
    const f = e.target.files[0]; if (!f) return;
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return setErrors(x => ({...x, pic:"Please choose a JPG, PNG or WebP photo."}));
    try {
      const b = await shrink(f), url = await new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(b); });
      if (version !== photoVersion.current) return;
      setErrors(x => ({...x, pic:""})); setDraft(d => ({...d, pic:{blob:b, url}}));
    } catch (x) { setErrors(y => ({...y, pic:"That photo couldn’t be read. Try another."})); }
  }
  function check(e) {
    e.preventDefault();
    const bad = {};
    if (!draft.name.trim()) bad.name = "Add a first name.";
    if (!draft.feeling) bad.feeling = "Choose a feeling.";
    if (draft.song.trim() && !parseSong(draft.song)) bad.song = "Paste a YouTube or Spotify link, or leave this empty.";
    if (!draft.message.trim()) bad.message = "Write your letter. Spaces alone don’t count.";
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (first) e.target.elements[first].focus(); else setReview(true);
  }
  function discard() {
    if (!window.confirm("Discard everything in this draft?")) return;
    photoVersion.current++;
    setDraft(emptyDraft()); setErrors({}); setReview(false); onClose();
  }
  const discardButton = Object.values(draft).some(Boolean) &&
    h("button", {type:"button", className:"link", onClick:discard}, "Discard draft");
  async function post() {
    if (lock.current) return;
    lock.current = true;
    let receipt;
    try { receipt = await newReceipt(); }
    catch { lock.current = false; setErrors({post:"Open this site over HTTPS or localhost to post your letter."}); return; }
    onPost({...receipt, name:draft.name.trim(), feeling:draft.feeling, message:draft.message.trim(), photo:draft.pic ? draft.pic.url : undefined, song:draft.song.trim() || undefined, _blob:draft.pic ? draft.pic.blob : undefined});
  }
  const field = (k, label, control) => h("label", {className:"field"}, label, control,
    errors[k] && h("span", {className:"error", id:k+"-err", role:"alert"}, errors[k]));
  const props = k => ({name:k, value:draft[k], onChange:set(k), required:true, "aria-invalid":!!errors[k], "aria-describedby":errors[k] ? k+"-err" : undefined});
  return h("dialog", {ref, "aria-labelledby":"dlg-title", onClose:onClose},
    h("button", {type:"button", className:"link close", onClick:onClose}, "Close"),
    h("h2", {id:"dlg-title"}, review ? "Review your letter" : "Write a letter"),
    review
      ? h(Fragment, null,
          h("ul", {className:"preview"}, h(Card, {key:"p", letter:{...draft, photo:draft.pic ? draft.pic.url : undefined, song:draft.song.trim() || undefined, id:"preview", name:draft.name.trim(), message:draft.message.trim()}})),
          h("p", {className:"note"}, live ? (mod ? "It will show here at once and be sent for review. It appears for everyone once approved." : "It will show here and be shared with everyone straight away.") : "This letter will appear only in this browser, on this device. Nobody else can see it."),
          h("div", {className:"actions"},
            h("button", {type:"button", className:"btn ghost", onClick:() => setReview(false), autoFocus:true}, "Edit"),
            h("button", {type:"button", className:"btn", onClick:post}, "Post letter"), discardButton),
          errors.post && h("p", {role:"alert"}, errors.post))
      : h("form", {onSubmit:check, noValidate:true},
          h("p", {className:"note"}, "You’ll review your letter before posting. " + (live ? (mod ? "Letters are checked before they appear for everyone." : "Posted letters are visible to everyone.") : "Posted letters appear only in this browser.")),
          field("name", "Recipient’s first name", h("input", {...props("name"), maxLength:30, autoComplete:"off", autoFocus:true})),
          field("feeling", "Feeling", h("select", props("feeling"), h("option", {value:""}, "Choose one"), FEELINGS.map(f => h("option", {key:f}, f)))),
          field("message", "Your letter", h("textarea", {...props("message"), maxLength:500, rows:6})),
          h("div", {className:"count"}, `${draft.message.length} / 500 characters`),
          field("pic", "Photo (optional)", h("input", {type:"file", accept:"image/jpeg,image/png,image/webp", onChange:pick})),
          draft.pic && h("div", {className:"thumb"}, h("img", {src:draft.pic.url, alt:"Your chosen photo"}), h("button", {type:"button", className:"link", onClick:() => setDraft({...draft, pic:null})}, "Remove photo")),
          h("label", {className:"field"}, "Song link (optional, YouTube or Spotify)",
            h("input", {name:"song", type:"url", value:draft.song, onChange:set("song"), placeholder:"Paste a Hindi or Bollywood song link", "aria-invalid":!!errors.song, "aria-describedby":errors.song ? "song-err" : undefined}),
            errors.song && h("span", {className:"error", id:"song-err", role:"alert"}, errors.song)),
          h("p", {className:"note"}, "For everyone’s privacy, leave out surnames, phone numbers and identifying details. Share a photo only if it’s yours to share, and avoid children’s faces, ID cards and house numbers. Photos are stripped of location data."),
          h("div", {className:"actions"}, h("button", {className:"btn", type:"submit"}, "Review my letter"), discardButton)));
}

function App() {
  const [busy, setBusy] = useState([]);
  const markBusy = (id, value) => setBusy(ids => value ? [...ids, id] : ids.filter(x => x !== id));
  const hiddenKey = KEY + "-hidden";
  const readHidden = () => { try { return JSON.parse(localStorage.getItem(hiddenKey) || "[]"); } catch { return []; } };
  const [hidden, setHidden] = useState(readHidden);
  const player = useState(null);
  const [mine, setMine] = useState(loadMine);
  const [remote, setRemote] = useState([]);
  useEffect(() => {
    if (!live) return;
    const controller = new AbortController();
    let loading = false;
    async function refresh() {
      if (document.hidden || loading) return;
      loading = true;
      try {
        const response = await fetch(C.supabaseUrl + "/rest/v1/letters?select=id,name,feeling,message,photo_path,song_url&status=eq.approved&order=created_at.desc&limit=500", {
          headers:hdr, cache:"no-store", signal:controller.signal
        });
        if (!response.ok) return;
        const rows = await response.json();
        if (Array.isArray(rows)) setRemote(rows.map(fixRemote).filter(l => l && typeof l.name === "string" && typeof l.message === "string" && FEELINGS.includes(l.feeling)));
      } catch {
        // Keep the last successful archive until the next refresh.
      } finally { loading = false; }
    }
    refresh();
    const timer = setInterval(refresh, 30000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
      controller.abort();
    };
  }, []);
  const [q, setQ] = useState("");
  const [feeling, setFeeling] = useState("");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(emptyDraft);
  const [fresh, setFresh] = useState("");
  const [status, setStatus] = useState("");
  const opener = useRef(null);
  const all = useMemo(() => { const ids = new Set(remote.map(l => l.id)); return [...mine.filter(l => !ids.has(l.id)), ...remote, ...window.DDK_LETTERS]; }, [mine, remote]);
  useEffect(() => {
    const sync = event => {
      if (!event.key || event.key === KEY) setMine(loadMine());
      if (!event.key || event.key === hiddenKey) setHidden(readHidden());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const owned = new Map(mine.map(letter => [letter.id, letter]));
  const needle = q.trim().toLocaleLowerCase();
  const shown = all.filter(l => !hidden.includes(l.id) && (!feeling || l.feeling === feeling) && (!needle || (l.name + "\n" + l.message).toLocaleLowerCase().includes(needle)));
  const write = e => { opener.current = e.currentTarget; setStatus(""); setOpen(true); };
  const close = () => { setOpen(false); setTimeout(() => opener.current && opener.current.focus({preventScroll:true})); };
  const reset = () => { setQ(""); setFeeling(""); };
  async function remove(letter) {
    const legacy = live && !letter.secret;
    if (!window.confirm(legacy ? "Hide this older letter on this device? Any shared copy stays in the archive."
      : "Delete your letter to " + letter.name + (live ? " from the public archive" : " from this device") + "? This also removes any attached photo.")) return;
    markBusy(letter.id, true);
    try {
      if (live && letter.secret) {
        const response = await fetch(C.supabaseUrl + "/functions/v1/delete-owned-letter", {
          method:"POST", headers:{apikey:C.supabaseKey, "Content-Type":"application/json"},
          body:JSON.stringify({id:letter.id, secret:letter.secret})
        });
        if (!response.ok) throw new Error();
      }
      if (live) {
        const ids = [...new Set([...readHidden(), letter.id])];
        localStorage.setItem(hiddenKey, JSON.stringify(ids)); setHidden(ids);
      }
      const next = loadMine().filter(l => l.id !== letter.id);
      localStorage.setItem(KEY, JSON.stringify(next)); setMine(next);
      setRemote(rows => rows.filter(l => l.id !== letter.id));
      setStatus(legacy ? "Letter hidden on this device." : live ? "Your letter was deleted from the public archive." : "Your letter was deleted from this device.");
    } catch { setStatus("Deletion could not be confirmed. Please try again."); }
    finally { markBusy(letter.id, false); }
  }
  function post(letter) {
    const next = [{...letter, _blob:undefined}, ...loadMine()];
    let saved = true;
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) { saved = false; }
    opener.current = null;
    setMine(next); reset(); setOpen(false); setFresh(letter.id);
    setDraft({name:"",feeling:"",message:"",song:"",pic:null});
    if (live && !saved) {
      setStatus("Your letter is here for this visit. Free up browser storage to save and share it.");
      return;
    }
    if (live) {
      markBusy(letter.id, true);
      setStatus("Sending your letter…");
      (async () => {
        let path = null;
        if (letter._blob) { try { const u = await fetch(C.supabaseUrl + "/storage/v1/object/letter-photos/" + letter.id + ".jpg", {method:"POST", headers:{...hdr, "Content-Type":"image/jpeg"}, body:letter._blob}); if (u.ok) path = letter.id + ".jpg"; } catch (e) {} }
        const pending = mod || !!path;
        try {
          const r = await fetch(C.supabaseUrl + "/rest/v1/letters", {method:"POST", headers:{...hdr, "Content-Type":"application/json", Prefer:"return=minimal"},
            body:JSON.stringify({id:letter.id, name:letter.name, feeling:letter.feeling, message:letter.message, photo_path:path, song_url:letter.song || null, status:pending ? "pending" : "approved"})});
          if (!r.ok) throw 0;
          setStatus((pending ? "Your letter was sent for review. It shows on this device now and will appear for everyone once approved." : "Your letter is now live for everyone.") + (letter._blob && !path ? " Your photo couldn’t be uploaded, so it shows only on this device." : ""));
        } catch (e) { setStatus("Your letter is showing on this device, but it couldn’t be sent to the shared archive."); }
      })().finally(() => markBusy(letter.id, false));
    } else setStatus(saved ? "Your letter has been added on this device." : "Your letter is showing for this visit, but this browser couldn’t save it.");
  }
  useEffect(() => {
    if (!fresh) return;
    const t = setTimeout(() => {
      const el = document.getElementById(fresh);
      if (el) { el.focus({preventScroll:true}); el.scrollIntoView({block:"center", behavior:calm() ? "auto" : "smooth"}); }
    }, 80);
    return () => clearTimeout(t);
  }, [fresh]);
  useEffect(() => { if (!status) return; const t = setTimeout(() => setStatus(""), 8000); return () => clearTimeout(t); }, [status]);
  const creator = window.DDK_CONFIG.creatorName.trim();
  const [still, setStill] = useState(false);
  const [flight, setFlight] = useState(0);
  useEffect(() => { document.body.classList.toggle("still", still); }, [still]);
  useEffect(() => { if (fresh) setFlight(Date.now()); }, [fresh]);
  return h(PlayerContext.Provider, {value:player},
    h(Petals),
    flight ? h("div", {key:flight, className:"flight", "aria-hidden":true}, "💌") : null,
    h("button", {className:"motion", "aria-pressed":still, onClick:() => setStill(!still)}, still ? "Play motion" : "Pause motion"),
    h("header", {className:"bar"},
      h("a", {href:"#top", className:"brand"}, "Unshared feelings ", h("span", {lang:"hi"}, "/ तुम बिन कैसे ?")),
      h("nav", null, h("a", {href:"#letters"}, "Read letters"), h("button", {className:"btn", onClick:write}, "Write a letter"))),
    h("main", {id:"top"},
      h("section", {className:"hero"},
        h("div", null, h("h1", {"aria-label":"Some things are easier to leave in a letter."}, "Some things are easier to leave in a letter.".split(" ").map((t,i) => h(Fragment, {key:i}, h("span", {className:"word", "aria-hidden":true, style:{animationDelay:i*.12+"s"}}, t), " "))),
          h("p", null, "A collection of unsent words, from Punjab and beyond.")),
        h("div", {className:"cat-postcard"},
          h("img", {src:portraits[1].src, alt:portraits[1].alt, fetchPriority:"high", width:480, height:360}),
          h(Stamp))),
      h("div", {className:"ribbon", "aria-hidden":true}, h("div", null, [0,1].map(n => h("span", {key:n}, window.DDK_LETTERS.slice(0,24).map(l => "✉ To " + l.name).join("     "), "     ")))),
      h("section", {id:"letters", "aria-label":"Letters"},
        h("div", {className:"tools"},
          h("label", {className:"search"}, "Find a name or a word",
            h("input", {type:"search", value:q, onChange:e => setQ(e.target.value)})),
          h("div", {className:"chips", role:"group", "aria-label":"Filter by feeling"},
            ["", ...FEELINGS].map(f => h("button", {key:f||"all", className:"chip" + (f ? " f-"+f : ""), "aria-pressed":feeling === f, onClick:() => setFeeling(f)}, f || "All"))),
          h("div", {className:"result"},
            h("span", {role:"status"}, `${shown.length} ${shown.length === 1 ? "letter" : "letters"}`),
            (q || feeling) && h("button", {className:"link", onClick:reset}, "Reset search and filters"))),
        shown.length
          ? h("ul", {className:"grid"}, shown.map(l => h(Card, {key:l.id, letter:l, fresh:l.id === fresh, busy:busy.includes(l.id),
              removeLabel:live && !owned.get(l.id)?.secret ? "Hide on this device" : "Delete my letter",
              onRemove:owned.has(l.id) ? () => remove(owned.get(l.id)) : undefined})))
          : h("div", {className:"empty"}, h("h2", null, "No letter found in this box."),
              h("p", null, "Try another name or a shorter word. Or the letter you’re looking for may be yours to write."),
              h("button", {className:"btn ghost", onClick:reset}, "Show all letters"))),
      h("section", {className:"about"},
        h("h2", null, "About this box"),
        h("p", null, "Some words arrive late, and some never leave. This archive keeps them in one place, addressed only by first name."),
        h("p", {className:"note"}, "The opening 179 letters are fictional, written for this project. Cat photos courtesy of CATAAS, alongside kitten portraits created for this archive. " + (live ? (mod ? "Letters you post are reviewed before they join the archive." : "Letters you post join the shared archive.") : "Letters you post stay in your own browser.") + "")),
      h("section", {className:"invite"},
        h("h2", null, "Is there something you never said?"),
        h("button", {className:"btn", onClick:write}, "Write a letter"))),
    h("footer", null, "Unshared feelings / ", h("span", {lang:"hi"}, "तुम बिन कैसे ?"), creator && h("div", null, "Made by " + creator)),
    h("div", {className:"toast" + (status ? " on" : ""), role:"status"}, status),
    h(Composer, {open, draft, setDraft, onPost:post, onClose:close}));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));