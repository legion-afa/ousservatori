/* Logos : déposer les fichiers dans assets/logos/ */
const LOGOS = [
  { nom: "Légion Antifasciste Niçoise", src: "assets/logos/legion.png" },
  { nom: "Nissa Antifa", src: "assets/logos/nissa-antifa.jpg" },
  { nom: "Nice Résistante", src: "assets/logos/nice-resistante.jpg" },
  { nom: "Jeunesses Antifas", src: "assets/logos/jeunesses-antifas.jpg" },
  { nom: "IndignonsNous06", src: "assets/logos/indignonsnous06.jpg" },
];

/* Sources : id → libellé. Ajouter "url" pour rendre la source cliquable. */
const S = window.APP_DATA.sources;

/* Événements. Tags disponibles : violence, judiciaire, menaces, administratif */
const EVENTS = window.APP_DATA.events;

const ORGS = window.APP_DATA.groups;
const PLACES = window.APP_DATA.places;
const TESTIMONIES = window.APP_DATA.testimonies;

const $ = (id) => document.getElementById(id);
const el = (tag, attrs = {}, kids = []) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  }
  [].concat(kids).forEach((child) => node.append(child));
  return node;
};
const fmt = (iso) => {
  const [year, month, day] = iso.split("-");
  if (!month) return year;
  const date = new Date(Number(year), Number(month) - 1, day ? Number(day) : 1);
  return day
    ? date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })
    : date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
};
const photo = (src, alt) => {
  const img = el("img", { class: "slot", src, alt, loading: "lazy" });
  img.onerror = () => img.replaceWith(el("div", { class: "slot ph", text: "PHOTO À AJOUTER" }));
  return img;
};

LOGOS.forEach((l) => {
  const img = el("img", { src: l.src, alt: l.nom });
  img.onerror = () => img.replaceWith(el("div", { class: "ph", text: "LOGO" }));
  $("logos").append(el("figure", {}, [img]));
});

/* Chronologie, du plus récent au plus ancien */
const tl = $("timeline"),
  items = [];
const eventDetails = $("event-details");
const detailsLayout = eventDetails.parentElement;
const detailsEntry = el("li", { class: "mobile-details-entry", "aria-label": "Médias et sources de l’événement sélectionné" });
let lastYear = `${new Date().getFullYear()}`;

function placeDetailsAboveEvent(li) {
  if (!window.matchMedia("(max-width: 700px)").matches) return;
  const hasMedia = eventDetails.dataset.hasMedia === "true";
  const hasSources = eventDetails.dataset.hasSources === "true";
  if (!hasMedia && !hasSources) {
    if (detailsEntry.contains(eventDetails)) {
      detailsLayout.insertBefore(eventDetails, tl);
      detailsEntry.remove();
    }
    return;
  }
  setDetailsPanel("both");
  li.before(detailsEntry);
  detailsEntry.append(eventDetails);
  requestAnimationFrame(() => detailsEntry.scrollIntoView({ behavior: "smooth", block: "start" }));
}

function restoreDetailsPosition() {
  if (window.matchMedia("(max-width: 700px)").matches) return;
  if (eventDetails.parentElement !== detailsLayout) {
    detailsLayout.insertBefore(eventDetails, tl);
    detailsEntry.remove();
    setDetailsPanel("media");
  }
}

window.addEventListener("resize", restoreDetailsPosition);

function showFor(ev, li, revealDetails = false) {
  items.forEach((i) => i.removeAttribute("aria-current"));
  li.setAttribute("aria-current", "true");
  eventDetails.dataset.hasMedia = String(ev.media.length > 0);
  eventDetails.dataset.hasSources = String(ev.s.length > 0);
  const m = $("media");
  m.replaceChildren();
  if (!ev.media.length)
    m.append(
      el("div", { class: "todo", text: "Aucun média pour cet événement." }),
    );
  ev.media.forEach((x) => {
    let node;
    if (x.type === "video") node = el("video", { src: x.src, controls: "" });
    else if (x.type === "embed")
      node = el("iframe", {
        src: x.src,
        allowfullscreen: "",
        loading: "lazy",
        title: x.caption || "Vidéo",
      });
    else
      node = el("img", { src: x.src, alt: x.caption || "", loading: "lazy" });
    m.append(
      el("figure", {}, [node, el("figcaption", { text: x.caption || "" })]),
    );
  });
  const box = $("sources");
  box.replaceChildren();
  if (!ev.s.length) {
    box.append(
      el("p", {
        class: "empty",
        text: "Pas de source publique listée pour cet événement.",
      }),
    );
  } else {
    const ul = el("ul");
    ev.s.forEach((id) => {
      const s = S[id];
      const internalLink = s.url.startsWith("#");
      const name = s.url
        ? el("a", {
            href: s.url,
        ...(internalLink ? {} : { target: "_blank", rel: "noopener noreferrer" }),
            text: s.label,
          })
        : el("span", { text: s.label });
      ul.append(
        el("li", {}, [name, ...(s.date ? [el("small", { text: s.date })] : [])]),
      );
    });
    box.append(ul);
  }
  if (revealDetails) placeDetailsAboveEvent(li);
}

