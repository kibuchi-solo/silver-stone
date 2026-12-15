const photos = [
  { id: 1, src: "./photos/photo-01.jpeg", title: "TV Point Installation", category: "Interior Power", detail: "Finished media wall power and signal setup for a clean residential installation.", orientation: "portrait" },
  { id: 2, src: "./photos/photo-02.jpeg", title: "Outdoor Service Work", category: "Electrical", detail: "Field electrical service work handled on site with practical access planning.", orientation: "portrait" },
  { id: 3, src: "./photos/photo-03.jpeg", title: "Media Wall Finish", category: "Interior Power", detail: "Neat final power point and cable finish for a mounted television area.", orientation: "portrait" },
  { id: 4, src: "./photos/photo-04.jpeg", title: "Round LED Feature", category: "Lighting", detail: "Decorative LED ceiling fixture installed with a warm modern finish.", orientation: "portrait" },
  { id: 5, src: "./photos/photo-05.jpeg", title: "Balcony Pendant", category: "Lighting", detail: "Pendant lighting aligned to the room opening for a polished residential look.", orientation: "portrait" },
  { id: 6, src: "./photos/photo-06.jpeg", title: "Control Box Setup", category: "Electrical", detail: "Wall mounted control equipment placed for safe access and serviceability.", orientation: "portrait" },
  { id: 7, src: "./photos/photo-07.jpeg", title: "Ring Chandelier", category: "Lighting", detail: "Statement LED fixture installed as a central room feature.", orientation: "portrait" },
  { id: 8, src: "./photos/photo-08.jpeg", title: "Kitchen Electrical Fitout", category: "Interior Power", detail: "Power and lighting points prepared around cabinetry and work surfaces.", orientation: "portrait" },
  { id: 9, src: "./photos/photo-09.jpeg", title: "Meter Bank Wiring", category: "Distribution", detail: "Organised meter and breaker wiring for multi-circuit distribution.", orientation: "portrait" },
  { id: 10, src: "./photos/photo-10.jpeg", title: "Living Room Lighting", category: "Lighting", detail: "Low-profile fixture and ceiling detail finished for a living room space.", orientation: "portrait" },
  { id: 11, src: "./photos/photo-11.jpeg", title: "Slab Conduit Layout", category: "Construction Wiring", detail: "Conduit routes positioned and protected before slab works continue.", orientation: "portrait" },
  { id: 12, src: "./photos/photo-12.jpeg", title: "Meter Room Installation", category: "Distribution", detail: "Multi-meter electrical installation arranged for clear inspection access.", orientation: "portrait" },
  { id: 13, src: "./photos/photo-13.jpeg", title: "Distribution Cabinet Work", category: "Distribution", detail: "On-site cabinet installation and inspection for building power distribution.", orientation: "portrait" },
  { id: 14, src: "./photos/photo-14.jpeg", title: "Cabinet Lighting Prep", category: "Interior Power", detail: "Power routes coordinated around kitchen cabinetry and finish details.", orientation: "portrait" },
  { id: 15, src: "./photos/photo-15.jpeg", title: "Rooftop Solar Array", category: "Solar", detail: "Solar panels mounted on a rooftop structure for reliable backup power.", orientation: "landscape" },
  { id: 16, src: "./photos/photo-16.jpeg", title: "Cabinet Commissioning", category: "Distribution", detail: "Final checks and commissioning work around a distribution cabinet bank.", orientation: "portrait" },
  { id: 17, src: "./photos/photo-17.jpeg", title: "Ceiling Feature Light", category: "Lighting", detail: "Modern fixture fitted into a finished living room ceiling detail.", orientation: "portrait" },
  { id: 18, src: "./photos/photo-18.jpeg", title: "Backup Inverter", category: "Solar", detail: "Inverter installed and wired for dependable battery-backed power.", orientation: "portrait" },
  { id: 19, src: "./photos/photo-19.jpeg", title: "Linear Ceiling Lights", category: "Lighting", detail: "Clean linear lighting installed across a contemporary ceiling design.", orientation: "landscape" },
  { id: 20, src: "./photos/photo-20.jpeg", title: "Living Room Light Finish", category: "Lighting", detail: "Finished ceiling fixture installation paired with interior ceiling details.", orientation: "portrait" },
  { id: 21, src: "./photos/photo-21.jpeg", title: "CCTV Monitoring", category: "Security", detail: "Camera feeds configured for live viewing and property monitoring.", orientation: "portrait" },
  { id: 22, src: "./photos/photo-22.jpeg", title: "Concealed Wiring", category: "Construction Wiring", detail: "Cable routes chased and prepared for a neat concealed finish.", orientation: "portrait" },
  { id: 23, src: "./photos/photo-23.jpeg", title: "Kitchen Pendant Trio", category: "Lighting", detail: "Decorative pendant lights installed over a kitchen counter area.", orientation: "landscape" },
  { id: 24, src: "./photos/photo-24.jpeg", title: "Socket Point Preparation", category: "Interior Power", detail: "Prepared outlet and cable route before final wall finishing.", orientation: "portrait" },
  { id: 25, src: "./photos/photo-25.jpeg", title: "Feature Ceiling LEDs", category: "Lighting", detail: "Recessed lighting array installed in a decorative ceiling panel.", orientation: "portrait" },
  { id: 26, src: "./photos/photo-26.jpeg", title: "Vanity Lighting", category: "Lighting", detail: "Bathroom vanity lighting and electrical preparation with a clean finish.", orientation: "portrait" },
  { id: 27, src: "./photos/photo-27.jpeg", title: "Spiral Pendant Lights", category: "Lighting", detail: "Decorative pendant fixtures installed for a premium interior feature.", orientation: "portrait" },
  { id: 28, src: "./photos/photo-28.jpeg", title: "Site Materials", category: "Construction Wiring", detail: "Materials and fittings staged during electrical rough-in work.", orientation: "portrait" },
  { id: 29, src: "./photos/photo-29.jpeg", title: "Slab Wiring Routes", category: "Construction Wiring", detail: "Wiring pathways coordinated across reinforcement before concrete works.", orientation: "landscape" },
  { id: 30, src: "./photos/photo-30.jpeg", title: "Pre-Slab Electrical", category: "Construction Wiring", detail: "Conduits and junction points laid out for future room circuits.", orientation: "portrait" },
  { id: 31, src: "./photos/photo-31.jpeg", title: "Conduit Inspection", category: "Construction Wiring", detail: "Final review of slab conduit placement before covering works.", orientation: "portrait" },
];

