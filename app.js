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

function Card({letter, fresh}) {
  const ref = useRef(), [play, setPlay] = useState(false), sg = letter.song && parseSong(letter.song);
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
    sg && (play ? h("iframe", {className:"embed" + (sg.yt ? " yt" : ""), src:sg.src, title:"Song for " + letter.name, allow:"autoplay; encrypted-media", loading:"lazy"})
      : h("button", {className:"song", onClick:() => setPlay(true)}, "♪ Play the song")),
    h("span", {className:"tag"}, letter.feeling)));
}

function Composer({open, draft, setDraft, onPost, onClose}) {
  const ref = useRef(), lock = useRef(false);
  const [review, setReview] = useState(false);
  const [errors, setErrors] = useState({});
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) { lock.current = false; setReview(false); setErrors({}); d.showModal(); }
    if (!open && d.open) d.close();
  }, [open]);
  const set = k => e => setDraft({...draft, [k]: e.target.value});
  async function pick(e) {
    const f = e.target.files[0]; if (!f) return;
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return setErrors(x => ({...x, pic:"Please choose a JPG, PNG or WebP photo."}));
    try {
      const b = await shrink(f), url = await new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(b); });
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
  function post() {
    if (lock.current) return;
    lock.current = true;
    onPost({id:crypto.randomUUID ? crypto.randomUUID() : "mine-" + Date.now(), name:draft.name.trim(), feeling:draft.feeling, message:draft.message.trim(), photo:draft.pic ? draft.pic.url : undefined, song:draft.song.trim() || undefined, _blob:draft.pic ? draft.pic.blob : undefined});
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
            h("button", {type:"button", className:"btn", onClick:post}, "Post letter")))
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
          h("button", {className:"btn", type:"submit"}, "Review my letter")));
}

function App() {
  const [mine, setMine] = useState(loadMine);
  const [remote, setRemote] = useState([]);
  useEffect(() => {
    if (!live) return;
    fetch(C.supabaseUrl + "/rest/v1/letters?select=id,name,feeling,message,photo_path,song_url&status=eq.approved&order=created_at.desc&limit=500", {headers:hdr})
      .then(r => r.ok ? r.json() : []).then(d => Array.isArray(d) && setRemote(d.map(fixRemote).filter(l => l && typeof l.name === "string" && typeof l.message === "string" && FEELINGS.includes(l.feeling)))).catch(() => {});
  }, []);
  const [q, setQ] = useState("");
  const [feeling, setFeeling] = useState("");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({name:"",feeling:"",message:"",song:"",pic:null});
  const [fresh, setFresh] = useState("");
  const [status, setStatus] = useState("");
  const opener = useRef(null);
  const all = useMemo(() => { const ids = new Set(remote.map(l => l.id)); return [...mine.filter(l => !ids.has(l.id)), ...remote, ...window.DDK_LETTERS]; }, [mine, remote]);
  const needle = q.trim().toLocaleLowerCase();
  const shown = all.filter(l => (!feeling || l.feeling === feeling) && (!needle || (l.name + "\n" + l.message).toLocaleLowerCase().includes(needle)));
  const write = e => { opener.current = e.currentTarget; setStatus(""); setOpen(true); };
  const close = () => { setOpen(false); setTimeout(() => opener.current && opener.current.focus({preventScroll:true})); };
  const reset = () => { setQ(""); setFeeling(""); };
  function post(letter) {
    const next = [{...letter, _blob:undefined}, ...mine];
    let saved = true;
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) { saved = false; }
    opener.current = null;
    setMine(next); reset(); setOpen(false); setFresh(letter.id);
    setDraft({name:"",feeling:"",message:"",song:"",pic:null});
    if (live) {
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
      })();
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
  return h(Fragment, null,
    h(Petals),
    flight ? h("div", {key:flight, className:"flight", "aria-hidden":true}, "💌") : null,
    h("button", {className:"motion", "aria-pressed":still, onClick:() => setStill(!still)}, still ? "Play motion" : "Pause motion"),
    h("header", {className:"bar"},
      h("a", {href:"#top", className:"brand"}, "Dil De Khat ", h("span", {lang:"pa"}, "/ ਦਿਲ ਦੇ ਖ਼ਤ")),
      h("nav", null, h("a", {href:"#letters"}, "Read letters"), h("button", {className:"btn", onClick:write}, "Write a letter"))),
    h("main", {id:"top"},
      h("section", {className:"hero"},
        h("div", null, h("h1", {"aria-label":"Some things are easier to leave in a letter."}, "Some things are easier to leave in a letter.".split(" ").map((t,i) => h(Fragment, {key:i}, h("span", {className:"word", "aria-hidden":true, style:{animationDelay:i*.12+"s"}}, t), " "))),
          h("p", null, "A collection of unsent words, from Punjab and beyond.")),
        h(Stamp)),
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
          ? h("ul", {className:"grid"}, shown.map(l => h(Card, {key:l.id, letter:l, fresh:l.id === fresh})))
          : h("div", {className:"empty"}, h("h2", null, "No letter found in this box."),
              h("p", null, "Try another name or a shorter word. Or the letter you’re looking for may be yours to write."),
              h("button", {className:"btn ghost", onClick:reset}, "Show all letters"))),
      h("section", {className:"about"},
        h("h2", null, "About this box"),
        h("p", null, "Some words arrive late, and some never leave. Dil De Khat keeps them in one place, addressed only by first name."),
        h("p", {className:"note"}, "The opening 150 letters are fictional, written for this project. " + (live ? (mod ? "Letters you post are reviewed before they join the archive." : "Letters you post join the shared archive.") : "Letters you post stay in your own browser.") + "")),
      h("section", {className:"invite"},
        h("h2", null, "Is there something you never said?"),
        h("button", {className:"btn", onClick:write}, "Write a letter"))),
    h("footer", null, "Dil De Khat · ", h("span", {lang:"pa"}, "ਦਿਲ ਦੇ ਖ਼ਤ"), creator && h("div", null, "Made by " + creator)),
    h("div", {className:"toast" + (status ? " on" : ""), role:"status"}, status),
    h(Composer, {open, draft, setDraft, onPost:post, onClose:close}));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));