function clearEventSelection() {
  items.forEach((item) => item.removeAttribute("aria-current"));
  eventDetails.dataset.hasMedia = "false";
  eventDetails.dataset.hasSources = "false";
  $("media").replaceChildren();
  $("sources").replaceChildren();
  if (detailsEntry.contains(eventDetails)) {
    detailsLayout.insertBefore(eventDetails, tl);
    detailsEntry.remove();
    setDetailsPanel("media");
  }
}

EVENTS.forEach((ev) => {
  const y = ev.d.slice(0, 4);
  if (y !== lastYear) {
    tl.append(el("li", { class: "year", text: y }));
    lastYear = y;
  }
  const tags = el(
    "div",
    { class: "event-tags" },
    ev.t.map((tag) => el("span", { class: `event-tag tag-${tag}`, text: tag })),
  );
  const dateRow = el("div", { class: "date-row" }, [
    el("div", { class: "date", text: fmt(ev.d) }),
    tags,
  ]);
  const dateBounds = getEventDateBounds(ev.d);
  const li = el("li", {
    tabindex: "0",
    "data-tags": ev.t.join(" "),
    "data-date-start": dateBounds.start,
    "data-date-end": dateBounds.end,
    "data-testimony": ev.s.some((id) => S[id]?.testimony === true),
    "data-has-press-source": ev.s.some((id) => S[id]?.press === true),
    "data-has-images": ev.media.length >= 1,
    "data-has-other-source": ev.s.some((id) => S[id]?.press === false && S[id]?.testimony !== true),
    "data-event-index": EVENTS.indexOf(ev),
  }, [
    dateRow,
    el("p", { text: ev.x }),
  ]);
  li.addEventListener("click", () => {
    if (li.getAttribute("aria-current") === "true") clearEventSelection();
    else showFor(ev, li, true);
  });
  li.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      li.click();
    }
  });
  items.push(li);
  tl.append(li);
});
showFor(EVENTS[0], items[0]);

const typeFilter = $("filter-type");
const dateFromFilter = $("filter-date-from");
const dateToFilter = $("filter-date-to");
const sourceFilter = $("filter-source");
const imagesFilter = $("filter-images");
const filterCount = $("filter-count");

function applyFilters() {
  const type = typeFilter.value;
  const dateFrom = dateFromFilter.value;
  const dateTo = dateToFilter.value;
  const source = sourceFilter.value;
  const requireImages = imagesFilter.getAttribute("aria-pressed") === "true";

  items.forEach((item) => {
    const tags = item.dataset.tags.split(" ");
    const matchesType = !type || tags.includes(type);
    const matchesFrom = !dateFrom || item.dataset.dateEnd >= dateFrom;
    const matchesTo = !dateTo || item.dataset.dateStart <= dateTo;
    const matchesSource = !source || (
      source === "press"
        ? item.dataset.hasPressSource === "true"
        : source === "testimony"
          ? item.dataset.testimony === "true"
          : item.dataset.hasOtherSource === "true"
    );
    const matchesImages = !requireImages || item.dataset.hasImages === "true";
    item.hidden = !(matchesType && matchesFrom && matchesTo && matchesSource && matchesImages);
  });

  let yearHasVisibleEvent = false;
  [...tl.children].reverse().forEach((item) => {
    if (item.classList.contains("year")) {
      item.hidden = !yearHasVisibleEvent;
      yearHasVisibleEvent = false;
    } else if (!item.hidden) {
      yearHasVisibleEvent = true;
    }
  });

  const visibleItems = items.filter((item) => !item.hidden);
  filterCount.textContent = `${visibleItems.length} événement${visibleItems.length > 1 ? "s" : ""}`;

  const selectedItem = items.find((item) => item.getAttribute("aria-current") === "true");
  if (!selectedItem || selectedItem.hidden) {
    if (selectedItem) selectedItem.removeAttribute("aria-current");
    const nextItem = visibleItems[0];
    if (nextItem) showFor(EVENTS[Number(nextItem.dataset.eventIndex)], nextItem);
    else clearEventSelection();
  }
}

[typeFilter, dateFromFilter, dateToFilter, sourceFilter].forEach((control) => {
  control.addEventListener("change", applyFilters);
});
imagesFilter.addEventListener("click", () => {
  const pressed = imagesFilter.getAttribute("aria-pressed") !== "true";
  imagesFilter.setAttribute("aria-pressed", String(pressed));
  applyFilters();
});
$("filter-reset").addEventListener("click", () => {
  typeDropdown.setValue("");
  dateFromFilter.value = "";
  dateToFilter.value = "";
  sourceDropdown.setValue("");
  imagesFilter.setAttribute("aria-pressed", "false");
  applyFilters();
});
applyFilters();

