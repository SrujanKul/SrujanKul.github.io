/* Builds the page from data/site.js and data/projects.js.
   You should not need to edit this file to change content. */
{
  // Same ?v= tag as this script in index.html, so diagrams refresh after an update too.
  const VER = ((document.currentScript && document.currentScript.src) || "").split("?v=")[1] || "";
  const S = window.SITE || {};
  const AREAS = window.AREAS || {};
  const P = (window.PROJECTS || []).filter(p => p && p.id && !p.hidden && (S.showDrafts || !p.draft));
  const J = (window.JOURNEY || []).filter(j => j && !j.hidden && (S.showDrafts || !j.draft));
  const SK = window.SKILLS || [];
  const draft = !!S.showDrafts;
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = id => document.getElementById(id);
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // **bold**, !!bold in accent colour!!  (applied after escaping)
  const rich = t => esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/!!(.+?)!!/g, '<strong class="hl">$1</strong>')
    .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>").replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>");
  const url = u => { const s = String(u || "").trim(); return /^javascript:/i.test(s) ? "#" : s; };
  const area = k => AREAS[k] || { name: "", color: "#888" };
  const todo = (items, title) => draft && items && items.length
    ? `<div class="todo"><b>${esc(title || "To add (visible in draft mode only)")}</b><ul>${items.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>` : "";
  const label = p => `<span class="label"><span class="area-chip">${esc(area(p.area).name)}</span>${p.label ? `<span>${esc(p.label)}</span>` : ""}</span>`;

  /* ---------- links ---------- */
  const links = [];
  // brand marks for the intro links (LinkedIn and GitHub marks from Simple Icons, CC0)
  const BRAND = {
    linkedin: `<svg class="pi pi-in" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    github: `<svg class="pi pi-gh" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
    mail: `<svg class="pi pi-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3.5 6.5l8.5 7 8.5-7"/></svg>`,
    instagram: `<svg class="pi pi-ig" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" stroke="none"/></svg>`,
    facebook: `<svg class="pi pi-fb" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`
  };
  // small marks in front of each email and phone label (set with logo: in site.js)
  const ENTRY_LOGO = {
    paw: `<img src="assets/img/clemson-paw.png" alt="" width="18" height="17">`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.2-3.8 4.2-5.8 7.5-5.8s6.3 2 7.5 5.8"/></svg>`,
    "flag-us": `<svg class="flag" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#fff"/>${[0, 2, 4, 6, 8, 10, 12].map(k => `<rect y="${(k * 16 / 13).toFixed(2)}" width="24" height="${(16 / 13).toFixed(2)}" fill="#b22234"/>`).join("")}<rect width="10.4" height="8.6" fill="#3c3b6e"/><rect width="24" height="16" fill="none" stroke="rgba(0,0,0,.18)"/></svg>`,
    "flag-in": `<svg class="flag" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.34" fill="#ff9933"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.66" width="24" height="5.34" fill="#138808"/><circle cx="12" cy="8" r="2.1" fill="none" stroke="#000080" stroke-width=".8"/><rect width="24" height="16" fill="none" stroke="rgba(0,0,0,.18)"/></svg>`
  };
  const entry = (href, e) => `<a class="c-entry" href="${esc(href)}" style="--tc:${esc(e.color || "var(--cc)")}">${e.label ? `<small class="c-tag">${ENTRY_LOGO[e.logo] ? `<span class="c-logo">${ENTRY_LOGO[e.logo]}</span>` : ""}${esc(e.label)}</small>` : ""}<span class="c-val">${esc(e.value)}</span></a>`;
  if (S.linkedin) links.push(`<a class="pill" href="${esc(url(S.linkedin))}" target="_blank" rel="noopener">${BRAND.linkedin}LinkedIn ↗</a>`);
  if (S.github) links.push(`<a class="pill" href="${esc(url(S.github))}" target="_blank" rel="noopener">${BRAND.github}GitHub ↗</a>`);
  if (S.email) links.push(`<a class="pill" href="mailto:${esc(S.email)}">${BRAND.mail}${esc(S.email)}</a>`);
  if (S.resume) links.push(`<a class="pill solid" href="${esc(url(S.resume))}" target="_blank" rel="noopener">Résumé</a>`);
  if (S.resume) $("nav-resume").innerHTML = `<a href="${esc(url(S.resume))}" target="_blank" rel="noopener">Résumé</a>`;

  /* ---------- about ---------- */
  document.title = S.siteTitle || S.name || "Portfolio";
  $("brand").textContent = S.name || "";
  $("name").textContent = S.name || "";
  $("tagline").innerHTML = rich(S.tagline || "");
  const ICONS = {
    racecar: `<g class="a-car" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M2.5 15.5h2.7M9.8 15.5h4.9M19.3 15.5h2.2v-2l-4-1.5-2-2.6h-3l-1.5 2.6H6.5l-2-2.2H2.5v3.7"/><circle cx="7.5" cy="16" r="2.3"/><circle cx="17" cy="16" r="2.3"/><path d="M1.5 8.5h3.5"/></g>`,
    soccer: `<g class="a-spin" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.6l3.4 2.5-1.3 4h-4.2l-1.3-4z"/><path d="M12 7.6V3.2M15.4 10.1l4.2-1.5M14.1 14.1l2.6 3.6M9.9 14.1l-2.6 3.6M8.6 10.1L4.4 8.6"/></g>`,
    football: `<g class="a-throw" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3.8 20.2c-.9-4.6.9-9.7 4.6-12.9 3.6-3.2 8.6-4.3 11.8-3.5.9 4.6-.9 9.7-4.6 12.9-3.6 3.2-8.6 4.3-11.8 3.5z"/><path d="M8.6 15.4l6.8-6.8M9.6 12.6l1.8 1.8M11.4 10.8l1.8 1.8M13.2 9l1.8 1.8"/></g>`,
    plane: `<g class="a-fly" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M21 3.5L2.8 10.6l6.7 2.6L12.2 20l3-6.6L21 3.5z"/><path d="M9.5 13.2L21 3.5"/></g>`,
    mountain: `<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 20l6.6-10.6 4 6.1 2.2-3.2L22 20z"/><circle class="a-sun" cx="17.5" cy="5.8" r="2.2"/></g>`
  };
  const ICON_COL = { racecar: "#e03131", soccer: "#0e8a7d", football: "#b5651d", plane: "#1c7ed6", mountain: "#f08c00" };
  const ints = (S.interests || []).map(t => typeof t === "string" ? { label: t } : t);
  const TIGERS = `<img class="paw-inline" src="assets/img/clemson-paw.png" alt="Clemson paw" width="22" height="21">`;
  const HL = S.highlights || [];
  $("highlights").innerHTML = HL.length ? `<p class="rs-h">${esc(S.highlightsTitle || "Selected results")}</p>${HL.map(x => `<a class="rs" href="#${esc(x.project)}" style="--rc:${esc(x.color || "var(--accent)")}"><b>${esc(x.value)}</b><span>${rich(x.label)}</span></a>`).join("")}` : "";
  if (!HL.length) $("highlights").hidden = true;
  $("about-body").innerHTML = (S.about || []).map(t => `<p>${rich(t).replace(/([^\s>]+)<\/strong>\u00a0\{go-tigers\}/, `<span class="nw">$1\u00a0${TIGERS}</span></strong>`).replace("{go-tigers}", TIGERS)}</p>`).join("");
  // facts box and "open to" line sit in the second row, next to the achievements box
  $("about-facts").innerHTML = (S.facts && S.facts.length ? `<dl class="facts">${S.facts.map(f => `<div><dt><span aria-hidden="true">${esc(f.icon || "")}</span>${esc(f.k)}</dt><dd>${esc(f.v)}${f.sub ? `<small>${esc(f.sub)}</small>` : ""}</dd></div>`).join("")}</dl>` : "")
    + (S.openTo ? `<p class="open-to"><span class="pulse" aria-hidden="true"></span>${esc(S.openTo)}</p>` : "")
  ;
  // small symbols for the Toolbox row, drawn in each tool's colours (not the official logos)
  const TOOL = {
    python: ["#3776ab", `<path fill="#3776ab" d="M11.9 2.5c-4.6 0-4.3 2-4.3 2v2.1h4.4v.6H5.8S3 6.9 3 11.6s2.4 4.5 2.4 4.5h1.5v-2.2s-.1-2.4 2.4-2.4h4.2s2.3 0 2.3-2.2V5.2s.4-2.7-3.9-2.7zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"/><path fill="#f2b705" d="M12.1 21.5c4.6 0 4.3-2 4.3-2v-2.1H12v-.6h6.2s2.8.3 2.8-4.4-2.4-4.5-2.4-4.5h-1.5v2.2s.1 2.4-2.4 2.4H10.5s-2.3 0-2.3 2.2v3.6s-.4 2.7 3.9 2.7zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"/>`],
    c: ["#3949ab", `<path fill="#3949ab" d="M12 2.3l8.4 4.85v9.7L12 21.7l-8.4-4.85v-9.7z"/><text x="12" y="16.2" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff" font-family="Source Sans 3,sans-serif">C</text>`],
    matlab: ["#e16737", `<path fill="#f4a13a" d="M2.5 15.6l5.6-3.1 2.6 1.6-2.7 3z"/><path fill="#e16737" d="M8.1 12.5l2.6 1.6 4.1-9.7c1.1 2.6 3.6 9.2 6.7 10.7-2.5.5-4.4 2.6-5.4 5.6-1.9-1.4-3.4-3.3-4.6-5.7z"/><path fill="#b8461c" d="M14.8 4.4c1.1 2.6 3.6 9.2 6.7 10.7-2.5.5-4.4 2.6-5.4 5.6.4-4.6-.2-11.4-1.3-16.3z"/>`],
    stateflow: ["#1c7ed6", `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="8.5" width="7" height="7" rx="2.2"/><rect x="14.5" y="8.5" width="7" height="7" rx="2.2"/><path d="M7 8.3c1.3-3 8.7-3 10 0M15.6 6.6l1.4 1.7 1.7-1.4"/><path d="M17 15.7c-1.3 3-8.7 3-10 0M8.4 17.4L7 15.7l-1.7 1.4"/></g>`],
    rust: ["#b7410e", `<g fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8.3" stroke-width="2.8" stroke-dasharray="2.1 2.25"/><circle cx="12" cy="12" r="6.4" stroke-width="1.6"/></g><text x="12" y="15.6" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor" font-family="Source Sans 3,sans-serif">R</text>`],
    carsim: ["#1971c2", `<g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15.5v-2.9l2.4-.7 2.4-3.6h7.4l3.1 3.6 2.4.6c.6.2 1 .7 1 1.4v1.6h-1.6M9.8 15.5h4.4M3 15.5h1.4"/><circle cx="7.2" cy="15.8" r="2.2"/><circle cx="16.8" cy="15.8" r="2.2"/><path d="M11 8.3v3.4"/></g>`],
    gtsuite: ["#c92a2a", `<g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.8" width="10" height="7.2" rx="1.6"/><path d="M7 5.6h10"/><circle cx="12" cy="6.4" r="0" /><path d="M12 10l-1.8 5.4"/><circle cx="11.6" cy="17.8" r="3.2"/><circle cx="11.6" cy="17.8" r=".9" fill="currentColor"/></g>`]
  };
  const tools = (S.toolbox || []).map(t => typeof t === "string" ? { label: t } : t);
  $("toolbox").innerHTML = tools.length ? `<div class="toolbox"><span>Toolbox</span><ul>${tools.map(t => { const ic = TOOL[t.icon];
    return `<li${ic ? ` style="--tc:${ic[0]}"` : ""}>${ic ? `<span class="ti"><svg viewBox="0 0 24 24" aria-hidden="true">${ic[1]}</svg></span>` : ""}${esc(t.label)}</li>`; }).join("")}</ul></div>` : "";
  $("interests").innerHTML = (ints.length ? `<div class="interests"><span>Outside work</span><ul>${ints.map(t => `<li style="--ic:${ICON_COL[t.icon] || "#9aa3af"}"${t.tip ? ` tabindex="0" aria-label="${esc(t.label)}: ${esc(t.tip)}"` : ""}>${ICONS[t.icon] ? `<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[t.icon]}</svg></span>` : ""}${esc(t.label)}${t.tip ? `<span class="tip" role="tooltip"><img src="assets/img/clemson-paw.png" alt="" width="22" height="21">${esc(t.tip)}</span>` : ""}</li>`).join("")}</ul></div>` : "");
  $("links").innerHTML = links.join("");
  if (S.headshot) $("photo").src = S.headshot; else $("photo").closest("figure").remove();

  /* ---------- experience timeline ---------- */
  const stopHtml = (j, i) => {
    const proj = j.project && P.find(p => p.id === j.project);
    const hasMore = (j.details && j.details.length) || (j.extras && j.extras.length) || (j.image && !j.pinImage) || j.roles || proj;
    const tfig = () => `<figure class="t-fig"><button type="button" data-src="${esc(j.image)}" data-cap="${esc(j.imageCaption || "")}" aria-label="Enlarge photo: ${esc(j.imageAlt || "")}"><img src="${esc(j.image)}" alt="${esc(j.imageAlt || "")}" loading="lazy"></button>${j.imageCaption ? `<figcaption>${esc(j.imageCaption)}</figcaption>` : ""}</figure>`;
    const now = /present|expected/i.test(j.when || "");
    const logo = j.logo
      ? `<span class="logo-tile${j.logoDark ? " dark" : ""}"><img src="${esc(j.logo)}" alt="${esc(j.org)} logo" loading="lazy"></span>`
      : `<span class="logo-tile mono" aria-hidden="true">${esc((j.org || "?").trim()[0])}</span>`;
    return `<li class="tl${now ? " now" : ""}"${j.id ? ` id="exp-${esc(j.id)}"` : ""} style="--c:${esc(j.color || "#9aa3af")}">
      <p class="tl-when">${esc(j.when)}</p>
      <article class="tl-card">
      <div class="tl-head">${logo}
        <div><p class="tl-when-m">${esc(j.when)}</p>
          <div class="tl-title"><h3>${esc(j.title)}</h3>${j.gpa ? `<span class="gpa">${esc(j.gpa)}</span>` : ""}</div>
          <p class="org">${esc(j.org)}${j.location ? `<span class="loc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.6" fill="currentColor"/></svg>${esc(j.location)}</span>` : ""}</p>
          ${j.brief ? `<p class="brief">${esc(j.brief)}</p>` : ""}
          ${j.tags && j.tags.length ? `<ul class="mini-tags">${j.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}</div>
        ${hasMore ? `<button class="toggle" type="button" aria-expanded="false" aria-controls="stop-${i}">Read more <i aria-hidden="true"></i></button>` : ""}
      </div>
      ${j.pinned && j.pinned.length ? `<div class="pinned"><ul>${j.pinned.map(d => `<li>${esc(d)}</li>`).join("")}</ul>${j.pinImage && j.image ? tfig() : ""}</div>` : ""}
      ${hasMore ? `<div class="stop-body" id="stop-${i}" inert><div><div class="stop-inner">
        <div>
          ${j.roles ? `<div class="roles">${j.roles.map(r => `<div>${esc(r)}</div>`).join("")}</div>` : ""}
          ${j.details && j.details.length ? `<ul>${j.details.map(d => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
          ${j.extras && j.extras.length ? `<p class="x-h">Extra-curricular activities</p><ul>${j.extras.map(d => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
          ${proj ? `<a class="t-link" href="#${esc(proj.id)}">View project: ${esc(proj.title)} →</a>` : ""}
        </div>
        ${j.image && !j.pinImage ? tfig() : ""}
      </div></div></div>` : ""}
    </article></li>`;
  };
  // Experience on the left, education on the right (kind: "edu" in site.js)
  const tlCol = (kind, name, icon) => {
    const items = J.map((j, i) => [j, i]).filter(([j]) => (j.kind === "edu") === (kind === "edu"));
    return items.length ? `<div class="tl-col"><h3 class="tl-col-h"><span class="tl-col-i" aria-hidden="true">${icon}</span>${name}</h3>
      <ol class="tl-list">${items.map(([j, i]) => stopHtml(j, i)).join("")}</ol></div>` : "";
  };
  $("timeline").innerHTML = tlCol("exp", "Experience", '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>')
    + tlCol("edu", "Education", '<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v6"/></svg>');
  document.querySelectorAll(".t-fig img").forEach(im => {
    const drop = () => {
      const f = im.closest(".t-fig");
      if (draft) f.outerHTML = `<p class="todo-note">To add: photo at ${esc(im.getAttribute("src"))}</p>`; else f.remove();
    };
    if (im.complete && !im.naturalWidth) drop(); else im.addEventListener("error", drop);
  });
  $("timeline").addEventListener("click", e => {
    const b = e.target.closest(".toggle"); if (!b) return;
    const open = b.getAttribute("aria-expanded") !== "true", body = $(b.getAttribute("aria-controls"));
    b.setAttribute("aria-expanded", String(open)); body.classList.toggle("open", open); body.inert = !open;
    b.firstChild.textContent = open ? "Show less " : "Read more ";
  });

  /* ---------- beyond the lab photos ---------- */
  const life = S.life || [];
  if (life.length) {
    $("life-grid").innerHTML = life.map(l => `<figure class="life-item"><button type="button" class="zoom" data-src="${esc(l.src)}" data-cap="${esc(l.caption || "")}" aria-label="Enlarge photo: ${esc(l.caption || l.alt || "")}"><img src="${esc(l.src)}" alt="${esc(l.alt || "")}" loading="lazy"></button>${l.caption ? `<figcaption>${esc(l.caption)}</figcaption>` : ""}</figure>`).join("");
  } else $("life").remove();

  /* missing logo files: show a placeholder in draft mode, otherwise hide */
  for (const img of document.querySelectorAll(".logo-tile img")) {
    const fail = () => { const t = img.parentElement; t.classList.remove("dark"); if (draft) { t.classList.add("missing"); t.textContent = "Add logo"; t.title = img.getAttribute("src"); } else { t.classList.add("mono"); t.textContent = (img.alt || "?")[0]; } };
    if (img.complete && !img.naturalWidth) fail(); else img.addEventListener("error", fail);
  }

  /* ---------- engineering diagrams (inline SVG from assets/diagrams, assets/skills) ---------- */
  const DG = new Map(); let dgN = 0;
  const getSvg = src => { if (!DG.has(src)) DG.set(src, fetch(VER ? `${src}?v=${VER}` : src).then(r => r.ok ? r.text() : Promise.reject(r.status))); return DG.get(src); };
  const uniq = txt => {   // give every inlined copy its own ids (markers, gradients, labels)
    const k = "-" + (++dgN);
    for (const m of new Set([...txt.matchAll(/\sid="([^"]+)"/g)].map(x => x[1])))
      txt = txt.replace(new RegExp("\\b" + m.replace(/[-]/g, "\\-") + "\\b", "g"), m + k);
    return txt;
  };
  const dgIO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    const c = e.target._cycle; if (c) { c.visible = e.isIntersecting; c.run(); }
  }), { threshold: 0.3 }) : null;
  function setupModes(el, svg) {
    const modes = el.dataset.modes.split(","), bar = el.parentElement.querySelector(".dg-modes");
    const c = { i: Math.max(0, modes.indexOf(svg.dataset.mode)), timer: null, visible: !dgIO, user: false };
    const set = m => { svg.dataset.mode = m; if (bar) for (const b of bar.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b.dataset.m === m)); };
    c.run = () => { clearInterval(c.timer); c.timer = null;
      if (c.visible && !c.user && !reduce && el.isConnected) c.timer = setInterval(() => { c.i = (c.i + 1) % modes.length; set(modes[c.i]); }, 3200); };
    if (bar) bar.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; c.user = true; c.i = modes.indexOf(b.dataset.m); set(b.dataset.m); c.run(); });
    set(modes[c.i]); el._cycle = c; if (dgIO) dgIO.observe(el); c.run();
  }
  function mountDiagrams(root) {
    for (const el of root.querySelectorAll("[data-dg]:not([data-ready])")) {
      el.dataset.ready = "1";
      getSvg(el.dataset.dg).then(txt => {
        el.innerHTML = uniq(txt);
        const svg = el.querySelector("svg"); if (!svg) return;
        if (reduce && svg.pauseAnimations) svg.pauseAnimations();
        if (el.dataset.modes) setupModes(el, svg);
      }).catch(() => { el.innerHTML = `<p class="dg-fail">Diagram could not be loaded.</p>`; });
    }
  }
  function mountAnims(root) {
    for (const el of root.querySelectorAll("[data-anim]:not([data-ready])")) {
      const f = (window.ANIMS || {})[el.dataset.anim]; if (!f) continue;
      el.dataset.ready = "1"; f(el, { compact: el.classList.contains("compact"), reduce });
    }
  }
  const modeList = m => (m.modes || []).map(x => x.id).join(",");

  /* ---------- project list ---------- */
  const frame = (m, extra) => {
    if (!m) return `<div class="frame text"><b>—</b></div>`;
    if (m.type === "diagram") return `<div class="frame diagram compact ${extra || ""}" data-dg="${esc(m.src)}"${m.modes ? ` data-modes="${esc(modeList(m))}"` : ""} role="img" aria-label="${esc(m.alt || "")}"></div>`;
    if (m.type === "slides") return `<div class="frame slides ${extra || ""}" role="img" aria-label="${esc(m.alt || "")}">${m.items.map((x, k) => `<img class="${x.fit === "cover" ? "cover" : "plot"}${k ? "" : " on"}" src="${esc(x.src)}" alt="" loading="lazy">`).join("")}</div>`;
    if (m.type === "anim") return `<div class="frame anim compact ${extra || ""}" data-anim="${esc(m.name)}" role="img" aria-label="${esc(m.alt || "")}"></div>`;
    if (m.type === "text") return `<div class="frame text"><b>${esc(m.text)}</b>${m.sub ? `<span>${esc(m.sub)}</span>` : ""}</div>`;
    if (m.type === "video") return `<div class="frame cover ${extra || ""}"><video class="loop" muted loop playsinline preload="metadata" ${m.poster ? `poster="${esc(m.poster)}"` : ""} aria-label="${esc(m.alt || "")}" src="${esc(m.src)}"></video></div>`;
    const cover = m.fit === "cover" || m.type === "gif";
    return `<div class="frame ${cover ? "cover" : "plot"} ${extra || ""}"><img src="${esc(m.src)}" alt="${esc(m.alt || "")}" loading="lazy"></div>`;
  };
  const kws = p => p.keywords || p.tags || [];
  const tags = p => kws(p).length ? `<ul class="tags">${kws(p).map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : "";
  const card = p => `<article class="pcard" id="pc-${esc(p.id)}" style="--a:${esc(area(p.area).color)}">
      <a class="pmedia" href="#${esc(p.id)}" tabindex="-1" aria-hidden="true">${frame(p.preview)}</a>
      <div class="pbody">
        ${label(p)}
        <h3><a href="#${esc(p.id)}">${esc(p.title)}</a></h3>
        <p class="psum">${esc(p.summary)}</p>
        ${tags(p)}
        <a class="pill more-btn" href="#${esc(p.id)}" id="card-${esc(p.id)}">Read more <span aria-hidden="true">→</span></a>
      </div>
    </article>`;
  let filter = "all", skill = null;
  const usedAreas = Object.keys(AREAS).filter(k => P.some(p => p.area === k));
  $("filters").innerHTML = [`<button type="button" class="chip" data-a="all">All</button>`]
    .concat(usedAreas.map(k => `<button type="button" class="chip" data-a="${esc(k)}"><span class="dot" style="--c:${esc(AREAS[k].color)}"></span>${esc(AREAS[k].name)}</button>`)).join("");
  const GROUPS = S.projectGroups || [{ id: "sim", name: "Software simulation" }, { id: "hw", name: "Hardware validation" }];
  const GICON = { sim: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 2 2 4-4"/>', hw: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>' };
  const renderList = () => {
    const show = P.filter(p => (filter === "all" || p.area === filter) && (!skill || skill.ids.includes(p.id)));
    $("featured").innerHTML = (skill ? `<div class="skill-banner" role="status">Projects using <b>${esc(skill.name)}</b><button type="button" class="pill" id="skill-clear">Show all projects ✕</button></div>` : "") + GROUPS.map(g => {
      const ps = show.filter(p => (p.group || GROUPS[0].id) === g.id);
      return ps.length ? `<div class="pgroup" id="grp-${esc(g.id)}">
          <div class="pgroup-h"><span class="g-ic" aria-hidden="true"><svg viewBox="0 0 24 24">${GICON[g.id] || ""}</svg></span><h3>${esc(g.name)}</h3><span class="g-n">${ps.length} project${ps.length === 1 ? "" : "s"}</span></div>
          ${g.sub ? `<p class="g-sub">${esc(g.sub)}</p>` : ""}
          <div class="pgrid">${ps.map(card).join("")}</div></div>` : "";
    }).join("");
    if (!show.length) $("featured").innerHTML = `<p class="empty">No projects in this area yet.</p>`;
    for (const b of document.querySelectorAll("#filters .chip")) b.setAttribute("aria-pressed", String(!skill && b.dataset.a === filter));
    if (skill) $("skill-clear").addEventListener("click", () => { skill = null; renderList(); });
    watchLoops(); mountDiagrams(document); mountAnims(document); watchSlides(); revealItems();
  };
  $("filters").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) { filter = b.dataset.a; skill = null; renderList(); } });

  /* image slideshows in project cards: crossfade while on screen */
  const slideIO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    const el = e.target; clearInterval(el._t); el._t = null;
    if (e.isIntersecting && !reduce) el._t = setInterval(() => {
      const im = el.querySelectorAll("img"), i = [...im].findIndex(x => x.classList.contains("on"));
      im[i].classList.remove("on"); im[(i + 1) % im.length].classList.add("on");
    }, 3000);
  }), { threshold: 0.35 }) : null;
  function watchSlides() { if (slideIO) for (const el of document.querySelectorAll(".frame.slides")) slideIO.observe(el); }
  /* rows and cards slide in as they reach the screen */
  const itemIO = !reduce && "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); itemIO.unobserve(e.target); }
  }), { threshold: 0.12 }) : null;
  function revealItems() {
    const items = document.querySelectorAll("#featured .pcard");
    items.forEach((el, k) => { if (!itemIO) return; el.classList.add("rise"); el.style.setProperty("--i", [...el.parentElement.children].indexOf(el) % 3); itemIO.observe(el); });
  }

  /* looping previews play only while on screen, never with reduced motion */
  const loopIO = "IntersectionObserver" in window ? new IntersectionObserver(es => {
    for (const e of es) { const v = e.target; if (e.isIntersecting && !reduce) v.play().catch(() => {}); else v.pause(); }
  }, { threshold: 0.25 }) : null;
  function watchLoops() { for (const v of document.querySelectorAll("video.loop")) { if (loopIO) loopIO.observe(v); } }
  renderList();

  /* ---------- skills & contact ---------- */
  const SL = window.SKILL_LINKS || {};
  $("skill-list").innerHTML = SK.map(g => `<article class="sk" style="--k:${esc(g.color || "#5f6773")}">
      <div class="sk-head">${g.img ? `<div class="sk-fig" data-dg="${esc(g.img)}" tabindex="0" aria-label="Play animation: ${esc(g.group)}"></div>` : ""}<h3>${esc(g.group)}</h3></div>
      <div class="sk-body">
      <ul>${g.items.map(i => SL[i] ? `<li class="linked"><button type="button" data-skill="${esc(i)}" title="${typeof SL[i] === "string" ? "See where I used this" : "Show the projects that use this"}">${esc(i)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></button></li>` : `<li>${esc(i)}</li>`).join("")}</ul></div></article>`).join("");
  $("skill-list").addEventListener("click", e => {
    const b = e.target.closest("button[data-skill]"); if (!b) return;
    const k = b.dataset.skill, v = SL[k];
    if (typeof v === "string" && v.startsWith("exp:")) {
      const li = document.getElementById("exp-" + v.slice(4)); if (!li) return;
      li.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      const t = li.querySelector(".toggle"); if (t && t.getAttribute("aria-expanded") !== "true") t.click();
      li.classList.remove("flash"); void li.offsetWidth; li.classList.add("flash");
      return;
    }
    skill = { name: k, ids: v }; filter = "all"; renderList();
    $("projects").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });
  mountDiagrams($("skill-list"));
  const playSk = fig => {
    const svg = fig.querySelector("svg"); if (!svg || reduce || svg.classList.contains("play")) return;
    svg.classList.add("play", "played");
    for (const a of svg.querySelectorAll("animateMotion")) { try { a.beginElement(); } catch (_) {} }
    setTimeout(() => svg.classList.remove("play"), 4300);
  };
  for (const fig of document.querySelectorAll(".sk-fig")) {
    ["mouseenter", "focus", "click"].forEach(ev => fig.addEventListener(ev, () => playSk(fig)));
    fig.closest(".sk").addEventListener("mouseenter", () => playSk(fig));
  }
  if (!reduce && "IntersectionObserver" in window) {
    const skIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setTimeout(() => playSk(e.target), 250); skIO.unobserve(e.target); } }), { threshold: 0.6 });
    document.querySelectorAll(".sk-fig").forEach(f => skIO.observe(f));
  }
  const IC = {
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 7 8.5-7"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 3.5h3.5l1.7 4.3-2.2 1.5a11 11 0 0 0 6.7 6.7l1.5-2.2 4.3 1.7V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`
  };
  const cards = [];
  const emails = S.emails && S.emails.length ? S.emails : (S.email ? [{ label: "", value: S.email }] : []);
  if (emails.length) cards.push(`<div class="c-card" style="--cc:#e8590c"><h3>${IC.mail}Email</h3>${emails.map(e => entry("mailto:" + e.value, e)).join("")}</div>`);
  if (S.phones && S.phones.length) cards.push(`<div class="c-card" style="--cc:#0c8599"><h3>${IC.phone}Phone</h3>${S.phones.map(ph => entry("tel:" + (ph.tel || ph.value), ph)).join("")}</div>`);
  const socials = [["LinkedIn", S.linkedin, BRAND.linkedin], ["GitHub", S.github, BRAND.github], ["Instagram", S.instagram, BRAND.instagram], ["Facebook", S.facebook, BRAND.facebook]].filter(x => x[1]);
  if (socials.length) cards.push(`<div class="c-card" style="--cc:#4263eb"><h3>${IC.link}Social</h3><div class="pills">${socials.map(x => `<a class="pill" style="display:inline-flex;margin:0" href="${esc(url(x[1]))}" target="_blank" rel="noopener">${x[2]}${esc(x[0])} ↗</a>`).join("")}</div></div>`);
  if (S.location || S.resume) cards.push(`<div class="c-card" style="--cc:#7048e8"><h3>${IC.pin}Based in</h3>${S.location ? `<span class="v">${esc(S.location)}</span>` : ""}${S.resume ? `<a class="pill solid" style="display:inline-flex;margin-top:6px" href="${esc(url(S.resume))}" target="_blank" rel="noopener">Résumé</a>` : ""}</div>`);
  $("contact-grid").innerHTML = cards.join("");
  const miss = [];
  if (!S.resume) miss.push("Résumé: copy the PDF into assets/docs/ and set resume in data/site.js.");
  if (!S.github) miss.push("GitHub (optional): set github in data/site.js.");
  $("contact-todo").innerHTML = todo(miss);
  if (S.closing) $("closing").innerHTML = rich(S.closing); else $("closing").hidden = true;
  $("foot").textContent = `© ${new Date().getFullYear()} ${S.name || ""}`;

  /* ---------- step icons for "How it works" (24 × 24, stroke = currentColor) ---------- */
  const STEP = {
    track: `<path d="M4 20c5 0 3-8 8-8s3-8 8-8"/><path d="M4 20c5 0 3-8 8-8s3-8 8-8" stroke-dasharray="1 3.2" stroke-width="3" opacity=".35"/>`,
    flag: `<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>`,
    horizon: `<path d="M3 17l4-5 3 3 4-5"/><path d="M14 10l3-2 4 1" stroke-dasharray="2 2.5"/><path d="M14 4v16" opacity=".5"/>`,
    sliders: `<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="7" cy="18" r="2" fill="currentColor"/>`,
    torque: `<circle cx="12" cy="12" r="4"/><path d="M12 3a9 9 0 1 1-8.5 6"/><path d="M2.5 5.5L3.5 9l3.5-1"/>`,
    car: `<path d="M3 15v-3l2-4h10l4 4h2v3"/><circle cx="7" cy="16" r="2"/><circle cx="17" cy="16" r="2"/><path d="M9 16h6"/>`,
    engine: `<rect x="5" y="9" width="12" height="9" rx="1.5"/><path d="M8 9V6h6v3M17 12h3v3h-3M5 13H3"/><path d="M9 13h4"/>`,
    branch: `<path d="M12 3l4 4-4 4-4-4z"/><path d="M12 11v3M12 14H6v3M12 14h6v3"/><rect x="3" y="17" width="6" height="4" rx="1"/><rect x="15" y="17" width="6" height="4" rx="1"/>`,
    gear: `<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4L5.3 5.3"/><circle cx="12" cy="12" r="6.5"/>`,
    thermo: `<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>`,
    target: `<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>`,
    camera: `<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.5"/>`,
    steer: `<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/><path d="M3.8 10.5L10 12M20.2 10.5L14 12M12 14v6.5"/>`,
    stop: `<path d="M8.5 3h7L21 8.5v7L15.5 21h-7L3 15.5v-7z"/><path d="M8 12h8"/>`,
    linkage: `<circle cx="5" cy="18" r="2"/><circle cx="12" cy="8" r="2"/><circle cx="19" cy="18" r="2"/><path d="M6.2 16.4l4.6-6.8M13.2 9.6l4.6 6.8M7 18h10"/>`,
    monitor: `<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M6 13l3-4 3 2 3-4 3 2"/>`,
    chip: `<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>`,
    drone: `<path d="M7 7l10 10M17 7L7 17"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><rect x="10" y="10" width="4" height="4" rx="1"/>`,
    beam: `<path d="M3 10h18v4H3z"/><path d="M7 3v5M12 3v5M17 3v5"/><path d="M5.5 6.5L7 8l1.5-1.5M10.5 6.5L12 8l1.5-1.5M15.5 6.5L17 8l1.5-1.5"/><path d="M5 14v6M19 14v6"/>`,
    battery: `<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10v4"/><path d="M11 9l-2 3h3l-2 3"/>`,
    gps: `<path d="M12 21s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2"/><path d="M17.5 3.5a7 7 0 0 1 2.5 3M6.5 3.5A7 7 0 0 0 4 6.5"/>`,
    waves: `<path d="M3 10c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/><path d="M3 16c2-4 4-4 6 0s4 4 6 0 4-4 6 0" opacity=".55"/>`,
    bell: `<path d="M3 19c4 0 4-12 9-12s5 12 9 12"/><path d="M16 4v16" stroke-dasharray="2 2"/><path d="M3 19h18"/>`,
    alert: `<path d="M12 4L2.5 20h19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r=".9" fill="currentColor"/>`
  };

  /* ---------- project page ---------- */
  const page = $("page"), body = $("p-body");
  let cur = -1, back = null;
  const pageMedia = (m, big) => {
    if (m.type === "video") return `<figure class="${big ? "hero-media" : ""}"><div class="frame cover" style="aspect-ratio:16/9"><video controls preload="metadata" playsinline ${m.poster ? `poster="${esc(m.poster)}"` : ""} aria-label="${esc(m.alt || m.caption || "Project video")}" src="${esc(m.src)}"></video></div>${m.caption ? `<figcaption>${rich(m.caption)}</figcaption>` : ""}</figure>`;
    const inner = m.type === "gif"
      ? `<div class="frame cover"><img src="${esc(m.src)}" alt="${esc(m.alt || "")}" loading="lazy"></div>`
      : `<button type="button" class="zoom" data-src="${esc(m.src)}" data-cap="${esc(m.caption || "")}" aria-label="Enlarge: ${esc(m.alt || m.caption || "")}"><div class="frame ${m.fit === "cover" ? "cover" : "plot"}"><img src="${esc(m.src)}" alt="${esc(m.alt || "")}" loading="lazy"></div></button>`;
    return `<figure class="${big ? "hero-media" : ""}"${m.max ? ` style="max-width:${esc(m.max)}px"` : ""}>${inner}${m.caption ? `<figcaption>${rich(m.caption)}</figcaption>` : ""}</figure>`;
  };
  // equations: _{..} subscript, ^{..} superscript (after escaping)
  const math = t => esc(t).replace(/_\{([^}]*)\}/g, "<sub>$1</sub>").replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>");
  const paras = t => (Array.isArray(t) ? t : [t]).filter(Boolean).map(x => `<p>${rich(x)}</p>`).join("");
  const bullets = b => b && b.length ? `<ul>${b.map(x => `<li>${rich(x)}</li>`).join("")}</ul>` : "";
  const eqs = e => e && e.length ? `<div class="eqs">${e.map(x => Array.isArray(x)
      ? `<div class="eq"><span class="eq-k">${esc(x[0])}</span><span class="eq-v">${math(x[1])}</span></div>`
      : `<div class="eq"><span class="eq-v">${math(x)}</span></div>`).join("")}</div>` : "";
  const table = t => t && t.rows ? `<div class="tbl"><table>${t.head ? `<thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>` : ""}<tbody>${t.rows.map(r => `<tr>${r.map((c, k) => k ? `<td>${rich(c)}</td>` : `<th scope="row">${rich(c)}</th>`).join("")}</tr>`).join("")}</tbody></table>${t.note ? `<p class="tbl-note">${rich(t.note)}</p>` : ""}</div>` : "";
  const fig = m => m ? `<div class="sec-fig">${pageMedia(m, false)}</div>` : "";
  const heroOf = p => p.hero || (p.preview && (p.preview.type === "diagram" || p.preview.type === "anim") ? p.preview : null);
  const heroHtml = h => h.type !== "anim" && h.type !== "diagram" ? pageMedia(h, true) : h.type === "anim"
    ? `<figure class="hero-media anim-hero"><div class="frame anim" data-anim="${esc(h.name)}" role="img" aria-label="${esc(h.alt || "")}"></div>${h.caption ? `<figcaption>${esc(h.caption)}</figcaption>` : ""}</figure>`
    : `<figure class="hero-media dg-hero">${h.modes ? `<div class="dg-modes" role="group" aria-label="${esc(h.modesLabel || "Mode")}">${h.modes.map(x => `<button type="button" data-m="${esc(x.id)}" style="--c:${esc(x.color)}" aria-pressed="false"><span class="dot"></span>${esc(x.label)}</button>`).join("")}</div>` : ""}
          <div class="frame diagram" data-dg="${esc(h.src)}"${h.modes ? ` data-modes="${esc(modeList(h))}"` : ""} role="img" aria-label="${esc(h.alt || "")}"></div>
          ${h.caption ? `<figcaption>${esc(h.caption)}</figcaption>` : ""}</figure>`;
  const render = i => {
    const p = P[i], media = p.media || [];
    const h = heroOf(p);
    // figures placed inside sections are not repeated in the gallery
    const placed = new Set([p.hero, p.howMedia, p.resultMedia, ...(p.sections || []).map(s => s.media)].filter(Boolean).map(x => x.src));
    const pool = media.filter(x => !placed.has(x.src));
    const figs = h ? pool : pool.slice(1);
    const hero = h ? heroHtml(h)
      : (pool.length ? pageMedia(pool[0], true) : (draft ? `<div class="todo"><b>No figures yet.</b>Add 3–4 images, a GIF or a short video under media.</div>` : ""));
    const prev = P[i - 1], next = P[i + 1];
    const kw = kws(p);
    const role = p.role || p.roleBullets ? `${paras(p.role)}${bullets(p.roleBullets)}` : "";
    body.innerHTML = `
      ${label(p)}
      <h2 id="p-title" tabindex="-1">${esc(p.title)}</h2>
      ${kw.length ? `<ul class="kw" aria-label="Key topics">${kw.map((k, n) => `<li style="--d:${120 + n * 140}ms">${esc(k)}</li>`).join("")}</ul>` : ""}
      ${(p.meta && p.meta.length) || p.report ? `<div class="meta-row">${p.meta && p.meta.length ? `<dl class="meta">${p.meta.map(x => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join("")}</dl>` : ""}
        ${p.report ? `<a class="pill report-btn" href="${esc(p.report)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>Full report (PDF)</a>` : ""}</div>` : ""}
      ${todo(p.todo)}
      <div class="lede">${paras(p.overview || p.summary)}</div>
      ${p.figures && p.figures.length ? `<section class="glance" aria-label="At a glance"><h3>At a glance</h3>
        <div class="stats">${p.figures.map(f => `<div><b>${esc(f.value)}</b><span>${esc(f.label)}</span></div>`).join("")}</div></section>` : ""}
      ${hero}
      ${p.highlights && p.highlights.length ? `<section class="p-sec"><h3>How it works</h3><ol class="ideas" style="--a:${esc(area(p.area).color)}">${p.highlights.map((x, k) => `<li><span class="step-ic">${STEP[x.icon] ? `<svg viewBox="0 0 24 24" aria-hidden="true">${STEP[x.icon]}</svg>` : ""}<i>${k + 1}</i></span><b>${esc(x.title)}</b><p>${rich(x.text)}</p></li>`).join("")}</ol>${fig(p.howMedia)}</section>` : ""}
      ${(p.sections || []).map(s => `<section class="p-sec">${s.title ? `<h3>${esc(s.title)}</h3>` : ""}<div class="sec-body${s.media && s.side ? " side" : ""}"><div class="sec-text">${paras(s.text)}${eqs(s.eq)}${bullets(s.bullets)}${table(s.table)}</div>${fig(s.media)}</div></section>`).join("")}
      ${p.tech && p.tech.length ? `<section class="p-sec"><h3>Under the hood</h3><dl class="tech">${p.tech.map((t, k) => `<div style="--t:var(--t${k % 5})"><dt>${esc(t[0])}</dt><dd>${math(t[1])}</dd></div>`).join("")}</dl></section>` : ""}
      ${(p.results && p.results.length) || p.table || p.resultMedia ? `<section class="p-sec"><h3>Results</h3>
        ${[].concat(p.table || []).map(table).join("")}
        ${p.resultSide && p.resultMedia ? `<div class="sec-body side"><div class="sec-text">${bullets(p.results)}</div>${fig(p.resultMedia)}</div>` : `${fig(p.resultMedia)}${bullets(p.results)}`}</section>` : ""}
      ${role ? `<section class="p-sec role"><h3>My role</h3>${role}</section>`
        : (draft ? `<section class="p-sec"><h3>My role</h3><div class="todo"><b>Not stated in the source material.</b>Add it as role in data/projects.js.</div></section>` : "")}
      ${p.next ? `<section class="p-sec"><h3>Next steps</h3>${paras(p.next)}</section>` : ""}
      ${figs.length ? `<section class="p-sec"><h3>Figures</h3><div class="figs">${figs.map(x => pageMedia(x, false)).join("")}</div></section>` : ""}
      <nav class="next-nav" aria-label="Other projects">
        ${prev ? `<a class="pill" href="#${esc(prev.id)}">← ${esc(prev.title)}</a>` : "<span></span>"}
        ${next ? `<a class="pill" href="#${esc(next.id)}">${esc(next.title)} →</a>` : ""}
      </nav>`;
    $("p-name").textContent = p.title;
    body.style.setProperty("--a", area(p.area).color);
    mountDiagrams(body); mountAnims(body);
  };
  const open = id => {
    const i = P.findIndex(p => p.id === id); if (i < 0) return false;
    if (page.hidden) back = document.activeElement;
    for (const v of page.querySelectorAll("video")) v.pause();
    cur = i; render(i);
    page.hidden = false; document.documentElement.style.overflow = "hidden";
    page.scrollTop = 0; document.title = `${P[i].title} · ${S.name || ""}`;
    $("p-title").focus({ preventScroll: true });
    return true;
  };
  const close = () => {
    if (page.hidden) return;
    for (const v of page.querySelectorAll("video")) v.pause();
    page.hidden = true; document.documentElement.style.overflow = ""; document.title = S.siteTitle || S.name || "Portfolio";
    const t = cur >= 0 && document.getElementById("card-" + P[cur].id) || back;
    if (t && t.focus) t.focus({ preventScroll: false });
    cur = -1;
  };
  const route = () => { const id = decodeURIComponent(location.hash.slice(1)); if (!open(id)) close(); };
  window.addEventListener("hashchange", route);
  $("p-back").addEventListener("click", () => { location.hash = "projects"; });

  /* ---------- figure enlarger ---------- */
  const lb = $("lb"); let lbBack = null;
  const closeLb = () => { lb.hidden = true; if (lbBack) lbBack.focus(); };
  document.addEventListener("click", e => {
    const b = e.target.closest(".zoom, .t-fig button"); if (!b) return;
    lbBack = b; $("lb-img").src = b.dataset.src; $("lb-img").alt = (b.querySelector("img") || {}).alt || ""; $("lb-cap").textContent = b.dataset.cap || "";
    lb.hidden = false; $("lb-x").focus();
  });
  $("lb-x").addEventListener("click", closeLb);
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });

  /* ---------- keyboard ---------- */
  const trap = (root, e) => {
    const f = [...root.querySelectorAll("a[href],button:not([disabled]),video[controls],summary")].filter(el => el.offsetParent !== null);
    if (!f.length) return; const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  };
  document.addEventListener("keydown", e => {
    if (!lb.hidden) { if (e.key === "Escape") closeLb(); else if (e.key === "Tab") trap(lb, e); return; }
    if (page.hidden) return;
    if (e.key === "Escape") location.hash = "projects";
    else if (e.key === "Tab") trap(page, e);
  });

  /* ---------- night mode ---------- */
  const tb = $("theme-btn"), root = document.documentElement;
  const setTheme = (t, save) => {
    root.dataset.theme = t;
    tb.setAttribute("aria-label", t === "dark" ? "Switch to day mode" : "Switch to night mode");
    tb.title = t === "dark" ? "Day mode" : "Night mode";
    const m = $("theme-color"); if (m) m.content = t === "dark" ? "#0f1318" : "#ffffff";
    if (save) { try { localStorage.setItem("theme", t); } catch (_) {} }
  };
  setTheme(root.dataset.theme === "dark" ? "dark" : "light", false);
  tb.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));

  /* ---------- gentle reveal on scroll ---------- */
  const rs = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) rs.forEach(r => r.classList.add("in"));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    rs.forEach(r => io.observe(r));
  }

  route();
}
