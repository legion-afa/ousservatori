/* Logos : déposer les fichiers dans assets/logos/ */
const LOGOS = [
  { nom: "Légion Antifasciste Niçoise", src: "assets/logos/legion.png" },
  { nom: "Nissa Antifa", src: "assets/logos/nissa-antifa.jpg" },
  { nom: "Nice Résistante", src: "assets/logos/nice-resistante.jpg" },
  { nom: "Jeunesses Antifas", src: "assets/logos/jeunesses-antifas.jpg" },
  { nom: "IndignonsNous06", src: "assets/logos/indignonsnous06.jpg" },
];

/* Données : voir le dossier data/. Tags disponibles : violence, judiciaire, menaces, administratif */
const {
  sources: SOURCES,
  events: EVENTS,
  groups: ORGS,
  places: PLACES,
  testimonies: TESTIMONIES,
} = window.APP_DATA;
const TESTIMONY_BY_ID = new Map(TESTIMONIES.map((testimony) => [testimony.id, testimony]));
const isVerified = (id) => id === "temo" || TESTIMONY_BY_ID.get(id)?.verif === true;

const $ = (id) => document.getElementById(id);
const el = (tag, attrs = {}, kids = []) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  }
  node.append(...[].concat(kids));
  return node;
};
const plural = (count, word) => `${count} ${word}${count > 1 ? "s" : ""}`;
const fmt = (iso) => {
  const [year, month, day] = iso.split("-");
  if (!month) return year;
  const options = { month: "long", year: "numeric", ...(day && { day: "numeric" }) };
  const text = new Date(Number(year), Number(month) - 1, Number(day || 1)).toLocaleDateString("fr-FR", options);
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/* Interpréter les dates partielles comme des intervalles complets pour le filtrage par plage. */
function getEventDateBounds(value) {
  const [year, month, day] = value.split("-");
  if (day) return { start: value, end: value };
  if (!month) return { start: `${year}-01-01`, end: `${year}-12-31` };
  const lastDay = new Date(Number(year), Number(month), 0).getDate();
  return { start: `${year}-${month}-01`, end: `${year}-${month}-${lastDay}` };
}

/* Logos : le premier est l'éditeur, les suivants les soutiens */
document.querySelectorAll("[data-logos]").forEach((box) => {
  LOGOS.forEach((logo, index) => {
    if (index === 1) box.append(el("span", { class: "with", text: "avec" }));
    box.append(el("img", { src: logo.src, alt: logo.nom, title: logo.nom }));
  });
});

/* ---------- Chronologie, du plus récent au plus ancien ---------- */
const timeline = $("timeline");
const panel = $("panel");
const details = $("event-details");
const wide = window.matchMedia("(min-width: 1000px)");
let selected = null;

const items = EVENTS.map((ev) => {
  const videos = ev.media.filter((media) => media.type !== "image").length;
  const images = ev.media.length - videos;
  const summary = [
    videos && plural(videos, "vidéo"),
    images && plural(images, "photo"),
    ev.s.length && plural(ev.s.length, "source"),
  ].filter(Boolean).join(", ");

  const button = summary
    ? el("button", { class: "event-more", type: "button", "aria-expanded": "false", "aria-controls": "event-details", text: summary })
    : null;
  const node = el("li", { class: "event" }, [
    el("div", { class: "event-body" }, [
      el("div", { class: "event-head" }, [
        el("time", { datetime: ev.d, text: fmt(ev.d) }),
        el("div", { class: "event-tags" }, ev.t.map((tag) => el("span", { class: `event-tag tag-${tag}`, text: tag }))),
      ]),
      el("p", { class: "event-text", text: ev.x }),
      ...(button ? [button] : []),
    ]),
  ]);
  const item = { ev, node, button, bounds: getEventDateBounds(ev.d) };
  node.addEventListener("click", (event) => {
    if (details.contains(event.target)) return;
    if (!event.target.closest("button") && String(window.getSelection())) return;
    toggleEvent(item);
  });
  return item;
});

const yearGroups = [...new Set(EVENTS.map((ev) => ev.d.slice(0, 4)))].map((year) => {
  const members = items.filter((item) => item.ev.d.startsWith(year));
  const node = el("section", { class: "year-group" }, [
    el("h2", { text: year }),
    el("ol", {}, members.map((item) => item.node)),
  ]);
  timeline.append(node);
  return { node, members };
});

const years = EVENTS.map((ev) => ev.d.slice(0, 4)).sort();
$("hero-summary").textContent = `${plural(EVENTS.length, "événement")} documentés de ${years[0]} à ${years[years.length - 1]}`;

/* ---------- Médias : miniatures dans l'événement, visionneuse plein écran à la demande ---------- */
const lightbox = $("lightbox");
const lightboxSlot = $("lightbox-slot");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const ICONS = {
  prev: "M15 4 7 12l8 8",
  next: "m9 4 8 8-8 8",
};
function iconButton(icon, label) {
  const button = el("button", { class: `gallery-button gallery-${icon}`, type: "button", "aria-label": label, title: label });
  button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[icon]}"/></svg>`;
  return button;
}

