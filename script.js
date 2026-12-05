const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85";

const categories = [
  ["DJs", "dj", "images/djs.webp"],
  ["Bands", "band", "images/bands.webp"],
  ["Singers", "singer", "images/singers.webp"],
  ["Comedians", "comedian", "images/comedias.webp"],
  ["Magicians", "magician", "images/magicians.webp"],
  ["Speakers", "speaker", "images/speakers.webp"],
  ["Children's Entertainers", "children-entertainer", "images/children-entertainers.webp"],
  ["Circus Performers", "circus-performer", "images/circus-performer.webp"]
];

const talent = [
  {
    slug: "calvin-harris",
    name: "Calvin Harris",
    category: "DJs",
    location: "Scotland, United Kingdom",
    years: "18 years active",
    role: "DJ, record producer, songwriter",
    image: "images/kelvin.webp"
  },
  {
    slug: "david-guetta",
    name: "David Guetta",
    category: "DJs",
    location: "Paris, France",
    years: "25 years active",
    role: "DJ, record producer",
    image: "images/david.webp"
  },
  {
    slug: "tiesto",
    name: "Tiësto",
    category: "DJs",
    location: "Breda, Netherlands",
    years: "25 years active",
    role: "DJ, record producer",
    image: "images/tiesto.webp"
  },
  {
    slug: "marshmello",
    name: "Marshmello",
    category: "DJs",
    location: "Pennsylvania, United States",
    years: "10 years active",
    role: "DJ, producer",
    image: "images/Marshmello.webp"
  },
  {
    slug: "deadmau5",
    name: "Deadmau5",
    category: "DJs",
    location: "Ontario, Canada",
    years: "20 years active",
    role: "DJ, electronic music producer",
    image: "images/Dead mau 5.webp"
  },
  {
    slug: "coldplay",
    name: "Coldplay",
    category: "Bands",
    location: "London, United Kingdom",
    years: "25 years active",
    role: "Band",
    image: "images/Cold play.webp"
  },
  {
    slug: "maroon-5",
    name: "Maroon 5",
    category: "Bands",
    location: "California, United States",
    years: "20 years active",
    role: "Band",
    image: "images/maroon 5.webp"
  },
    {
    slug: "imagine dragon",
    name: "imagine drogen",
    category: "Bands",
    location: "nevada, United States",
    years: "16 years active",
    role: "Band",
    image: "images/iimagine.webp"
  },
    {
    slug: "The chainsmokers",
    name: "The chainsmokers",
    category: "Bands",
    location: "New York, United States",
    years: "12 years active",
    role: "Band",
    image: "images/the chain smoker.webp"
  },
     {
    slug: "OneRepublic",
    name: "OneRepublic",
    category: "Bands",
    location: "colorado, United States",
    years: "22 years active",
    role: "Band",
    image: "images/one republic.webp"
  },
  {
    slug: "Ed Sheeran",
    name: "Ed Sheeran",
    category: "Singers",
    location: "suffolk, United States",
    years: "18 years active",
    role: "Live vocalist for weddings, galas, and private events",
    image: "images/ed sheeran.webp"
  },

    {
    slug: "Adele",
    name: "Adele",
    category: "Singers",
    location: "London, United Kingdom",
    years: "18 Years active",
    role: "Live vocalist for weddings, galas, and private events",
    image: "images/adele.webp"
  },
      {
    slug: "runo Mars",
    name: "Bruno Mars",
    category: "Singers",
    location: "Hawail, United States",
    years: "20 Years active",
    role: "Live vocalist for weddings, galas, and private events",
    image: "images/bruno.webp"
  },
  {
    slug: "John Legend",
    name: "John Legend",
    category: "Singers",
    location: "Ohio, United States",
    years: "22 Years active",
    role: "Live vocalist for weddings, galas, and private events",
    image: "images/john legend.webp"
  },
{
      slug: "singger",
    name: "Sam Smith",
    category: "Singers",
    location: "London, United Kingdom",
    years: "14 Years active",
    role: "Live vocalist for weddings, galas, and private events",
    image: "images/sam smith.webp"
  },
  {    
    slug: "Kevin Heart",
    name: "Kevin Heart",
    category: "Comedians",
    location: "Pennsylvania, United States",
    years: "25 years active",
    role: "Stand-up comedy for corporate events and celebrations",
    image: "images/kevin.webp"
  },
    {    
    slug: "comedian-demjjo",
    name: "Dave chappelle",
    category: "Comedians",
    location: "ohio, United States",
    years: "35 years active",
    role: "Stand-up comedy for corporate events and celebrations",
    image: "images/dave.webp"
  },
  {    
    slug: "cssomedian-demo",
    name: "Trevor Noah",
    category: "Comedians",
    location: "Johannesburg, United States",
    years: "22 years active",
    role: "Stand-up comedy for corporate events and celebrations",
    image: "images/trevor.webp"
  },
    {    
    slug: "comediausn-demo",
    name: "Ali Wong",
    category: "Comedians",
    location: "California, United States",
    years: "18 years active",
    role: "Stand-up comedy for corporate events and celebrations",
    image: "images/ali.webp"
  },
   {    
    slug: "John Mulaney",
    name: "John Mulaney",
    category: "Comedians",
    location: "illinios, United States",
    years: "20 years active",
    role: "Stand-up comedy for corporate events and celebrations",
    image: "images/john.webp"
  },
  {
    slug: "David blaine",
    name: "David blaine",
    category: "Magicians",
    location: "New York, United States",
    years: "28 years active",
    role: "illusionist, endurance artist",
    image: "images/david blaine.webp"
  },

  {
    slug: "magician-demoii",
    name: "Dynamo",
    category: "Magicians",
    location: "Bradford , United Kingdom",
    years: "20 years active",
    role: "illusionist Magicians",
    image: "images/dynamo.webp"
  },
   {
    slug: "magician-desmo",
    name: "Penn Jillette",
    category: "Magicians",
    location: "nevada , United State",
    years: "20 years active",
    role: "author, comedian Magicians",
    image: "images/penn.webp"
  },
  {
    slug: "magician-desmo",
    name: "Shin lim",
    category: "Magicians",
    location: "massachusette , United State",
    years: "12 years active",
    role: "sleight of hand, Magicians",
    image: "images/shin.webp"
  },
  {
    slug: "Derren Brown",
    name: "Derren Brown",
    category: "Magicians",
    location: "london , United Kingdom",
    years: "12 years active",
    role: "sleight of hand, Magicians",
    image: "images/derren.webp"
  },
 {
    slug: "Tony Robbins",
    name: "Tony Robbins",
    category: "Speakers",
    location: "Florida, United States",
    years: "40 Years active",
    role: "Motivational Speaker, Life Coach Author",
    image: "images/tony.webp"
  },
 {
    slug: "speaker-demo",
    name: "Simon Sinek",
    category: "Speakers",
    location: "New York, United States",
    years: "18 Years active",
    role: "Leadership, Speaker author",
    image: "images/simon.webp"
  },
   {
    slug: "Brene` Brown",
    name: "Brene` Brown",
    category: "Speakers",
    location: "Texas, United States",
    years: "20 Years active",
    role: "Research proffesor Speaker, author",
    image: "images/br.webp"
  },
     {
    slug: "Gary Vaynerchuk",
    name: "Gary Vaynerchuk",
    category: "Speakers",
    location: "New Jersey, United States",
    years: "20 Years active",
    role: "Entrepreneur Speaker, author",
    image: "images/brene.webp"
  },
       {
    slug: "Mel Robbins",
    name: "Mel Robbins",
    category: "Speakers",
    location: "Massachusetts, United States",
    years: "15 Years active",
    role: "Motivational Speaker TV Host, author",
    image: "images/gary.webp"
  },
  {
    slug:"The Wiggles",
    name: "The Wiggles",
    category: "Children's Entertainers",
    location: "Sydney, australia",
    years: "33 years active",
    role: "Children's Music Group",
    image: "images/the wiggles.webp"
  },
  {
    slug:"The Wigsssgles",
    name: "Captain Fantasic",
    category: "Children's Entertainers",
    location: "London, United Kingdom",
    years: "15 years active",
    role: "Children's Party Entertainer",
    image: "images/captain.webp"
  },
  {
    slug:"Silly Billy",
    name: "Silly Billy",
    category: "Children's Entertainers",
    location: "New York, United State",
    years: "20 years active",
    role: "Children's Comedian  magician",
    image: "images/ssy.png"
  },
  {
    slug:"Fizzy Lizzy ",
    name: "Fizzy Lizzy",
    category: "Children's Entertainers",
    location: "Manchester, United Kingdom",
    years: "10 years active",
    role: "Children's Science  Entertainer",
    image: "images/ssy.png"
  },
  {
    slug:"The Amazing Max",
    name: "The Amazing Max",
    category: "Children's Entertainers",
    location: "california, United State",
    years: "12 years active",
    role: "Children's ballon artist",
    image: "images/ssy.png"
  },
  {
    slug: "The Flying Wallendas",
    name: "The Flying Wallendas",
    category: "Circus Performers",
    location: "Florida, United States",
    years: "100, years active",
    role: "high-wire acrobats",
    image: "images/ssy.png"
  },
    {
    slug: "Duo Transcend",
    name: "Duo Transcend",
    category: "Circus Performers",
    location: "california, United States",
    years: "12, years active",
    role: "Aerial Acrobatic duo",
    image: "images/ssy.png"
  },
  {
    slug: "popovich-comedy-pet-theater",
    name: "Popovich Comedy Pet Theater",
    category: "Circus Performers",
    location: "Nevada, United States",
    years: "20 years active",
    role: "Comedy and circus performers",
    image: "images/popovich comedy pet theater.png"
  },
  {
    slug: "spiegelworld",
    name: "Spiegelworld",
    category: "Circus Performers",
    location: "Nevada, United States",
    years: "15 years active",
    role: "Circus and variety performers",
    image: "images/spiegelword.png"
  },
      {
    slug: "Cirque Mechanics",
    name: "Cirque Mechanics",
    category: "Circus Performers",
    location: "Nevada, United States",
    years: "20, years active",
    role: "Mechanical circus Troupe",
    image: "images/ssy.png"
  },
];