/* Navigation en pages isolées */
const PAGE_IDS = [
  "collectifs",
  "lieux",
  "chronologie",
  "temoigner",
  "testimony-page",
];
const TESTIMONY_BY_ID = new Map(TESTIMONIES.map((testimony) => [testimony.id, testimony]));

function renderTestimonyPage(testimony) {
  const content = $("testimony-content");
  content.replaceChildren(
    el("h2", { class: "testimony-title", text: `Témoignage public n°${testimony.id.slice("temo-".length)}` }),
    el("p", {
      class: `testimony-verification ${testimony.verif === true ? "is-verified" : "is-unverified"}`,
      text: testimony.verif === true
        ? "Vérifié formellement par l’équipe de l’Ousservatori"
        : "Témoignage non vérifié à prendre avec précaution",
    }),
    el("p", { class: "testimony-text", text: testimony.text }),
  );
  testimony.media.forEach((media) => {
    const image = el("img", {
      class: "testimony-image",
      src: media.src,
      alt: media.caption || `Image du témoignage ${testimony.id}`,
      loading: "lazy",
    });
    content.append(el("figure", { class: "testimony-media" }, [
      image,
      ...(media.caption ? [el("figcaption", { text: media.caption })] : []),
    ]));
  });
}

function showPage(id) {
  const testimony = TESTIMONY_BY_ID.get(id);
  const activeId = testimony ? "testimony-page" : PAGE_IDS.includes(id) ? id : "chronologie";
  if (testimony) renderTestimonyPage(testimony);
  PAGE_IDS.forEach((pageId) => {
    const section = $(pageId);
    const active = pageId === activeId;
    section.hidden = !active;
  });
  document.querySelectorAll("nav a").forEach((link) => {
    const active = link.hash === `#${activeId}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.hash.slice(1);
  if (!PAGE_IDS.includes(id) && !TESTIMONY_BY_ID.has(id)) return;
  event.preventDefault();
  history.pushState(null, "", `#${id}`);
  showPage(id);
});

window.addEventListener("popstate", () => showPage(location.hash.slice(1)));
window.addEventListener("hashchange", () => showPage(location.hash.slice(1)));
showPage(location.hash.slice(1));

/* Rendu des collectifs, lieux et stickers */
const cards = (id, list, dir) =>
  list.forEach(([t, p, f]) =>
    $(id).append(
      el("div", { class: "card" }, [
        photo(dir + f, t),
        el("div", { class: "body" }, [
          el("h3", { text: t }),
          el("p", { text: p }),
        ]),
      ]),
    ),
  );

cards("orgs", ORGS, "assets/collectifs/");
cards("places", PLACES, "assets/lieux/");

/* Interpréter les dates partielles comme des intervalles complets pour le filtrage par plage. */
function getEventDateBounds(value) {
  const [year, month, day] = value.split("-");
  const start = `${year}-${month || "01"}-${day || "01"}`;
  if (day) return { start, end: start };
  if (!month) return { start, end: `${year}-12-31` };
  const lastDay = new Date(Number(year), Number(month), 0).getDate();
  return { start, end: `${year}-${month}-${String(lastDay).padStart(2, "0")}` };
}

/* Menus déroulants des filtres */
function setupFilterDropdown(input, wrapper) {
  const trigger = wrapper.querySelector(".filter-dropdown-trigger");
  const valueLabel = wrapper.querySelector(".filter-dropdown-value");
  const menu = wrapper.querySelector('[role="listbox"]');
  const options = [...menu.querySelectorAll('[role="option"]')];

  const close = (returnFocus = false) => {
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    if (returnFocus) trigger.focus();
  };

  const setValue = (value, notify = false) => {
    const selected = options.find((option) => option.dataset.value === value);
    if (!selected) return;
    input.value = value;
    valueLabel.textContent = selected.textContent;
    options.forEach((option) => {
      const isSelected = option === selected;
      option.setAttribute("aria-selected", String(isSelected));
      option.tabIndex = isSelected ? 0 : -1;
    });
    close();
    if (notify) input.dispatchEvent(new Event("change", { bubbles: true }));
  };

  const open = () => {
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    const selected = options.find((option) => option.getAttribute("aria-selected") === "true");
    (selected || options[0]).focus();
  };

  trigger.addEventListener("click", () => {
    if (menu.hidden) open();
    else close();
  });
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
  options.forEach((option, index) => {
    option.addEventListener("click", () => {
      setValue(option.dataset.value, true);
      trigger.focus();
    });
    option.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        options[(index + direction + options.length) % options.length].focus();
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        options[event.key === "Home" ? 0 : options.length - 1].focus();
      }
    });
  });
  document.addEventListener("click", (event) => {
    if (!wrapper.contains(event.target)) close();
  });

  return { setValue: (value) => setValue(value) };
}

const typeDropdown = setupFilterDropdown(typeFilter, $("filter-type-dropdown"));
const sourceDropdown = setupFilterDropdown(sourceFilter, $("filter-source-dropdown"));

typeDropdown.setValue("");
sourceDropdown.setValue("");

function setDetailsPanel(panel) {
  eventDetails.dataset.activePanel = panel;
}