function renderMedia(media) {
  if (media.type === "video") return el("video", { src: media.src, controls: "", playsinline: "", preload: "metadata" });
  if (media.type === "embed") return el("iframe", { src: media.src, allowfullscreen: "", loading: "lazy", title: media.caption || "Vidéo" });
  return el("img", { src: media.src, alt: media.caption || "Photo de l’événement" });
}

function renderThumb(media, index, total) {
  const kind = media.type === "image" ? "Photo" : "Vidéo";
  const button = el("button", { class: `thumb thumb-${media.type}`, type: "button", "aria-label": `${kind} ${index + 1} sur ${total}${media.caption ? ` : ${media.caption}` : ""}` });
  if (media.type !== "embed") {
    /* « #t » affiche une image de la vidéo, y compris sur iPhone. */
    const preview = media.type === "video"
      ? el("video", { src: `${media.src}#t=0.5`, preload: "metadata", playsinline: "", tabindex: "-1", "aria-hidden": "true" })
      : el("img", { src: media.src, alt: "" });
    preview.muted = true;
    preview.addEventListener("error", () => preview.remove());
    preview.addEventListener("loadedmetadata", () => {
      if (!Number.isFinite(preview.duration)) return;
      const seconds = Math.round(preview.duration);
      button.append(el("span", { class: "thumb-time", text: `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}` }));
    });
    button.append(preview);
  }
  return button;
}

/* Dans l'événement : uniquement des miniatures. */
function createThumbs(medias, title) {
  return el("div", { class: "media-grid" }, medias.map((media, index) => {
    const thumb = renderThumb(media, index, medias.length);
    thumb.addEventListener("click", () => openLightbox(medias, title, index));
    thumb.querySelector("img, video")?.addEventListener("error", () => {
      thumb.replaceWith(el("p", { class: "media-error", text: "Média pas encore disponible" }));
    });
    return thumb;
  }));
}