const heroImages = [
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=2000&q=90"
];

const testimonials = [
  {
    text: "Sample 6 made it incredibly easy to find and book a DJ for our wedding. The whole process was smooth, and our DJ was absolutely amazing. Highly recommend!",
    name: "Emily R.",
    event: "Wedding Reception",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=85"
  },
  {
    text: "From the first quote to the last song, everything felt effortless. We found the perfect band and our guests are still talking about the night.",
    name: "Marcus T.",
    event: "Company Celebration",
    image: FALLBACK_IMAGE
  },
  {
    text: "A brilliant experience from start to finish. The comedian was a huge hit and the booking team made everything so easy.",
    name: "Sophie L.",
    event: "Milestone Birthday",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=85"
  }
];

let selectedCategory = "";
let categoryQuery = "";
let heroIndex = 0;
let testimonialIndex = 0;
let toastTimer;
let previousFocus = null;

const homePage = document.querySelector("#home-page");
const profilePage = document.querySelector("#profile-page");
const quoteModal = document.querySelector("#quote-modal");
const heroImage = document.querySelector("#hero-image");

function setImage(img, source, alt = "") {
  img.alt = alt;
  img.onerror = () => {
    img.onerror = null;
    img.src = FALLBACK_IMAGE;
  };
  img.src = source;
}