const filterBar = document.querySelector("[data-filter-bar]");
const galleryGrid = document.querySelector("[data-gallery-grid]");
const galleryCount = document.querySelector("[data-gallery-count]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxCategory = document.querySelector("[data-lightbox-category]");
const lightboxTitle = document.querySelector("[data-lightbox-title]");
const lightboxDetail = document.querySelector("[data-lightbox-detail]");
const closeButton = document.querySelector("[data-lightbox-close]");

const categories = ["All", ...new Set(photos.map((photo) => photo.category))];
let currentCategory = "All";

function renderFilters() {
  filterBar.innerHTML = categories
    .map((category) => `<button type="button" class="${category === currentCategory ? "active" : ""}" data-filter="${category}">${category}</button>`)
    .join("");
}

function renderGallery() {
  const visiblePhotos = currentCategory === "All" ? photos : photos.filter((photo) => photo.category === currentCategory);
  galleryCount.textContent = `Showing ${visiblePhotos.length} of ${photos.length} photos`;
  galleryGrid.innerHTML = visiblePhotos
    .map((photo, index) => {
      const classes = ["gallery-card"];
      if (photo.orientation === "landscape") classes.push("landscape");
      if (index % 9 === 0) classes.push("feature");
      return `
        <button class="${classes.join(" ")}" type="button" data-open-photo="${photo.id}" aria-label="View ${photo.title}">
          <img src="${photo.src}" alt="${photo.title}" loading="${index < 8 ? "eager" : "lazy"}" />
          <span>${photo.category}</span>
          <strong>${photo.title}</strong>
        </button>
      `;
    })
    .join("");
}

function openPhoto(id) {
  const photo = photos.find((item) => item.id === Number(id));
  if (!photo) return;

  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.title;
  lightboxCategory.textContent = photo.category;
  lightboxTitle.textContent = photo.title;
  lightboxDetail.textContent = photo.detail;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closePhoto() {
  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

filterBar.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  currentCategory = button.dataset.filter;
  renderFilters();
  renderGallery();
});

document.addEventListener("click", (event) => {
  const opener = event.target.closest("[data-open-photo]");
  if (opener) openPhoto(opener.dataset.openPhoto);
});

closeButton.addEventListener("click", closePhoto);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closePhoto();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) closePhoto();
});