function createGallery(medias, start) {
  const many = medias.length > 1;
  let active = start;
  let target = null;

  const slides = medias.map((media) => {
    const node = renderMedia(media);
    node.addEventListener("error", () => {
      node.replaceWith(el("p", { class: "media-error", text: "Ce média n’est pas encore disponible." }));
    });
    return el("div", { class: "slide" }, [node]);
  });
  const track = el("div", { class: "track" }, slides);
  const counter = el("span", { class: "gallery-count", "aria-live": "polite" });
  const caption = el("p", { class: "gallery-caption" });
  const prev = iconButton("prev", "Média précédent");
  const next = iconButton("next", "Média suivant");
  const thumbs = many ? medias.map((media, index) => renderThumb(media, index, medias.length)) : [];
  const gallery = el("div", { class: "gallery" }, [
    track,
    el("div", { class: "gallery-bar" }, many
      ? [counter, caption, el("div", { class: "gallery-buttons" }, [prev, next])]
      : [caption]),
    ...(many ? [el("div", { class: "thumbs" }, thumbs)] : []),
  ]);

  function update(index) {
    active = index;
    slides.forEach((slide, i) => {
      slide.inert = i !== index;
      if (i !== index) slide.querySelector("video")?.pause();
    });
    thumbs.forEach((thumb, i) => {
      if (i === index) thumb.setAttribute("aria-current", "true");
      else thumb.removeAttribute("aria-current");
    });
    counter.textContent = `${index + 1} / ${medias.length}`;
    caption.textContent = medias[index].caption || "";
  }
  const align = () => track.scrollTo({ left: active * track.clientWidth, behavior: "instant" });
  function go(index) {
    const wrapped = (index + medias.length) % medias.length;
    if (wrapped === active) return;
    target = wrapped;
    update(wrapped);
    track.scrollTo({ left: wrapped * track.clientWidth, behavior: reducedMotion.matches ? "instant" : "smooth" });
  }

  track.addEventListener("scroll", () => {
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (target !== null) {
      if (index === target) target = null;
    } else if (index !== active && slides[index]) update(index);
  }, { passive: true });
  ["pointerdown", "wheel"].forEach((type) => track.addEventListener(type, () => { target = null; }, { passive: true }));
  new ResizeObserver(align).observe(track);
  prev.addEventListener("click", () => go(active - 1));
  next.addEventListener("click", () => go(active + 1));
  thumbs.forEach((thumb, index) => thumb.addEventListener("click", () => go(index)));

  update(start);
  return { node: gallery, align, move: (step) => go(active + step), play: () => slides[active].querySelector("video")?.play().catch(() => {}) };
}

let gallery = null;
function openLightbox(medias, title, index) {
  gallery = createGallery(medias, index);
  $("lightbox-title").textContent = title;
  lightboxSlot.replaceChildren(gallery.node);
  lightbox.showModal();
  gallery.align();
  gallery.play();
}

/* Flèches du clavier, sauf sur une vidéo où elles servent à avancer et reculer. */
lightbox.addEventListener("keydown", (event) => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!step || event.target.matches("video")) return;
  event.preventDefault();
  gallery.move(step);
});
/* Vider la visionneuse arrête la vidéo en cours. */
lightbox.addEventListener("close", () => {
  lightboxSlot.replaceChildren();
  gallery = null;
});
$("lightbox-close").addEventListener("click", () => lightbox.close());

function renderSource(id) {
  const source = SOURCES[id];
  const name = el("span", { class: "source-name" }, [
    el("span", { class: "source-label", text: source.label }),
    ...(source.press ? [el("span", { class: "source-badge", text: "Presse" })] : []),
    ...(isVerified(id) ? [el("span", { class: "source-badge badge-verified", text: "Vérifié" })] : []),
  ]);
  const content = [name, ...(source.date ? [el("small", { text: source.date })] : [])];
  if (!source.url) return el("li", {}, [el("span", {}, content)]);
  const external = source.url.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" };
  return el("li", {}, [el("a", { href: source.url, ...external }, content)]);
}

function renderDetails(ev) {
  $("details-date").textContent = fmt(ev.d);
  $("media").replaceChildren(...(ev.media.length
    ? [el("h3", { text: "Photos et vidéos" }), createThumbs(ev.media, fmt(ev.d))]
    : []));
  $("sources").replaceChildren(...(ev.s.length
    ? [el("h3", { text: "Sources" }), el("ul", { class: "source-list" }, ev.s.map(renderSource))]
    : []));
  panel.scrollTop = 0;
}

/* Sur grand écran les détails vivent dans le panneau latéral, sinon dans l'événement ouvert. */
function placeDetails() {
  if (!wide.matches && selected) selected.node.append(details);
  else panel.append(details);
  panel.hidden = !selected;
}