function renderCategories() {
  const query = categoryQuery.trim().toLowerCase();
  const visibleCategories = categories.filter(([name]) =>
    !query || name.toLowerCase().includes(query)
  );

  document.querySelector("#category-grid").innerHTML = visibleCategories.map(([name, slug, image]) => `
    <button
      class="category-card"
      type="button"
      data-category-choice="${name}"
      aria-pressed="${selectedCategory === name}"
    >
      <span class="category-image" aria-hidden="true" style="background-image:url('${image}')"></span>
      <span class="category-info">
        <span class="category-title">${name}</span>
        <span class="category-link-text">Browse &amp; book →</span>
      </span>
    </button>
  `).join("");

  document.querySelector("#category-empty").hidden = visibleCategories.length > 0;
  document.querySelector("#category-status").textContent = selectedCategory
    ? `Selected: ${selectedCategory}`
    : query
      ? `${visibleCategories.length} matching categories`
      : "Select a category to filter talent.";
}

function renderTalent() {
  const query = categoryQuery.trim().toLowerCase();
  const visibleTalent = talent.filter(person => {
    const matchesSelection = !selectedCategory || person.category === selectedCategory;
    const matchesQuery = !query || person.category.toLowerCase().includes(query);
    return matchesSelection && matchesQuery;
  });

  const grid = document.querySelector("#talent-grid");
  grid.innerHTML = visibleTalent.map(person => `
    <a class="talent-card" href="#talent/${person.slug}" data-profile="${person.slug}">
      <img
        class="talent-photo"
        src="${person.image}"
        alt="Photo for ${person.name}"
        loading="lazy"
      >
      <span class="talent-info">
        <strong>${person.name}</strong>
        <span class="talent-category">${person.category}</span>
        <span class="talent-location">⌖ ${person.location}</span>
        <span class="talent-price">Price on request <span class="view-profile">View profile</span></span>
      </span>
    </a>
  `).join("");

  grid.querySelectorAll("img").forEach(img => {
    img.onerror = () => {
      img.onerror = null;
      img.src = FALLBACK_IMAGE;
    };
  });

  document.querySelector("#talent-empty").hidden = visibleTalent.length > 0;
  document.querySelector("#talent-count").textContent = selectedCategory
    ? `${visibleTalent.length} performers in ${selectedCategory}`
    : query
      ? `${visibleTalent.length} matching performers`
      : `${visibleTalent.length} featured performers`;

  document.querySelector("#talent-heading").textContent = selectedCategory
    ? `Hire a ${selectedCategory}`
    : query
      ? "Matching talent"
      : "Featured talent";
}

