/* =========================================================
   Sugandha Journal — interactions & content
   ========================================================= */

(() => {
  "use strict";

  const posts = [
    {
      id: "sunset-ritual",
      tag: "Sunsets",
      date: "12 March 2026",
      read: "4 min read",
      title: "The 6 pm ritual: why Sugandha's sunset is worth the crowd",
      excerpt: "Everyone gathers at the same hour for the same orange sky — and somehow it never feels repetitive.",
      image: "assets/sunset-laboni.svg",
      alt: "Golden sunset over the water with umbrellas and silhouettes on the sand",
      body: [
        { p: "About an hour before sunset, the rhythm of Sugandha changes. The beach bikes slow down, the stall owners start lighting their lanterns, and couples, families and groups of friends drift toward the water's edge as if following an invisible bell. There is no ticket, no designated viewpoint — just a shared instinct to be standing on the sand when the sky turns copper." },
        { h3: "Where to stand" },
        { p: "The stretch around Sugandha Point gives you a wide, open view of the Bay of Bengal with the hills tucked behind you. Walk a little south toward Laboni Point if you want more room, or north toward Kolatoli if you plan to finish with dinner. The key is to arrive early enough to find a patch of sand you don't have to defend." },
        { quote: "The sun doesn't vanish so much as dissolve — first into the waves, then into the smoke rising from the fish stalls behind you." },
        { h3: "What to bring" },
        { p: "A light scarf for the breeze, a phone with the battery saved for the last ten minutes, and nothing you'd be upset to get sandy. Stay for twenty minutes after the sun goes down: the sky often puts on a quieter second act in shades of rose and deep blue, and the crowd thins just enough to hear the surf properly." }
      ]
    },
    {
      id: "seafood-guide",
      tag: "Food",
      date: "4 February 2026",
      read: "5 min read",
      title: "A beginner's guide to ordering seafood by the stalls",
      excerpt: "Charcoal smoke, trays of the day's catch, and the gentle art of getting a good supper without guesswork.",
      image: "assets/seafood-stalls.svg",
      alt: "Evening seafood stalls with striped awnings, glowing lanterns and grilled fish",
      body: [
        { p: "The approach to Sugandha Beach is a lesson in appetite. Stalls line the road with trays of silver fish, prawns, crab and squid, each one tended by someone who will happily tell you what came in that morning. If you've never ordered this way before, the whole thing is simpler than it looks." },
        { h3: "Pick, price, then sit" },
        { p: "Start by walking the length of the stalls without ordering. Look for a busy grill, clean trays and a crowd of locals — those are better signals than the loudest signboard. Point at what you want, ask the price per kilo or per portion, and check whether cooking is included before you settle in." },
        { h3: "What to order first" },
        { p: "Fried or grilled fish with rice is the classic introduction: crisp edges, a squeeze of lime, and plenty of mustard-oil flavour. Prawn curry and calamari are easy crowd-pleasers. If you're curious about <em>shutki</em> (dried fish), try a small portion alongside something familiar rather than making it the whole meal." },
        { quote: "Ask what's freshest today, then let the stall decide how to cook it. That is usually the best order you'll place." },
        { h3: "A few practical notes" },
        { p: "Bring small cash, go around 7 pm when the grills are warm but the queues aren't at their peak, and don't be shy about asking for less chilli. Eating with your hands is normal here — wash up at the stand before you start." }
      ]
    },
    {
      id: "laboni-kolatoli-walk",
      tag: "Walks",
      date: "21 January 2026",
      read: "3 min read",
      title: "Walking the sand from Laboni to Kolatoli",
      excerpt: "Twenty minutes of wet sand, fishing boats and coconut palms — the simplest way to understand the coastline.",
      image: "assets/beach-walk.svg",
      alt: "Quiet morning beach with footprints, palms, a bicycle and gentle surf",
      body: [
        { p: "The best way to feel the scale of Sugandha is on foot. Start at Laboni Point in the cool of the morning and walk north along the tideline toward Kolatoli. It is an easy, flat stretch of golden sand, and the whole walk takes roughly twenty to thirty minutes depending on how often you stop." },
        { h3: "What you'll pass" },
        { p: "Fishing boats pulled up near the water, teams mending nets, coconut palms leaning over the beach road, and small tea stalls that open early. Watch the foam line: the wet sand is firmer underfoot and gives you that satisfying squish with every step." },
        { quote: "A beach reveals different moods every hour. At 7 am it belongs to the fishermen; by 5 pm it belongs to everyone." },
        { h3: "Make it a habit" },
        { p: "Do the walk twice — once at sunrise and once just before dusk — and you'll understand why people return to this coast year after year. Wear sandals you can rinse off, keep an eye on the tide, and carry a bottle of water even when the air feels cool." }
      ]
    },
    {
      id: "market-after-dark",
      tag: "Notes",
      date: "9 December 2025",
      read: "4 min read",
      title: "After dark at Sugandha Beach Market",
      excerpt: "String lights, folded textiles, snacks in paper cones and the unhurried hum of an evening bazaar.",
      image: "assets/beach-market.svg",
      alt: "Colourful beach market stalls at dusk with string lights and hanging lamps",
      body: [
        { p: "When the sun drops, the energy doesn't disappear — it moves a few steps inland into Sugandha Beach Market. Strings of warm bulbs come on, stalls stack colourful fabrics and beachwear, and the smell of fried snacks mixes with the salty breeze." },
        { h3: "Wander without a list" },
        { p: "This is not a place to rush with a checklist. Browse the sunglasses and sarongs, pick up a packet of roasted nuts or a sweet treat, and watch families negotiating cheerfully over the day's purchases. Prices are usually flexible, and a friendly exchange is half the fun." },
        { h3: "Good to know" },
        { p: "The market is busiest from early evening onward, especially on weekends and during the winter holiday season. Keep valuables tucked away, carry small notes, and if you're staying nearby it's an easy stroll back to the beach road under the lights." },
        { quote: "Some places feel most like themselves after the sun goes down. Sugandha Beach Market is one of them." }
      ]
    },
    {
      id: "choosing-your-base",
      tag: "Planning",
      date: "27 November 2025",
      read: "4 min read",
      title: "Where to stay for a beach-first trip",
      excerpt: "Hotels, guesthouses and the small decision that shapes your entire pace: how close you are to the sand.",
      image: "assets/hero-beach.svg",
      alt: "Sugandha Beach at golden hour with palms, hills and fishing boats",
      body: [
        { p: "Cox's Bazar has places to stay for every budget, but for a Sugandha-focused trip the most useful question isn't about star ratings — it's how many minutes you are from the beach road." },
        { h3: "Stay near Sugandha or Laboni" },
        { p: "Being within a short walk of Sugandha Point means you can catch sunrise without arranging transport, pop back for an afternoon rest, and roll home after supper. Laboni Point is similarly convenient and a little calmer in parts. Kolatoli sits just north and is a good choice if you prefer a slightly quieter base." },
        { h3: "Booking thoughts" },
        { p: "November through February is peak season, so reserve ahead — especially for sea-view rooms and family stays. Ask whether the hotel has a generator, reliable water and a terrace or sea-facing breakfast spot; those small details matter more than a fancy lobby. Read recent reviews about noise, since beachfront nights can be lively." },
        { quote: "The luxury you'll remember most is being able to walk out in your sandals and reach the water in five minutes." }
      ]
    },
    {
      id: "packing-light",
      tag: "Tips",
      date: "14 October 2025",
      read: "3 min read",
      title: "Packing light for a day on the sand",
      excerpt: "A short, honest list of what actually earns a place in your beach bag — and what you can leave behind.",
      image: "assets/palm-cove.svg",
      alt: "Shaded palm canopy beside turquoise water and a sandy shore",
      body: [
        { p: "The secret to an easy beach day is not packing more — it is packing the few things that make the hours comfortable and then letting the day unfold." },
        { h3: "The small essentials" },
        { p: "Sunscreen, a hat, a reusable water bottle, a light towel and a dry bag or plastic sleeve for your phone. Add a book you don't mind getting a little sandy and a pair of sandals that can be rinsed clean. Modest, loose cotton clothing works beautifully in the coastal heat and fits comfortably with local customs." },
        { h3: "Leave behind" },
        { p: "Heavy coolers, glass bottles, anything valuable you'd worry about, and single-use plastic you'll have to carry back. There are tea stalls, coconut sellers and seafood grills along the beach, so you can travel light and still eat wonderfully." },
        { quote: "Bring curiosity, small cash and sun protection. The beach takes care of the rest." }
      ]
    }
  ];

  const gallery = [
    { src: "assets/hero-beach.svg", alt: "Sugandha Beach at golden hour with palms, hills and fishing boats", caption: "Golden hour on the shoreline", note: "Sugandha Point" },
    { src: "assets/seafood-stalls.svg", alt: "Evening seafood stalls with striped awnings and lanterns", caption: "Where supper begins", note: "Approach road" },
    { src: "assets/beach-walk.svg", alt: "Morning beach with footprints, palms and gentle surf", caption: "Footprints before breakfast", note: "Morning tide" },
    { src: "assets/sunset-laboni.svg", alt: "Copper sunset with umbrellas and silhouettes", caption: "The 6 pm crowd", note: "Toward Laboni" },
    { src: "assets/beach-market.svg", alt: "Colourful beach market stalls lit by string lights", caption: "Lanterns & market lanes", note: "After dark" },
    { src: "assets/palm-cove.svg", alt: "Palm shade beside turquoise water and green hills", caption: "A patch of palm shade", note: "Along the coast" }
  ];

  const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  /* ---------- Render journal cards ---------- */
  const postsGrid = document.getElementById("posts-grid");
  postsGrid.innerHTML = posts.map((post) => `
    <article class="post-card reveal">
      <div class="post-thumb">
        <img src="${post.image}" alt="${esc(post.alt)}" loading="lazy">
        <span class="post-tag">${esc(post.tag)}</span>
      </div>
      <div class="post-content">
        <div class="post-meta"><span>${esc(post.date)}</span><span class="dot">&bull;</span><span>${esc(post.read)}</span></div>
        <h3><a href="#journal" data-post="${post.id}">${esc(post.title)}</a></h3>
        <p>${esc(post.excerpt)}</p>
        <button class="read-link" type="button" data-post="${post.id}" aria-label="Read ${esc(post.title)}">Read story</button>
      </div>
    </article>
  `).join("");

  /* ---------- Render gallery ---------- */
  const galleryGrid = document.getElementById("gallery-grid");
  galleryGrid.innerHTML = gallery.map((item, index) => `
    <button class="gallery-item reveal" type="button" data-gallery="${index}" aria-label="View larger: ${esc(item.caption)}">
      <img src="${item.src}" alt="${esc(item.alt)}" loading="lazy">
      <span class="gallery-caption">${esc(item.caption)} <small>${esc(item.note)}</small></span>
    </button>
  `).join("");

  /* ---------- Modal helper ---------- */
  let lastFocused = null;
  function openModal(modal) {
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }
  function closeModal(modal) {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  const articleModal = document.getElementById("article-modal");
  const articleBody = document.getElementById("article-body");

  function openArticle(id) {
    const post = posts.find((p) => p.id === id);
    if (!post) return;
    const blocks = post.body.map((block) => {
      if (block.h3) return `<h3>${esc(block.h3)}</h3>`;
      if (block.quote) return `<blockquote>${esc(block.quote)}</blockquote>`;
      return `<p>${block.p}</p>`; // authored content allows <em>
    }).join("");
    articleBody.innerHTML = `
      <img class="article-cover" src="${post.image}" alt="${esc(post.alt)}">
      <p class="eyebrow">${esc(post.tag)}</p>
      <h2 id="article-modal-title">${esc(post.title)}</h2>
      <div class="article-meta">${esc(post.date)} &nbsp;&bull;&nbsp; ${esc(post.read)} &nbsp;&bull;&nbsp; Sugandha Journal</div>
      ${blocks}
    `;
    openModal(articleModal);
    articleModal.querySelector(".modal-card").scrollTop = 0;
  }

  // Delegated clicks for story links and buttons
  document.addEventListener("click", (e) => {
    const postTrigger = e.target.closest("[data-post]");
    if (postTrigger) {
      e.preventDefault();
      openArticle(postTrigger.dataset.post);
      return;
    }
    const galleryTrigger = e.target.closest("[data-gallery]");
    if (galleryTrigger) {
      const item = gallery[Number(galleryTrigger.dataset.gallery)];
      const image = document.getElementById("lightbox-image");
      image.src = item.src;
      image.alt = item.alt;
      document.getElementById("lightbox-caption").textContent = `${item.caption} — ${item.note}`;
      openModal(document.getElementById("lightbox"));
      return;
    }
    if (e.target.closest("[data-close-modal]")) {
      const modal = e.target.closest(".modal");
      if (modal) closeModal(modal);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal:not([hidden])").forEach(closeModal);
    }
    // Simple focus trap for open modals
    if (e.key === "Tab") {
      const modal = document.querySelector(".modal:not([hidden])");
      if (!modal) return;
      const focusables = modal.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])");
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Field guide tabs ---------- */
  const tabs = Array.from(document.querySelectorAll(".tab"));
  const panels = Array.from(document.querySelectorAll(".tab-panel"));
  function activateTab(tab) {
    tabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      const active = panel.id === tab.getAttribute("aria-controls");
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }
  tabs.forEach((tab, index) => {
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(index + 1) % tabs.length];
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); activateTab(next); next.focus(); }
    });
  });

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    navToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    siteNav.classList.toggle("is-open", !open);
  });
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
      siteNav.classList.remove("is-open");
    });
  });

  /* ---------- Scroll: header shadow, progress, active nav ---------- */
  const header = document.querySelector(".site-header");
  const progress = document.getElementById("reading-progress");
  const navLinks = Array.from(siteNav.querySelectorAll("a[href^='#']"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (scrollTop / max) * 100 : 0}%`;
    header.classList.toggle("is-scrolled", scrollTop > 12);

    let current = "";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 140) current = `#${section.id}`;
    });
    navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Postcard form ---------- */
  const form = document.getElementById("postcard-form");
  const feedback = document.getElementById("form-feedback");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll("[required]").forEach((input) => {
      const field = input.closest(".field");
      let error = field.querySelector(".field-error");
      let message = "";
      const value = input.value.trim();
      if (!value) message = "Please fill this in.";
      else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Please enter a valid email address.";
      field.classList.toggle("is-invalid", Boolean(message));
      input.setAttribute("aria-invalid", String(Boolean(message)));
      if (message) {
        valid = false;
        if (!error) {
          error = document.createElement("span");
          error.className = "field-error";
          field.appendChild(error);
        }
        error.textContent = message;
      } else if (error) {
        error.remove();
      }
    });
    if (!valid) {
      feedback.textContent = "A couple of details need a look before sending.";
      feedback.classList.add("is-error");
      form.querySelector(".is-invalid input, .is-invalid textarea").focus();
      return;
    }
    const name = form.elements.name.value.trim();
    feedback.classList.remove("is-error");
    feedback.textContent = `Thanks, ${name}! Your postcard is ready — this demo keeps it right here in your browser.`;
    form.reset();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