function selectEvent(item) {
  if (selected) {
    selected.node.classList.remove("selected");
    selected.button?.setAttribute("aria-expanded", "false");
  }
  selected = item;
  if (item) {
    item.node.classList.add("selected");
    item.button?.setAttribute("aria-expanded", "true");
    renderDetails(item.ev);
  } else {
    /* Vider les médias coupe aussi une vidéo en cours de lecture. */
    $("media").replaceChildren();
    $("sources").replaceChildren();
  }
  placeDetails();
}

function toggleEvent(item) {
  if (selected === item) {
    if (!wide.matches) selectEvent(null);
    return;
  }
  /* Garder l'événement touché à la même place quand le précédent se referme. */
  const before = item.node.getBoundingClientRect().top;
  selectEvent(item);
  window.scrollBy({ top: item.node.getBoundingClientRect().top - before, behavior: "instant" });
}

wide.addEventListener("change", () => {
  if (wide.matches && !selected) selectEvent(items.find((item) => !item.node.hidden) || null);
  else placeDetails();
});

/* ---------- Filtres ---------- */
const typeButtons = [...$("filter-type").querySelectorAll("button")];
const sourceFilter = $("filter-source");
const dateFrom = $("filter-date-from");
const dateTo = $("filter-date-to");
const imagesFilter = $("filter-images");
const filterToggle = $("filter-toggle");
let activeType = "";

/* « Autres » : événements sans aucune source de presse ni témoignage. */
const hasSource = (ev, kind) => ev.s.some((id) => SOURCES[id]?.[kind] === true);
const SOURCE_TESTS = {
  press: (ev) => hasSource(ev, "press"),
  testimony: (ev) => hasSource(ev, "testimony"),
  other: (ev) => !hasSource(ev, "press") && !hasSource(ev, "testimony"),
};

function applyFilters() {
  const withImages = imagesFilter.getAttribute("aria-pressed") === "true";
  const sourceTest = SOURCE_TESTS[sourceFilter.value];

  items.forEach(({ ev, node, bounds }) => {
    node.hidden = !(
      (!activeType || ev.t.includes(activeType)) &&
      (!dateFrom.value || bounds.end >= dateFrom.value) &&
      (!dateTo.value || bounds.start <= dateTo.value) &&
      (!sourceTest || sourceTest(ev)) &&
      (!withImages || ev.media.length > 0)
    );
  });
  yearGroups.forEach(({ node, members }) => {
    node.hidden = members.every((item) => item.node.hidden);
  });

  const visible = items.filter((item) => !item.node.hidden);
  const extra = [sourceFilter.value, dateFrom.value, dateTo.value, withImages].filter(Boolean).length;
  typeButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.value === activeType)));
  const filtered = Boolean(activeType || extra);
  $("filter-count").textContent = plural(visible.length, "événement") + (filtered ? ` sur ${items.length}` : "");
  $("filter-reset").hidden = !filtered;
  filterToggle.textContent = extra ? `Plus de filtres (${extra})` : "Plus de filtres";
  $("no-result").hidden = visible.length > 0;

  if (!selected || selected.node.hidden) selectEvent((wide.matches && visible[0]) || null);
}

typeButtons.forEach((button) => button.addEventListener("click", () => {
  activeType = button.dataset.value;
  applyFilters();
}));
[sourceFilter, dateFrom, dateTo].forEach((control) => control.addEventListener("change", applyFilters));
imagesFilter.addEventListener("click", () => {
  imagesFilter.setAttribute("aria-pressed", String(imagesFilter.getAttribute("aria-pressed") !== "true"));
  applyFilters();
});
filterToggle.addEventListener("click", () => {
  filterToggle.setAttribute("aria-expanded", String(filterToggle.getAttribute("aria-expanded") !== "true"));
});
$("filter-reset").addEventListener("click", () => {
  activeType = "";
  sourceFilter.value = dateFrom.value = dateTo.value = "";
  imagesFilter.setAttribute("aria-pressed", "false");
  applyFilters();
  typeButtons[0].focus({ preventScroll: true });
});
applyFilters();