function setCategoryFilter(category) {
  selectedCategory = category;
  categoryQuery = "";
  document.querySelector("#category-search").value = "";
  renderCategories();
  renderTalent();
}

function categoryFromSlug(slug) {
  return categories.find(([, categorySlug]) => categorySlug === slug)?.[0] || "";
}

function renderHeroDots() {
  document.querySelector("#hero-dots").innerHTML = heroImages.map((_, index) => `
    <button
      type="button"
      aria-label="Show hero slide ${index + 1}"
      aria-current="${index === heroIndex}"
      data-hero-slide="${index}"
    ></button>
  `).join("");
}

function showHeroSlide(index) {
  heroIndex = (index + heroImages.length) % heroImages.length;
  heroImage.style.opacity = "0";

  window.setTimeout(() => {
    heroImage.src = heroImages[heroIndex];
    heroImage.style.opacity = "1";
  }, 180);

  document.querySelectorAll("[data-hero-slide]").forEach((dot, dotIndex) => {
    dot.setAttribute("aria-current", String(dotIndex === heroIndex));
  });
}

function renderTestimonial() {
  const item = testimonials[testimonialIndex];
  setImage(
    document.querySelector("#testimonial-image"),
    item.image,
    `Client portrait for ${item.name}`
  );
  document.querySelector("#testimonial-text").textContent = `“${item.text}”`;
  document.querySelector("#testimonial-name").textContent = item.name;
  document.querySelector("#testimonial-event").textContent = item.event;

  document.querySelector("#testimonial-dots").innerHTML =
    testimonials.map((_, index) => `
      <button
        type="button"
        aria-label="Show testimonial ${index + 1}"
        aria-current="${index === testimonialIndex}"
        data-testimonial="${index}"
      ></button>
    `).join("");
}

