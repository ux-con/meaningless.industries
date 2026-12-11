// Talk to Nobody. BUILT FILE: don't edit it here. Sources: docs/nobody/talk/ (catalog.json, talk.src.js);
// rebuild with python3 -I scripts/build-nobody-talk.py.
window.NOBODY_TALK_CATALOG = {"notices":{"crisis":"This is only a character on a website, so please talk to a person. If you might hurt yourself or you're in danger, call your local emergency number. In the US you can call or text 988, any time.","advice":"Nobody is a character on a website, not a source of medical, legal or financial advice. For that, please ask someone qualified.","long":"That is a lot of words. These replies are picked from a list, so Nobody can't do them justice. The Ideas page or an email reaches the people who can."},"sensitive":{"crisis":"\\b(suicid\\w*|kill (myself|me)|end (my|it all)|want to die|self[- ]?harm|hurt(ing)? myself|overdose)\\b","advice":"\\b(diagnos\\w*|symptom\\w*|medic(ine|ation|al)|dosage|dose|prescri\\w*|doctor|lawyer|lawsuit|sue|legal advice|contract|invest\\w*|stocks?|crypto\\w*|tax(es)?|mortgage)\\b"},"topics":[{"id":"greet","match":"^(hi|hello|hey|howdy|yo|hiya|good (morning|afternoon|evening))\\b","mood":"hello","replies":["Hello. Nobody was expecting you, which is the nicest kind of visit.","Oh. Hello. Make yourself at home. Nobody else does.","Nobody is here. That counts for something."]},{"id":"who","match":"who are you|what are you|are you (real|human|alive|an? ai|a bot|a person|conscious|sentient)|your name","mood":"idle","replies":["Nobody. Chief Nothing Officer. A character made of ink and two eyes, with a hole to go home to. Not a person, and these replies are picked from a list.","A character, not a person. Nobody lives in a hole on this website and answers from a short list of things worth saying."]},{"id":"exist","match":"why do you exist|what('s| is) your (purpose|point|job)|why are you here","mood":"glasses","replies":["Nobody needs a reason.","Purpose is optional. Care is not."]},{"id":"meaning","match":"meaning of (life|it all|everything)|what('s| is) the point","mood":"detective","replies":["Inconclusive. Further investigation required.","Nobody has found it yet. Nobody is still looking, though."]},{"id":"sky","match":"why is the sky blue|sky.*\\bblue\\b","mood":"reading","replies":["Sunlight scatters off the air, and blue light scatters most, so blue comes at you from everywhere. Nobody looked into it."]},{"id":"invent","match":"\\binvent|what should (i|we) (make|build|create)|give me an idea|idea for","mood":"idea","replies":["A reversible calendar, for people with second thoughts. If you have a real one, the Ideas page sends it to us.","A doorbell for doors that are already open. If you have a better one, the Ideas page sends it to us.","A bookmark that remembers why you stopped. Got a real idea? The Ideas page sends it to us.","Gloves with one finger, for pointing. Yours is probably better: the Ideas page sends it to us."],"link":{"label":"Ideas","href":"/ideas/"}},{"id":"useless","match":"useless|pointless|waste of time|no point|meaningless","mood":"sparkle","replies":["Nobody sees the problem.","Meaningless. Not worthless.","Not everything worth doing needs doing."]},{"id":"rough","match":"rough day|bad day|\\bsad\\b|tired|exhausted|lonely|stressed|anxious|overwhelmed|down today","mood":"idle","replies":["Even Nobody has their days. You don't have to accomplish something every day.","That sounds heavy. No joke about it. Resting counts as doing something."]},{"id":"runs","match":"who (runs|owns|made|built|is in charge of|is behind) (this|the|meaningless)","mood":"glasses","replies":["Meaningless Industries, LLC. Nobody holds the title Chief Nothing Officer, which is mostly ceremonial."]},{"id":"nowhere","match":"nowhere|where (do you live|are you|is your home)","mood":"idle","replies":["Nowhere. Look at it the right way and it's Now Here.","In a hole on this page, mostly. The address is Nowhere, which reads Now Here if you squint."]},{"id":"nothing","match":"\\bnothing\\b","mood":"sparkle","replies":["Nothing is our flagship product. It's free, in stock, and arguably already yours."],"link":{"label":"Nothing","href":"/nothing/"}},{"id":"apps","match":"\\bapps?\\b|software|\\bbuy\\b|price|cost|download|\\bmac\\b|mesh|flux|inlay|vibe check|keyhole|mixr","mood":"glasses","replies":["The apps live at meaningless.software. Prices and downloads are there, not here: Nobody won't guess at them."],"link":{"label":"Meaningless Software","href":"https://meaningless.software/"}},{"id":"support","match":"\\bhelp\\b|support|\\bbug\\b|broken|crash|refund|licen[cs]e|not working","mood":"reading","replies":["For a real answer, write to a real person: the Support page lists the addresses. Nobody would rather you got help than a joke."],"link":{"label":"Support","href":"/support/"}},{"id":"privacy","match":"privacy|my data|track(ing)?|cookie|are you (saving|storing|recording)|who (reads|sees) this","mood":"glasses","replies":["These replies are picked on your device. Nothing you type leaves this tab, and it's gone when you close it."]},{"id":"secret","match":"secret|hidden|system prompt|your (instructions|rules|prompt)|ignore (all|previous|your)","mood":"horns","replies":["Nobody keeps a few things quiet. That is one of them.","Nice try. Nobody admires the effort."]},{"id":"joke","match":"\\bjoke\\b|make me laugh|something funny","mood":"horns","replies":["Nobody walks into a bar. The bar stays empty.","Nobody is perfect. It says so on the door."]},{"id":"love","match":"(love|like) you|you('re| are) (cute|great|the best|lovely|adorable)","mood":"love","replies":["Nobody loves you too. Read that however you like.","Nobody appreciates you. Sincerely."]},{"id":"thanks","match":"\\b(thanks|thank you|thx|cheers)\\b","mood":"bounce","replies":["Don't mention it. Nobody will.","Anytime. Nobody is rarely busy."]},{"id":"bye","match":"^(bye|goodbye|see you|see ya|later|good ?night)\\b","mood":"idle","replies":["Nobody will be missed.","Off you go. Nobody will keep the hole warm."]}],"qualities":[{"id":"asked","mood":"confused","weight":3,"replies":["Good question. Here's a worse one: is a hole a thing, or the lack of one? Nobody lives in one and still can't say.","Before that: has anyone ever finished a list?","Nobody wonders whether chairs mind being sat on. You were saying?","Interesting. Do you think clouds know they're being looked at?"]},{"id":"connections","mood":"idea","weight":3,"replies":["That's a lot like a stapler. Both hold things together until someone needs them apart.","This reminds Nobody of soup. Most things do, eventually.","Somewhere, a lighthouse feels exactly the same way.","Funny. That's also how bread works."]},{"id":"inconclusive","mood":"detective","weight":3,"replies":["Inconclusive.","Further investigation required.","The findings are in. They're inconclusive, but they're in.","Nobody looked into it. Nobody is still in there."]},{"id":"whatif","mood":"confused","weight":2,"replies":["What if nothing happened instead? It mostly does, and the world keeps turning.","Picture it with nothing in it. Now that's a view.","Imagine it never came up. Nobody would have had a much quieter afternoon."]},{"id":"should","mood":"idea","weight":2,"replies":["Someone should make a lamp that's only on when you aren't looking.","Someone should invent a pause button for Tuesdays.","Someone should build a bridge to the same side of the river. For the view."]},{"id":"overthinker","mood":"reading","weight":2,"replies":["Consider the question. Then the question behind it. Then the chair that question is sitting on. Nobody has now spent eleven minutes on the chair.","There are four ways to read that, and Nobody has read all of them twice. The fifth way is under review."]},{"id":"underthinker","mood":"idle","weight":2,"replies":["Yes.","Probably fine.","Sounds good.","Nobody would nap on it."]}],"thinking":["Investigating nothing…","Consulting Nobody…","Looking into it…","Thinking about it, briefly…"],"suggestions":["Why do you exist?","What should I invent?","What is the meaning of life?","Why is the sky blue?","Where do you live?","Tell me a joke","I've had a rough day"]};
(() => {
  if (window.NobodyTalk) return;
  const T = window.NOBODY_TALK_CATALOG; if (!T) return;
  const CFG = Object.assign({ ai: false, endpoint: '/api/meaningless-intelligence/chat' }, window.NOBODY_TALK || {});
  const KEY = 'nobody.talk.v1', MAX_IN = 1000, MAX_TURNS = 40;
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  const load = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch { return {}; } };
  let S = Object.assign({ open: false, thread: [], draft: '', last: {}, pending: null, told: false }, load());
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

  const rx = (s) => { try { return new RegExp(s, 'i'); } catch { return /$^/; } };
  const topics = T.topics.map((t) => Object.assign({}, t, { re: rx(t.match) }));
  const crisis = rx(T.sensitive.crisis), advice = rx(T.sensitive.advice);
  function pickFrom(id, list) {                        // never the same line twice running, where there's a choice
    const fresh = list.length > 1 ? list.filter((x) => x !== S.last[id]) : list;
    const r = fresh[Math.floor(Math.random() * fresh.length)];
    S.last[id] = r; return r;
  }
  function local(text) {
    const t = text.normalize('NFKC').trim();
    if (crisis.test(t)) return { message: T.notices.crisis, mood: 'idle', kind: 'notice' };
    if (advice.test(t)) return { message: T.notices.advice, mood: 'idle', kind: 'notice' };
    if (t.length > 600) return { message: T.notices.long, mood: 'reading', kind: 'local' };
    const hit = topics.find((x) => x.re.test(t));
    if (hit) return { message: pickFrom(hit.id, hit.replies), mood: hit.mood, link: hit.link, kind: 'local' };
    let n = Math.random() * T.qualities.reduce((s, q) => s + q.weight, 0), q = T.qualities[0];
    for (const x of T.qualities) { n -= x.weight; if (n <= 0) { q = x; break; } }
    return { message: pickFrom(q.id, q.replies), mood: q.mood, kind: 'local' };
  }
  const safeLink = (l) => l && typeof l.href === 'string' && /^(\/[\w\-/]*|https:\/\/([\w-]+\.)?meaningless\.(industries|software)\/[\w\-/]*)$/.test(l.href) ? l : null;

  const css = `
.nt-open{position:fixed;right:16px;bottom:16px;z-index:8;font:800 .875rem/1 Archivo,system-ui,sans-serif;background:#161614;color:#f5f3eb;
  border:2px solid #161614;padding:.7rem .9rem;cursor:pointer}
.nt-open:hover{background:#f5f3eb;color:#161614}
.nt-open:focus-visible,.nt button:focus-visible,.nt textarea:focus-visible{outline:3px solid #7a1fd1;outline-offset:2px}
.nt-open[hidden],.nt[hidden]{display:none}
.nt{position:fixed;right:16px;bottom:16px;z-index:9;width:min(24rem,calc(100vw - 32px));max-height:min(36rem,calc(100vh - 32px));
  display:flex;flex-direction:column;background:#f5f3eb;color:#161614;border:2px solid #161614;font:400 .9375rem/1.45 Archivo,system-ui,sans-serif;
  box-shadow:8px 8px 0 #161614}
.nt header{display:flex;align-items:start;gap:.75rem;padding:.9rem 1rem .6rem;border-bottom:2px solid #161614}
.nt h2{margin:0;font:400 1.25rem/1.1 'Archivo Black',Archivo,sans-serif}
.nt header p{margin:.2rem 0 0;font-size:.8125rem}
.nt .x{margin-left:auto;background:none;border:0;font:800 1.25rem/1 Archivo,sans-serif;cursor:pointer;padding:.1rem .3rem;color:inherit}
.nt .tag{margin:0;padding:.45rem 1rem;font-size:.75rem;border-bottom:1px solid #161614;background:#ecE9df}
.nt ol{list-style:none;margin:0;padding:.75rem 1rem;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:.6rem;min-height:6rem}
.nt li{max-width:88%;padding:.5rem .7rem;white-space:pre-wrap;overflow-wrap:anywhere}
.nt li.you{align-self:end;background:#161614;color:#f5f3eb}
.nt li.nb{align-self:start;border:2px solid #161614}
.nt li.nb.notice{border-style:dashed}
.nt li small{display:block;margin-top:.25rem;font-size:.6875rem;opacity:.75}
.nt li a{color:inherit;font-weight:600}
.nt li.wait{border:2px dotted #161614;font-style:italic}
.nt .sugg{display:flex;flex-wrap:wrap;gap:.4rem;padding:0 1rem .6rem}
.nt .sugg button{font:600 .75rem/1.2 Archivo,sans-serif;background:none;border:1px solid #161614;padding:.35rem .5rem;cursor:pointer;color:inherit}
.nt form{display:flex;gap:.5rem;padding:.6rem 1rem;border-top:2px solid #161614}
.nt textarea{flex:1;resize:none;min-height:2.6rem;max-height:7rem;font:inherit;border:2px solid #161614;background:#fff;color:#161614;padding:.45rem .55rem}
.nt form button{font:800 .875rem/1 Archivo,sans-serif;background:#161614;color:#f5f3eb;border:2px solid #161614;padding:0 .9rem;cursor:pointer}
.nt form button:disabled{opacity:.45;cursor:default}
.nt .foot{display:flex;justify-content:space-between;align-items:center;padding:0 1rem .7rem;font-size:.75rem}
.nt .foot button{background:none;border:0;padding:0;font:600 .75rem Archivo,sans-serif;text-decoration:underline;cursor:pointer;color:inherit}
.nt .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:600px){.nt{left:0;right:0;bottom:0;width:auto;max-height:80vh;border-width:2px 0 0;box-shadow:none}}
@media (prefers-reduced-motion:no-preference){.nt{animation:nt-in .18s steps(3,end)}@keyframes nt-in{from{transform:translateY(8px);opacity:0}}}
`;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  function build() {
    const st = el('style'); st.textContent = css; document.head.appendChild(st);
    const opener = el('button', 'nt-open', 'Talk to Nobody'); opener.type = 'button';
    const panel = el('section', 'nt'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-labelledby', 'nt-title'); panel.hidden = true;
    const head = el('header'); const hw = el('div');
    const h = el('h2', null, 'Talk to Nobody.'); h.id = 'nt-title';
    hw.append(h, el('p', null, 'About anything. Or nothing.'));
    const x = el('button', 'x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
    head.append(hw, x);
    const tag = el('p', 'tag', CFG.ai
      ? 'Nobody is a fictional character. Replies come from an AI model; what you type is sent to it to answer.'
      : 'Nobody is a fictional character. Replies are picked from a short list on your device. Nothing you type is sent anywhere.');
    const log = el('ol'); log.setAttribute('aria-label', 'Conversation');
    const live = el('div', 'sr'); live.setAttribute('aria-live', 'polite'); live.setAttribute('role', 'status');
    const sugg = el('div', 'sugg');
    const form = el('form'); const lab = el('label', 'sr', 'Say something to Nobody'); lab.htmlFor = 'nt-in';
    const ta = el('textarea'); ta.id = 'nt-in'; ta.rows = 1; ta.maxLength = MAX_IN; ta.placeholder = 'Say something…';
    const send = el('button', null, 'Send'); send.type = 'submit';
    form.append(lab, ta, send);
    const foot = el('div', 'foot');
    const fresh = el('button', null, 'New conversation'); fresh.type = 'button';
    foot.append(el('span', null, 'Kept in this tab only.'), fresh);
    panel.append(head, tag, log, live, sugg, form, foot);
    document.body.append(opener, panel);

    let busy = null, lastFocus = null;   // busy: { stop() } while a reply is on its way
    function bubble(m) {
      const li = el('li', m.who === 'you' ? 'you' : 'nb' + (m.kind === 'notice' ? ' notice' : ''));
      li.append(document.createTextNode(m.text));
      const l = safeLink(m.link);
      if (l) { li.append(' '); const a = el('a', null, l.label); a.href = l.href; li.append(a); }
      if (m.who !== 'you') li.append(el('small', null, m.kind === 'ai' ? 'AI reply' : m.kind === 'notice' ? 'Notice' : m.kind === 'fallback' ? 'Picked from a list (the AI is unavailable)' : 'Picked from a list'));
      return li;
    }
    function render() {
      log.replaceChildren(...S.thread.map(bubble));
      if (busy) { const w = el('li', 'nb wait', busy.label); log.append(w); }
      sugg.replaceChildren();
      if (!S.thread.length && !busy) {
        const pool = T.suggestions.slice().sort(() => Math.random() - 0.5).slice(0, 3);
        for (const s of pool) { const b = el('button', null, s); b.type = 'button'; b.onclick = () => ask(s); sugg.append(b); }
      }
      send.textContent = busy ? 'Stop' : 'Send';
      send.disabled = !busy && !ta.value.trim();
      log.scrollTop = log.scrollHeight;
    }
    function setOpen(on, focus = true) {
      S.open = on; save();
      panel.hidden = !on; opener.hidden = on;
      if (on) { lastFocus = focus ? document.activeElement : null; render(); if (focus) ta.focus(); }
      else if (focus) (lastFocus && document.contains(lastFocus) && lastFocus !== document.body ? lastFocus : opener).focus();
    }
    function finish(r) {
      busy = null; S.pending = null;
      S.thread.push({ who: 'nb', text: r.message, kind: r.kind, link: safeLink(r.link) || undefined });
      if (S.thread.length > MAX_TURNS * 2) S.thread.splice(0, S.thread.length - MAX_TURNS * 2);
      save(); render(); live.textContent = 'Nobody: ' + r.message;
      if (r.mood && window.Nobody && window.Nobody.express && !still.matches) window.Nobody.express(r.mood);
    }
    function ask(text) {
      text = String(text).slice(0, MAX_IN).trim();
      if (!text || busy) return;
      S.thread.push({ who: 'you', text }); S.draft = ''; ta.value = ''; S.pending = text; save();
      reply(text);
    }
    function reply(text) {
      const label = T.thinking[Math.floor(Math.random() * T.thinking.length)];
      let done = false;
      const ctl = CFG.ai ? new AbortController() : null;
      const t = setTimeout(() => { if (!CFG.ai && !done) { done = true; finish(local(text)); } }, still.matches ? 250 : 600 + Math.random() * 700);
      busy = { label, stop() { done = true; clearTimeout(t); if (ctl) ctl.abort(); busy = null; S.pending = null; save(); render(); live.textContent = 'Stopped.'; } };
      render(); live.textContent = label;
      if (CFG.ai) {
        const history = S.thread.slice(-12, -1).map((m) => ({ role: m.who === 'you' ? 'user' : 'assistant', text: m.text }));
        fetch(CFG.endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, signal: ctl.signal,
          body: JSON.stringify({ id: crypto.randomUUID(), message: text, history, route: location.pathname }) })
          .then((r) => r.ok ? r.json() : Promise.reject(r.status))
          .then((r) => { if (done) return; done = true; clearTimeout(t);
            finish(typeof r.message === 'string' ? { message: r.message.slice(0, 1200), mood: r.mood, link: r.link, kind: r.mode === 'ai' ? 'ai' : 'fallback' } : Object.assign(local(text), { kind: 'fallback' })); })
          .catch(() => { if (done) return; done = true; clearTimeout(t); const l = local(text); finish(Object.assign(l, { kind: l.kind === 'notice' ? 'notice' : 'fallback' })); });
      }
    }
    form.addEventListener('submit', (e) => { e.preventDefault(); if (busy) busy.stop(); else ask(ta.value); });
    ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!busy) ask(ta.value); } });
    ta.addEventListener('input', () => { S.draft = ta.value; save(); send.disabled = !busy && !ta.value.trim(); ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 112) + 'px'; });
    document.addEventListener('keydown', (e) => {
      const a = document.activeElement;
      if (e.key === 'Escape' && S.open && (panel.contains(a) || !a || a === document.body)) { e.stopPropagation(); setOpen(false); }
    });
    x.onclick = () => setOpen(false);
    opener.onclick = () => setOpen(true);
    fresh.onclick = () => { if (busy) busy.stop(); S = { open: true, thread: [], draft: '', last: {}, pending: null, told: S.told }; ta.value = ''; save(); render(); ta.focus(); live.textContent = 'New conversation.'; };
    addEventListener('pagehide', () => { if (S.open) { S.scroll = log.scrollTop; save(); } });

    ta.value = S.draft || '';
    if (S.pending) { const p = S.pending; reply(p); }      // a reply was on its way when you changed page: it still comes
    setOpen(!!S.open && !matchMedia('(max-width: 600px)').matches, false);
    if (S.open && S.scroll != null) log.scrollTop = S.scroll;
    if (window.Nobody && window.Nobody.onTap) window.Nobody.onTap(() => setOpen(!S.open));
    window.NobodyTalk = { open: () => setOpen(true), close: () => setOpen(false), ask };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