/* ---------- Collectifs et lieux ---------- */
const renderCards = (id, list, dir) => $(id).append(...list.map(([title, text, file]) => {
  const img = el("img", { class: "slot", src: dir + file, alt: "", loading: "lazy" });
  img.addEventListener("error", () => img.replaceWith(el("div", { class: "slot ph", text: "Photo à venir" })));
  return el("article", { class: "card" }, [
    img,
    el("div", { class: "card-body" }, [el("h2", { text: title }), el("p", { text })]),
  ]);
}));
renderCards("orgs", ORGS, "assets/collectifs/");
renderCards("places", PLACES, "assets/lieux/");

/* ---------- Témoigner : OpnForm n'est contacté qu'à l'ouverture de la page ---------- */
function loadForm() {
  const slot = $("form-slot");
  if (slot.hasChildNodes()) return;
  slot.append(
    el("iframe", { id: "contact-form-irp5he", src: "https://opnform.com/forms/contact-form-irp5he", title: "Formulaire de témoignage" }),
    el("script", { src: "https://opnform.com/widgets/opnform-sdk.min.js" }),
  );
}

/* ---------- Pages ---------- */
const PAGES = { chronologie: "Chronologie", collectifs: "Collectifs", lieux: "Lieux", temoigner: "Témoigner" };
let currentPage = null;
let timelineScroll = 0;

function renderTestimony(testimony) {
  const title = `Témoignage public n°${testimony.id.slice("temo-".length)}`;
  $("testimony-content").replaceChildren(
    el("a", { class: "back", href: "#chronologie", "data-back": "", text: "Retour à la chronologie" }),
    el("h1", { text: title }),
    el("p", {
      class: `verification ${testimony.verif === true ? "is-verified" : "is-unverified"}`,
      text: testimony.verif === true
        ? "Source de confiance de l’Ousservatori"
        : "Témoignage non vérifié à prendre avec précaution",
    }),
    el("p", { class: "testimony-text", text: testimony.text }),
    ...testimony.media.map((media) => el("figure", {}, [
      el("img", { src: media.src, alt: media.caption || `Image du ${title.toLowerCase()}`, loading: "lazy" }),
      ...(media.caption ? [el("figcaption", { text: media.caption })] : []),
    ])),
  );
  return title;
}

function showPage(id, restoreScroll = false) {
  if (lightbox.open) lightbox.close();
  const testimony = TESTIMONY_BY_ID.get(id);
  const page = testimony ? id : id in PAGES ? id : "chronologie";
  if (currentPage === "chronologie" && page !== "chronologie") {
    timelineScroll = window.scrollY;
    document.querySelectorAll("video").forEach((video) => video.pause());
  }
  currentPage = page;

  const title = testimony ? renderTestimony(testimony) : PAGES[page];
  document.title = `${title} | Ousservatori Antifascista`;
  Object.keys(PAGES).forEach((key) => { $(`page-${key}`).hidden = key !== page; });
  $("page-testimony").hidden = !testimony;
  if (page === "temoigner") loadForm();

  document.querySelectorAll("nav a").forEach((link) => {
    const active = link.hash === `#${testimony ? "chronologie" : page}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  window.scrollTo({ top: restoreScroll && page === "chronologie" ? timelineScroll : 0, behavior: "instant" });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const id = link.hash.slice(1);
  event.preventDefault();
  if (id === "contenu") {
    $("contenu").focus();
    return;
  }
  if (id !== currentPage) history.pushState(null, "", `#${id}`);
  showPage(id, link.hasAttribute("data-back"));
  $("contenu").focus({ preventScroll: true });
});

history.scrollRestoration = "manual";
window.addEventListener("popstate", () => showPage(location.hash.slice(1), true));
showPage(location.hash.slice(1));