function openProfile(slug, updateHistory = true) {
  const person = talent.find(item => item.slug === slug);
  if (!person) return;

  setImage(document.querySelector("#profile-photo"), person.image, `Photo for ${person.name}`);
  setImage(document.querySelector("#booking-thumb"), person.image, "");

  document.querySelector("#profile-category").textContent = person.category;
  document.querySelector("#profile-name").textContent = person.name;
  document.querySelector("#profile-description").textContent = person.role;
  document.querySelector("#profile-location").textContent = `⌖ ${person.location}`;
  document.querySelector("#profile-years").textContent = `◷ ${person.years}`;
  document.querySelector("#booking-talent-name").textContent = person.name;
  document.querySelector("#booking-talent-category").textContent = person.category;

  document.querySelector("#booking-form").reset();
  document.querySelector("#booking-form").hidden = false;
  document.querySelector("#booking-success").hidden = true;

  homePage.hidden = true;
  profilePage.hidden = false;
  document.querySelector(".mobile-menu").classList.remove("is-open");
  window.scrollTo(0, 0);

  if (updateHistory) history.pushState({}, "", `#talent/${person.slug}`);
}

function showHome(hash = "#home", updateHistory = false) {
  profilePage.hidden = true;
  homePage.hidden = false;
  document.querySelector(".mobile-menu").classList.remove("is-open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");

  if (updateHistory) history.pushState({}, "", hash);

  window.setTimeout(() => {
    const targetId = hash.slice(1);
    if (targetId && targetId !== "home") {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, 0);
}

function renderRoute() {
  const match = window.location.hash.match(/^#talent\/([^/]+)$/);
  if (match) {
    openProfile(decodeURIComponent(match[1]), false);
  } else if (window.location.hash.startsWith("#category/")) {
    const category = categoryFromSlug(window.location.hash.slice("#category/".length));
    if (category) {
      homePage.hidden = false;
      profilePage.hidden = true;
      setCategoryFilter(category);
      window.setTimeout(() => document.querySelector("#featured").scrollIntoView(), 0);
    } else {
      setCategoryFilter("");
      showHome("#categories", false);
    }
  } else {
    setCategoryFilter("");
    showHome(window.location.hash || "#home", false);
  }
}

function openQuote() {
  previousFocus = document.activeElement;
  quoteModal.classList.add("is-open");
  quoteModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  quoteModal.querySelector("select").focus();
}

function closeQuote() {
  quoteModal.classList.remove("is-open");
  quoteModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (previousFocus instanceof HTMLElement) previousFocus.focus();
}

function scrollToBooking() {
  document.querySelector("#booking-request").scrollIntoView({ behavior: "smooth" });
}

renderCategories();
renderTalent();
renderHeroDots();
renderTestimonial();
showHeroSlide(0);
renderRoute();

document.querySelector("#category-search").addEventListener("input", event => {
  categoryQuery = event.target.value;
  selectedCategory = "";
  renderCategories();
  renderTalent();
});

document.querySelector("#category-grid").addEventListener("click", event => {
  const button = event.target.closest("[data-category-choice]");
  if (!button) return;

  const category = button.dataset.categoryChoice;
  const nextCategory = selectedCategory === category ? "" : category;
  setCategoryFilter(nextCategory);
  history.pushState({}, "", nextCategory
    ? `#category/${categories.find(([name]) => name === nextCategory)[1]}`
    : "#categories"
  );
  document.querySelector("#featured").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#clear-category-filter").addEventListener("click", () => {
  setCategoryFilter("");
  history.pushState({}, "", "#categories");
  document.querySelector("#categories").scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("click", event => {
  const profileLink = event.target.closest("[data-profile]");
  if (profileLink) {
    event.preventDefault();
    openProfile(profileLink.dataset.profile);
    return;
  }

  const heroDot = event.target.closest("[data-hero-slide]");
  if (heroDot) showHeroSlide(Number(heroDot.dataset.heroSlide));

  const testimonialDot = event.target.closest("[data-testimonial]");
  if (testimonialDot) {
    testimonialIndex = Number(testimonialDot.dataset.testimonial);
    renderTestimonial();
  }

  const searchLink = event.target.closest("[data-search]");
  if (searchLink) document.querySelector("#search-input").value = searchLink.dataset.search;

  const menuToggle = event.target.closest(".menu-toggle");
  if (menuToggle) {
    const menu = document.querySelector(".mobile-menu");
    const isOpen = menu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  const dropdownToggle = event.target.closest(".nav-dropdown-toggle");
  if (dropdownToggle) {
    const menu = document.querySelector(".nav-dropdown-menu");
    menu.hidden = !menu.hidden;
    dropdownToggle.setAttribute("aria-expanded", String(!menu.hidden));
  }

  const languageToggle = event.target.closest(".language-toggle");
  if (languageToggle) {
    const menu = document.querySelector(".language-menu");
    menu.hidden = !menu.hidden;
    languageToggle.setAttribute("aria-expanded", String(!menu.hidden));
  }

  const languageChoice = event.target.closest("[data-language]");
  if (languageChoice) {
    const choices = {
      EN: ["🇺🇸", "EN"],
      ES: ["🇪🇸", "ES"],
      FR: ["🇫🇷", "FR"]
    };
    const [flag, code] = choices[languageChoice.dataset.language];
    document.querySelector(".language-toggle").innerHTML = `${flag} <b>${code}</b>⌃`;
    document.querySelector(".language-menu").hidden = true;
    document.querySelector(".language-toggle").setAttribute("aria-expanded", "false");
  }

  if (event.target.closest("[data-open-quote]")) openQuote();
  if (event.target.closest("[data-close-quote]")) closeQuote();
  if (event.target.closest("[data-open-booking]")) scrollToBooking();

  if (event.target.closest("[data-back-home]")) {
    showHome("#featured", true);
  }

  const mobileLink = event.target.closest(".mobile-menu a");
  if (mobileLink) {
    if (profilePage.hidden) {
      document.querySelector(".mobile-menu").classList.remove("is-open");
      document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
    } else {
      event.preventDefault();
      showHome(mobileLink.getAttribute("href"), true);
    }
  }

  const anchor = event.target.closest('a[href^="#"]');
  if (anchor && !profilePage.hidden && !anchor.matches("[data-profile]")) {
    event.preventDefault();
    showHome(anchor.getAttribute("href"), true);
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && quoteModal.classList.contains("is-open")) closeQuote();
});

document.querySelector("#talent-search").addEventListener("submit", event => {
  event.preventDefault();
  const query = document.querySelector("#search-input").value.trim().toLowerCase();

  if (!query) {
    document.querySelector("#search-input").focus();
    return;
  }

  const match = categories.find(([name]) => name.toLowerCase().includes(query));
  if (match) {
    setCategoryFilter(match[0]);
    document.querySelector("#featured").scrollIntoView({ behavior: "smooth" });
  } else {
    categoryQuery = query;
    selectedCategory = "";
    document.querySelector("#category-search").value = query;
    renderCategories();
    renderTalent();
    document.querySelector("#categories").scrollIntoView({ behavior: "smooth" });
  }
});

document.querySelector("#booking-form").addEventListener("submit", event => {
  event.preventDefault();
  event.currentTarget.hidden = true;
  document.querySelector("#booking-success").hidden = false;
  document.querySelector("#booking-success").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

document.querySelector("#quote-form").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#quote-success").hidden = false;
  event.currentTarget.hidden = true;
});

window.addEventListener("popstate", renderRoute);
window.addEventListener("hashchange", renderRoute);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(() => showHeroSlide(heroIndex + 1), 6500);
  window.setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    renderTestimonial();
  }, 6500);
}