document.querySelector("[data-quote-form]").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const service = data.get("service") || "Electrical work";
  const location = data.get("location") || "Nairobi";
  const details = data.get("details") || "I need a quote.";
  const message = `Hello Silver Stone Electric Solution. I need help with: ${service}. Location: ${location}. Details: ${details}`;
  window.open(`https://wa.me/254746625814?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

const navLinks = [...document.querySelectorAll(".bottom-nav a, .desktop-nav a")];
const sections = [...document.querySelectorAll("section[id]")];

function updateActiveNav() {
  const current = sections.reduce((active, section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= 120 ? section.id : active;
  }, "home");

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${current}`;
    link.classList.toggle("active", isActive);
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
renderFilters();
renderGallery();
updateActiveNav();


// Extract the supplied project media once and add it to the native galleries.
async function loadProjectMedia() {
  const grid = document.querySelector("[data-video-grid]");
  const status = document.querySelector("[data-video-status]");
  if (!grid || !status) return;
  const archiveUrl = "https://raw.githubusercontent.com/kibuchi-solo/silver-stone/main/WhatsApp%20Unknown%202026-12-16%20at%2012.37.35%20AM.zip";
  try {
    status.textContent = "Loading project photos and videos…";
    if (!window.JSZip) {
      await new Promise((resolve, reject) => {
        const fallback = document.createElement("script");
        fallback.src = "https://unpkg.com/jszip@3.10.1/dist/jszip.min.js";
        fallback.onload = resolve;
        fallback.onerror = () => reject(new Error("The media library could not be loaded. Please refresh the page."));
        document.head.append(fallback);
      });
    }
    if (!window.JSZip) throw new Error("The media library is unavailable.");
    const response = await fetch(archiveUrl, { cache: "force-cache" });
    if (!response.ok) throw new Error("Could not load the project media archive.");
    const archive = await JSZip.loadAsync(await response.blob());
    const files = Object.values(archive.files).filter((file) => !file.dir);
    const images = files.filter((file) => /\.(jpe?g|png|webp)$/i.test(file.name)).sort((a,b) => a.name.localeCompare(b.name));
    const clips = files.filter((file) => /\.(mp4|m4v|webm|mov|3gp)$/i.test(file.name)).sort((a,b) => a.name.localeCompare(b.name));
    for (const [index, file] of images.entries()) {
      const blob = await file.async("blob");
      const src = URL.createObjectURL(blob);
      photos.push({ id: 32 + index, src, title: "Project Installation " + (index + 1), category: "Project Photos", detail: "Additional Silver Stone Electric project photograph supplied for the company portfolio.", orientation: "portrait" });
    }
    if (images.length) {
      if (!categories.includes("Project Photos")) categories.push("Project Photos");
      renderFilters();
      renderGallery();
    }
    for (const [index, clip] of clips.entries()) {
      const blob = await clip.async("blob");
      const extension = clip.name.split(".").pop().toLowerCase();
      const mime = ({ mp4: "video/mp4", m4v: "video/mp4", webm: "video/webm", mov: "video/quicktime", "3gp": "video/3gpp" })[extension] || "video/mp4";
      const url = URL.createObjectURL(new Blob([blob], { type: mime }));
      const card = document.createElement("article");
      card.className = "video-card";
      const video = document.createElement("video");
      video.controls = true;
      video.preload = "metadata";
      video.playsInline = true;
      video.src = url;
      video.setAttribute("aria-label", "Silver Stone Electric project video " + (index + 1));
      const caption = document.createElement("div");
      caption.className = "video-caption";
      const heading = document.createElement("strong");
      heading.textContent = "Project video " + (index + 1);
      const note = document.createElement("span");
      note.textContent = "Silver Stone Electric Solution";
      caption.append(heading, note);
      card.append(video, caption);
      grid.append(card);
    }
    status.textContent = images.length + " additional photos · " + clips.length + " project videos";
    if (!images.length && !clips.length) status.textContent = "No extra media was found in the archive; the project gallery is still available above.";
  } catch (error) {
    status.textContent = error.message || "Project media is temporarily unavailable.";
    status.classList.add("video-error");
  }
}

// Lenis uses its built-in RAF loop, native anchor handling and reduced-motion support.
if (window.Lenis) {
  const lenis = new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true, respectReducedMotion: true });
  lenis.on("scroll", updateActiveNav);
  window.silverStoneLenis = lenis;
}
loadProjectMedia();


// Accessible theme switch: dark graphite is default; visitor choice persists.
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeLabel = document.querySelector("[data-theme-label]");
const savedTheme = (() => {
  try { return localStorage.getItem("silver-stone-theme"); } catch { return null; }
})();
function applyTheme(theme) {
  const selected = theme === "light" ? "light" : "dark";
  const dark = selected === "dark";
  document.documentElement.dataset.theme = selected;
  document.documentElement.style.colorScheme = selected;
  if (!themeToggle) return;
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  if (themeLabel) themeLabel.textContent = dark ? "Light theme" : "Dark theme";
  const icon = themeToggle.querySelector(".theme-icon");
  if (icon) icon.textContent = dark ? "☀" : "☾";
}
applyTheme(savedTheme === "light" ? "light" : "dark");
themeToggle?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("silver-stone-theme", next); } catch {}
});


// Unified motion layer: Lenis remains the single scroll engine; reveals use native observers.
const header = document.querySelector("[data-header]");
const motionTargets = document.querySelectorAll(".section, .stats, .process-band, .service-card, .proof, .gallery-card, .video-card, .contact-button");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("reveal-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
  motionTargets.forEach((element) => {
    element.setAttribute("data-reveal", "");
    revealObserver.observe(element);
  });
}
function updateHeaderState() {
  if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
}
window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();
