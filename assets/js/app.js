/* ==========================================================================
   NOLI'S CLOSET — Site behaviour
   Cart, wishlist, catalogue filtering, quick view, forms and navigation.
   ========================================================================== */

(function () {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const money = (value) => SITE.currency + " " + Number(value).toLocaleString("en-US");

  const icon = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.8 8h12.4l1.1 12.2a.8.8 0 0 1-.8.8H5.5a.8.8 0 0 1-.8-.8L5.8 8Z"/><path d="M9 8V6.4a3 3 0 0 1 6 0V8"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3s-7.6-4.6-7.6-10A4.4 4.4 0 0 1 12 7.2a4.4 4.4 0 0 1 7.6 3.1c0 5.4-7.6 10-7.6 10Z" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.4"/><path d="m16 16 4.2 4.2"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" aria-hidden="true"><path d="M3.5 7.5h17M3.5 12h17M3.5 16.5h17"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9 2.9-6Z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15L2 22l5.1-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .9.9-3-.2-.3a8.2 8.2 0 1 1 6.8 3.8Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.1-.2 0-.4.1-.5l.5-.6c.2-.2.2-.4.1-.6l-.8-1.7c-.1-.3-.3-.3-.5-.3h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 10.4 10.4 0 0 0 4 3.5 6 6 0 0 0 2.7.6 2.4 2.4 0 0 0 1.8-.8 2 2 0 0 0 .4-1.4c0-.2-.2-.3-.4-.4Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.4 2 1.7 3.4 3.9 3.6v2.7a7 7 0 0 1-3.9-1.2v6.2a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v2.8a3.1 3.1 0 1 0 2.2 3V3h2.8Z"/></svg>',
    snapchat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2c2.4 0 4 1.7 4 4.2 0 1.2-.1 2.3.2 3 .2.5.7.8 1.4 1 .8.2.9.9.3 1.2-.7.4-1.5.4-1.7 1.1-.1.5.4 1.2 1.1 1.8.9.8 1.7 1 1.7 1.4 0 .7-1.9.7-2.4 1.2-.3.3-.2.8-.6 1-.4.2-1.2-.1-2-.1-1.6 0-2.9 1.3-4 1.3s-2.4-1.3-4-1.3c-.8 0-1.6.3-2 .1-.4-.2-.3-.7-.6-1-.5-.5-2.4-.5-2.4-1.2 0-.4.8-.6 1.7-1.4.7-.6 1.2-1.3 1.1-1.8-.2-.7-1-.7-1.7-1.1-.6-.3-.5-1 .3-1.2.7-.2 1.2-.5 1.4-1 .3-.7.2-1.8.2-3 0-2.5 1.6-4.2 4-4.2Z"/></svg>',
  };

  const categoryLabel = (key) => {
    const category = CATEGORIES.find((item) => item.key === key);
    return category ? category.label : key;
  };

  const productById = (id) => PRODUCTS.find((product) => product.id === id);

  /* ------------------------------------------------------------------------
     Supabase catalogue
     Filled in via supabase-config.js. When it is connected the shop shows the
     live products table; on any error it quietly uses the local fallback in
     data.js so the storefront never appears broken.
     ------------------------------------------------------------------------ */

  const SUPABASE_CONFIG = window.SUPABASE_CONFIG || {};
  const db =
    window.supabase && SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey
      ? window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey)
      : null;

  function mapProduct(row) {
    const colors = Array.isArray(row.colors) ? row.colors.filter((color) => color && color.hex) : [];
    const sizes = Array.isArray(row.sizes) ? row.sizes.filter(Boolean) : [];
    return {
      id: row.slug || row.id,
      name: row.name,
      category: row.category,
      price: Number(row.price),
      compareAt: row.compare_at_price != null ? Number(row.compare_at_price) : undefined,
      image: row.image_url || "assets/images/hero.jpg",
      alt: row.name + " — " + categoryLabel(row.category),
      badge: row.badge || "",
      featured: Boolean(row.featured),
      colors: colors.length ? colors : [{ name: "As shown", hex: "#d8c3a7" }],
      sizes: sizes.length ? sizes : ["XS", "S", "M", "L", "XL"],
      description: row.description || "",
      fabric: row.fabric || "",
      care: row.care || "",
      fit: row.fit || "",
    };
  }

  async function loadCatalogue() {
    if (!db) return false;
    try {
      const { data, error } = await db
        .from("products")
        .select("*")
        .eq("active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (error) throw error;
      if (!Array.isArray(data)) return false;
      // The house sells dresses only: ignore any stale non-dress rows that may
      // still be active in the database.
      const dressCategories = CATEGORIES.filter((category) => category.key !== "all").map(
        (category) => category.key
      );
      PRODUCTS = data
        .filter((row) => dressCategories.includes(row.category))
        .map(mapProduct);
      return true;
    } catch (error) {
      console.warn("Noli's Closet: using the offline catalogue.", error);
      return false;
    }
  }

  /* ------------------------------------------------------------------------
     Storage
     ------------------------------------------------------------------------ */

  function readStore(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* Storage may be unavailable — the session still works in memory. */
    }
  }

  let cart = readStore("nolis-cart-v1", []).filter((line) => {
    return line && productById(line.id) && typeof line.qty === "number" && line.qty > 0;
  });

  let wishlist = readStore("nolis-wishlist-v1", []).filter((id) => productById(id));

  function revalidateStorage() {
    cart = cart.filter(
      (line) => line && productById(line.id) && typeof line.qty === "number" && line.qty > 0
    );
    wishlist = wishlist.filter((id) => productById(id));
    writeStore("nolis-cart-v1", cart);
    writeStore("nolis-wishlist-v1", wishlist);
  }

  /* ------------------------------------------------------------------------
     Shared UI state
     ------------------------------------------------------------------------ */

  let lastFocused = null;
  let toastTimer = null;
  let currentProduct = null;
  let currentSize = null;

  function lockBody() {
    document.body.classList.add("is-locked");
  }

  function unlockBody() {
    const navOpen = $(".mobile-nav.is-open");
    const cartOpen = $(".cart-drawer.is-open");
    const modalOpen = $(".product-modal.is-open");
    if (!navOpen && !cartOpen && !modalOpen) {
      document.body.classList.remove("is-locked");
    }
  }

  function toast(message) {
    let node = $(".toast");
    if (!node) {
      node = document.createElement("div");
      node.className = "toast";
      node.setAttribute("role", "status");
      node.setAttribute("aria-live", "polite");
      document.body.appendChild(node);
    }
    node.innerHTML = icon.check + "<span></span>";
    $("span", node).textContent = message;
    node.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => node.classList.remove("is-visible"), 3200);
  }

  function focusFirst(container) {
    const target = container.querySelector(
      "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
    );
    if (target) {
      window.setTimeout(() => target.focus({ preventScroll: true }), 60);
    }
  }

  function trapFocus(event, container) {
    if (event.key !== "Tab") return;
    const focusable = $$(
      "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
      container
    ).filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Header, navigation and reveal
     ------------------------------------------------------------------------ */

  function initChrome() {
    const header = $(".site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const mobileNav = $(".mobile-nav");
    const openNav = () => {
      if (!mobileNav) return;
      lastFocused = document.activeElement;
      mobileNav.classList.add("is-open");
      mobileNav.setAttribute("aria-hidden", "false");
      $$("[data-nav-open]").forEach((button) => button.setAttribute("aria-expanded", "true"));
      lockBody();
      focusFirst(mobileNav);
    };
    const closeNav = () => {
      if (!mobileNav) return;
      mobileNav.classList.remove("is-open");
      mobileNav.setAttribute("aria-hidden", "true");
      $$("[data-nav-open]").forEach((button) => button.setAttribute("aria-expanded", "false"));
      unlockBody();
      if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
    };

    $$("[data-nav-open]").forEach((button) => button.addEventListener("click", openNav));
    $$("[data-nav-close]").forEach((button) => button.addEventListener("click", closeNav));
    if (mobileNav) {
      $$("a", mobileNav).forEach((link) => link.addEventListener("click", closeNav));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (mobileNav && mobileNav.classList.contains("is-open")) {
          closeNav();
          return;
        }
        closeCart();
        closeModal();
      }
    });

    $$("[data-year]").forEach((node) => {
      node.textContent = new Date().getFullYear();
    });

    const revealNodes = $$("[data-reveal]");
    if ("IntersectionObserver" in window && revealNodes.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealNodes.forEach((node, index) => {
        node.style.setProperty("--reveal-delay", (index % 4) * 70 + "ms");
        observer.observe(node);
      });
      window.setTimeout(() => {
        revealNodes.forEach((node) => node.classList.add("is-visible"));
      }, 1400);
    } else {
      revealNodes.forEach((node) => node.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     Wishlist
     ------------------------------------------------------------------------ */

  function isSaved(id) {
    return wishlist.includes(id);
  }

  function syncWishlistUI() {
    $$("[data-wish]").forEach((button) => {
      const saved = isSaved(button.dataset.wish);
      button.classList.toggle("is-saved", saved);
      button.setAttribute("aria-pressed", saved ? "true" : "false");
      const product = productById(button.dataset.wish);
      if (product) {
        button.setAttribute(
          "aria-label",
          (saved ? "Remove " : "Save ") + product.name + (saved ? " from wishlist" : " to wishlist")
        );
      }
    });
    $$("[data-wish-count]").forEach((node) => {
      node.textContent = wishlist.length;
      node.hidden = wishlist.length === 0;
    });
  }

  function toggleWishlist(id) {
    const product = productById(id);
    if (!product) return;
    if (isSaved(id)) {
      wishlist = wishlist.filter((item) => item !== id);
      toast("Removed from your saved dresses");
    } else {
      wishlist = wishlist.concat(id);
      toast("Saved " + product.name);
    }
    writeStore("nolis-wishlist-v1", wishlist);
    syncWishlistUI();
    if (typeof window.nolisRefreshShop === "function") window.nolisRefreshShop();
  }

  /* ------------------------------------------------------------------------
     Cart
     ------------------------------------------------------------------------ */

  function cartCount() {
    return cart.reduce((total, line) => total + line.qty, 0);
  }

  function cartSubtotal() {
    return cart.reduce((total, line) => {
      const product = productById(line.id);
      return product ? total + product.price * line.qty : total;
    }, 0);
  }

  function saveCart() {
    writeStore("nolis-cart-v1", cart);
    syncCartUI();
  }

  function addToCart(id, size, qty = 1) {
    const product = productById(id);
    if (!product) return;
    const resolvedSize = size || (product.sizes.length === 1 ? product.sizes[0] : "");
    if (!resolvedSize) {
      toast("Please choose a size first");
      return;
    }
    const existing = cart.find((line) => line.id === id && line.size === resolvedSize);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 20);
    } else {
      cart.push({ id: id, size: resolvedSize, qty: qty });
    }
    saveCart();
    toast(product.name + " added to your bag");
    openCart();
  }

  function changeQty(index, delta) {
    const line = cart[index];
    if (!line) return;
    line.qty += delta;
    if (line.qty < 1) {
      cart.splice(index, 1);
    }
    if (!cart.length) {
      saveCart();
    } else {
      saveCart();
    }
  }

  function removeLine(index) {
    const line = cart[index];
    if (!line) return;
    cart.splice(index, 1);
    saveCart();
    toast("Item removed from your bag");
  }

  function buildCartDrawer() {
    if ($(".cart-drawer")) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML =
      '<div class="drawer-backdrop" data-cart-backdrop></div>' +
      '<aside class="cart-drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true">' +
      '  <div class="drawer-head">' +
      '    <h2 id="cart-title">Your bag <span data-cart-label></span></h2>' +
      '    <button class="drawer-close" type="button" data-cart-close aria-label="Close bag">' +
      icon.close +
      "    </button>" +
      "  </div>" +
      '  <div class="drawer-body" data-cart-body></div>' +
      '  <div class="drawer-foot" data-cart-foot>' +
      '    <div class="cart-total"><span>Subtotal</span><strong data-cart-total>GH₵ 0</strong></div>' +
      '    <p class="drawer-note">Delivery is calculated on confirmation. Complimentary delivery within Accra on orders over GH₵800.</p>' +
      '    <button class="btn btn--full" type="button" data-checkout>Complete order on WhatsApp ' +
      icon.whatsapp +
      "</button>" +
      "  </div>" +
      "</aside>";
    document.body.appendChild(wrapper);

    $("[data-cart-backdrop]").addEventListener("click", closeCart);
    $("[data-cart-close]").addEventListener("click", closeCart);
    $("[data-checkout]").addEventListener("click", checkout);

    $("[data-cart-body]").addEventListener("click", (event) => {
      const qtyButton = event.target.closest("[data-qty]");
      if (qtyButton) {
        const index = Number(qtyButton.dataset.index);
        changeQty(index, Number(qtyButton.dataset.qty));
        return;
      }
      const removeButton = event.target.closest("[data-remove]");
      if (removeButton) {
        removeLine(Number(removeButton.dataset.remove));
      }
    });

    renderCart();
  }

  function renderCart() {
    const body = $("[data-cart-body]");
    const foot = $("[data-cart-foot]");
    if (!body || !foot) return;

    const count = cartCount();
    const label = $("[data-cart-label]");
    if (label) label.textContent = count ? "(" + count + ")" : "";

    if (!cart.length) {
      body.innerHTML =
        '<div class="cart-empty">' +
        icon.bag +
        "<h3>Your bag is waiting</h3>" +
        "<p>Beautiful dresses sell quickly. Explore the collection and add your favourites here.</p>" +
        '<a class="btn btn--outline btn--small" href="shop.html">Explore the collection</a>' +
        "</div>";
      foot.hidden = true;
      return;
    }

    foot.hidden = false;
    body.innerHTML = cart
      .map((line, index) => {
        const product = productById(line.id);
        if (!product) return "";
        return (
          '<article class="cart-line">' +
          '<img src="' +
          product.image +
          '" alt="' +
          product.alt +
          '" width="160" height="208" loading="lazy">' +
          '<div class="cart-line-info">' +
          '<div class="cart-line-top">' +
          '<div><h3 class="cart-line-name">' +
          product.name +
          '</h3><p class="cart-line-meta">Size ' +
          line.size +
          " · " +
          product.colors[0].name +
          "</p></div>" +
          '<span class="cart-line-price">' +
          money(product.price * line.qty) +
          "</span>" +
          "</div>" +
          '<div class="cart-line-foot">' +
          '<div class="qty">' +
          '<button type="button" data-qty="-1" data-index="' +
          index +
          '" aria-label="Decrease quantity">' +
          icon.minus +
          "</button>" +
          "<span>" +
          line.qty +
          "</span>" +
          '<button type="button" data-qty="1" data-index="' +
          index +
          '" aria-label="Increase quantity">' +
          icon.plus +
          "</button>" +
          "</div>" +
          '<button class="cart-remove" type="button" data-remove="' +
          index +
          '">Remove</button>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    const total = $("[data-cart-total]");
    if (total) total.textContent = money(cartSubtotal());
  }

  function syncCartUI() {
    renderCart();
    $$("[data-cart-count]").forEach((node) => {
      const count = cartCount();
      node.textContent = count;
      node.hidden = count === 0;
    });
  }

  function openCart() {
    buildCartDrawer();
    const drawer = $(".cart-drawer");
    const backdrop = $("[data-cart-backdrop]");
    if (!drawer) return;
    lastFocused = document.activeElement;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    if (backdrop) backdrop.classList.add("is-open");
    lockBody();
    focusFirst(drawer);
  }

  function closeCart() {
    const drawer = $(".cart-drawer");
    const backdrop = $("[data-cart-backdrop]");
    if (!drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    if (backdrop) backdrop.classList.remove("is-open");
    unlockBody();
    if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
  }

  function checkout() {
    if (!cart.length) return;
    const lines = cart.map((line) => {
      const product = productById(line.id);
      if (!product) return "";
      return (
        "• " +
        product.name +
        " — Size " +
        line.size +
        " × " +
        line.qty +
        " — " +
        money(product.price * line.qty)
      );
    });
    const message =
      "Hello Noli's Closet! I'd like to place an order:\n\n" +
      lines.join("\n") +
      "\n\nSubtotal: " +
      money(cartSubtotal()) +
      "\n\nName:\nDelivery area:\nPreferred delivery date:\n\nThank you!";
    window.open(
      "https://wa.me/" + SITE.whatsappNumber + "?text=" + encodeURIComponent(message),
      "_blank",
      "noopener"
    );
  }

  /* ------------------------------------------------------------------------
     Product cards
     ------------------------------------------------------------------------ */

  function swatches(product) {
    return product.colors
      .map(
        (color) =>
          '<span class="swatch" style="background:' +
          color.hex +
          '" title="' +
          color.name +
          '"></span>'
      )
      .join("");
  }

  function cardTemplate(product) {
    const badge = product.badge
      ? '<span class="product-badge' +
        (product.badge === "Last pieces" ? " product-badge--sale" : "") +
        '">' +
        product.badge +
        "</span>"
      : "";
    const compare = product.compareAt
      ? "<del>" + money(product.compareAt) + "</del>"
      : "";
    return (
      '<article class="product-card" data-product="' +
      product.id +
      '">' +
      '  <div class="product-media">' +
      '    <a href="#" class="product-open" data-quick="' +
      product.id +
      '" aria-label="View ' +
      product.name +
      '">' +
      '      <img src="' +
      product.image +
      '" alt="' +
      product.alt +
      '" width="896" height="1120" loading="lazy">' +
      "    </a>" +
      badge +
      '    <button class="wish-btn" type="button" data-wish="' +
      product.id +
      '" aria-label="Save ' +
      product.name +
      ' to wishlist" aria-pressed="false">' +
      icon.heart +
      "</button>" +
      '    <button class="quick-add" type="button" data-quick="' +
      product.id +
      '">' +
      icon.plus +
      " Quick view</button>" +
      "  </div>" +
      '  <div class="product-info">' +
      '    <span class="product-cat">' +
      categoryLabel(product.category) +
      "</span>" +
      '    <h3 class="product-name"><a href="#" data-quick="' +
      product.id +
      '">' +
      product.name +
      "</a></h3>" +
      '    <div class="product-price-row">' +
      '      <span class="product-price">' +
      money(product.price) +
      compare +
      "</span>" +
      '      <span class="swatches" aria-hidden="true">' +
      swatches(product) +
      "</span>" +
      "    </div>" +
      "  </div>" +
      "</article>"
    );
  }

  function renderFeatured() {
    const grid = $("[data-featured]");
    if (!grid) return;
    const featured = PRODUCTS.filter((product) => product.featured).slice(0, 4);
    grid.innerHTML = featured.map(cardTemplate).join("");
    syncWishlistUI();
  }

  /* ------------------------------------------------------------------------
     Quick view
     ------------------------------------------------------------------------ */

  function buildModal() {
    if ($(".product-modal")) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML =
      '<div class="modal-backdrop" data-modal-backdrop></div>' +
      '<div class="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-hidden="true">' +
      '  <button class="modal-close" type="button" data-modal-close aria-label="Close product details">' +
      icon.close +
      "  </button>" +
      '  <div data-modal-content></div>' +
      "</div>";
    document.body.appendChild(wrapper);
    $("[data-modal-backdrop]").addEventListener("click", closeModal);
    $("[data-modal-close]").addEventListener("click", closeModal);
  }

  function openProduct(id) {
    const product = productById(id);
    if (!product) return;
    buildModal();
    currentProduct = product;
    currentSize = product.sizes.length === 1 ? product.sizes[0] : null;

    const content = $("[data-modal-content]");
    content.innerHTML =
      '<div class="modal-grid">' +
      '  <div class="modal-media"><img src="' +
      product.image +
      '" alt="' +
      product.alt +
      '" width="896" height="1120"></div>' +
      '  <div class="modal-content">' +
      '    <span class="product-cat">' +
      categoryLabel(product.category) +
      "</span>" +
      '    <h2 id="modal-title">' +
      product.name +
      "</h2>" +
      '    <p class="modal-price">' +
      money(product.price) +
      (product.compareAt ? "<del>" + money(product.compareAt) + "</del>" : "") +
      "</p>" +
      '    <p class="modal-desc">' +
      product.description +
      "</p>" +
      (product.sizes.length > 1
        ? '    <div class="option-block"><div class="option-label"><span>Size</span>' +
          '<button type="button" data-size-guide>Size guide</button></div>' +
          '<div class="size-options" role="group" aria-label="Choose a size">' +
          product.sizes
            .map(
              (size) =>
                '<button class="size-btn" type="button" data-size="' +
                size +
                '" aria-pressed="false">' +
                size +
                "</button>"
            )
            .join("") +
          "</div></div>"
        : "") +
      '    <div class="modal-actions">' +
      '      <button class="btn" type="button" data-modal-add>Add to bag ' +
      icon.bag +
      "</button>" +
      '      <button class="wish-btn" type="button" data-wish="' +
      product.id +
      '" aria-label="Save ' +
      product.name +
      ' to wishlist" aria-pressed="false">' +
      icon.heart +
      "</button>" +
      "    </div>" +
      '    <div class="modal-meta">' +
      "      <div><strong>Fabric</strong><span>" +
      product.fabric +
      "</span></div>" +
      "      <div><strong>Fit</strong><span>" +
      product.fit +
      "</span></div>" +
      "      <div><strong>Care</strong><span>" +
      product.care +
      "</span></div>" +
      "      <div><strong>Delivery</strong><span>Accra 24–48 hours · nationwide &amp; worldwide quoted on WhatsApp.</span></div>" +
      "    </div>" +
      '    <div class="size-guide" data-size-guide-panel hidden>' +
      "      <table><caption>Body measurements in inches</caption><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th></tr></thead>" +
      "      <tbody><tr><td>XS</td><td>32</td><td>25</td><td>35</td></tr><tr><td>S</td><td>34</td><td>27</td><td>37</td></tr><tr><td>M</td><td>36</td><td>29</td><td>39</td></tr><tr><td>L</td><td>38</td><td>31</td><td>41</td></tr><tr><td>XL</td><td>40</td><td>33</td><td>43</td></tr><tr><td>XXL</td><td>42</td><td>35</td><td>45</td></tr></tbody></table>" +
      "    </div>" +
      "  </div>" +
      "</div>";

    const modal = $(".product-modal");
    const backdrop = $("[data-modal-backdrop]");
    lastFocused = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    if (backdrop) backdrop.classList.add("is-open");
    document.body.classList.add("is-locked");
    focusFirst(modal);

    const sizeButtons = $$("[data-size]", content);
    sizeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        currentSize = button.dataset.size;
        sizeButtons.forEach((item) =>
          item.setAttribute("aria-pressed", item === button ? "true" : "false")
        );
      });
    });

    $("[data-modal-add]", content).addEventListener("click", () => {
      if (currentProduct.sizes.length > 1 && !currentSize) {
        toast("Please choose a size first");
        const group = $(".size-options", content);
        if (group) {
          group.animate(
            [
              { transform: "translateX(0)" },
              { transform: "translateX(-4px)" },
              { transform: "translateX(4px)" },
              { transform: "translateX(0)" },
            ],
            { duration: 220 }
          );
        }
        return;
      }
      addToCart(currentProduct.id, currentSize);
      closeModal();
    });

    const guideButton = $("[data-size-guide]", content);
    if (guideButton) {
      guideButton.addEventListener("click", () => {
        const panel = $("[data-size-guide-panel]", content);
        if (!panel) return;
        panel.hidden = !panel.hidden;
        guideButton.textContent = panel.hidden ? "Size guide" : "Hide size guide";
      });
    }

    syncWishlistUI();
  }

  function closeModal() {
    const modal = $(".product-modal");
    const backdrop = $("[data-modal-backdrop]");
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (backdrop) backdrop.classList.remove("is-open");
    const wishButton = $("[data-wish]", modal);
    if (wishButton) wishButton.blur();
    unlockBody();
    if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------------------
     Shop page
     ------------------------------------------------------------------------ */

  function initShop() {
    const grid = $("[data-shop-grid]");
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const state = {
      category: params.get("category") && CATEGORIES.some((c) => c.key === params.get("category"))
        ? params.get("category")
        : "all",
      size: "all",
      price: "all",
      sort: "featured",
      q: "",
      saved: params.get("saved") === "1",
    };

    const chipsWrap = $("[data-filter-chips]");
    const countNode = $("[data-results-count]");
    const activeWrap = $("[data-active-filters]");
    const sortSelect = $("[data-sort]");
    const sizeSelect = $("[data-size-filter]");
    const priceSelect = $("[data-price-filter]");
    const searchInput = $("[data-search-input]");
    const searchPanel = $("[data-search-panel]");

    if (chipsWrap) {
      chipsWrap.innerHTML =
        CATEGORIES.map(
          (category) =>
            '<button class="chip" type="button" data-category="' +
            category.key +
            '" aria-pressed="' +
            (state.category === category.key ? "true" : "false") +
            '">' +
            category.label +
            "</button>"
        ).join("") +
        '<button class="chip chip--saved" type="button" data-saved-filter aria-pressed="' +
        (state.saved ? "true" : "false") +
        '">' +
        icon.heart +
        " Saved</button>";

      chipsWrap.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-category]");
        if (chip) {
          state.category = chip.dataset.category;
          $$("[data-category]", chipsWrap).forEach((item) =>
            item.setAttribute("aria-pressed", item === chip ? "true" : "false")
          );
          update();
          return;
        }
        const savedChip = event.target.closest("[data-saved-filter]");
        if (savedChip) {
          state.saved = !state.saved;
          savedChip.setAttribute("aria-pressed", state.saved ? "true" : "false");
          update();
        }
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        update();
      });
    }

    if (sizeSelect) {
      sizeSelect.addEventListener("change", () => {
        state.size = sizeSelect.value;
        update();
      });
    }

    if (priceSelect) {
      priceSelect.addEventListener("change", () => {
        state.price = priceSelect.value;
        update();
      });
    }

    const searchToggle = $("[data-search-toggle]");
    if (searchToggle) {
      searchToggle.addEventListener("click", () => {
        if (!searchPanel) return;
        const isOpen = searchPanel.classList.toggle("is-open");
        searchToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        if (isOpen && searchInput) searchInput.focus();
      });
    }
    const searchClose = $("[data-search-close]");
    if (searchClose) {
      searchClose.addEventListener("click", () => {
        if (!searchPanel) return;
        searchPanel.classList.remove("is-open");
        if (searchToggle) searchToggle.setAttribute("aria-expanded", "false");
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.q = searchInput.value.trim().toLowerCase();
        update();
      });
    }

    function matchesPrice(product) {
      if (state.price === "under-800") return product.price < 800;
      if (state.price === "800-1200") return product.price >= 800 && product.price <= 1200;
      if (state.price === "over-1200") return product.price > 1200;
      return true;
    }

    function visibleProducts() {
      let list = PRODUCTS.filter((product) => {
        if (state.category !== "all" && product.category !== state.category) return false;
        if (state.size !== "all" && !product.sizes.includes(state.size)) return false;
        if (!matchesPrice(product)) return false;
        if (state.saved && !isSaved(product.id)) return false;
        if (state.q) {
          const haystack = (
            product.name +
            " " +
            product.description +
            " " +
            categoryLabel(product.category) +
            " " +
            product.colors.map((c) => c.name).join(" ")
          ).toLowerCase();
          if (!haystack.includes(state.q)) return false;
        }
        return true;
      });

      if (state.sort === "price-asc") list = list.slice().sort((a, b) => a.price - b.price);
      if (state.sort === "price-desc") list = list.slice().sort((a, b) => b.price - a.price);
      if (state.sort === "newest") {
        list = list.slice().sort((a, b) => {
          const aNew = a.badge === "New in" ? 0 : 1;
          const bNew = b.badge === "New in" ? 0 : 1;
          return aNew - bNew;
        });
      }
      if (state.sort === "name") list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
      return list;
    }

    function renderActive() {
      if (!activeWrap) return;
      const tags = [];
      if (state.category !== "all") {
        tags.push({
          label: categoryLabel(state.category),
          action: "category",
        });
      }
      if (state.size !== "all") tags.push({ label: "Size " + state.size, action: "size" });
      if (state.price !== "all") {
        const label =
          state.price === "under-800"
            ? "Under GH₵800"
            : state.price === "800-1200"
            ? "GH₵800–1,200"
            : "Over GH₵1,200";
        tags.push({ label: label, action: "price" });
      }
      if (state.q) tags.push({ label: '"' + state.q + '"', action: "q" });
      if (state.saved) tags.push({ label: "Saved dresses", action: "saved" });

      activeWrap.innerHTML =
        tags
          .map(
            (tag) =>
              '<span class="active-filter">' +
              tag.label +
              '<button type="button" data-clear="' +
              tag.action +
              '" aria-label="Remove ' +
              tag.label +
              ' filter">×</button></span>'
          )
          .join("") +
        (tags.length > 1
          ? '<button class="clear-filters" type="button" data-clear="all">Clear all</button>'
          : "");
    }

    function update() {
      const list = visibleProducts();
      grid.innerHTML = list.length
        ? list.map(cardTemplate).join("")
        : '<div class="empty-state" style="grid-column:1/-1">' +
          icon.search +
          "<h2>" +
          (state.saved && !state.q && state.category === "all" ? "Nothing saved yet" : "No dresses found") +
          "</h2>" +
          "<p>" +
          (state.saved
            ? "Tap the heart on any dress you love and it will be waiting for you here."
            : "Try a different category, size or price range — or clear your filters to see the full collection.") +
          "</p>" +
          '<button class="btn btn--outline btn--small" type="button" data-clear="all">View the full collection</button>' +
          "</div>";

      if (countNode) {
        countNode.textContent = list.length + (list.length === 1 ? " dress" : " dresses");
      }
      renderActive();
      syncWishlistUI();
    }

    if (activeWrap) {
      activeWrap.addEventListener("click", (event) => {
        const clear = event.target.closest("[data-clear]");
        if (!clear) return;
        const action = clear.dataset.clear;
        if (action === "category" || action === "all") {
          state.category = "all";
          $$("[data-category]", chipsWrap).forEach((item) =>
            item.setAttribute("aria-pressed", item.dataset.category === "all" ? "true" : "false")
          );
        }
        if (action === "size" || action === "all") {
          state.size = "all";
          if (sizeSelect) sizeSelect.value = "all";
        }
        if (action === "price" || action === "all") {
          state.price = "all";
          if (priceSelect) priceSelect.value = "all";
        }
        if (action === "q" || action === "all") {
          state.q = "";
          if (searchInput) searchInput.value = "";
        }
        if (action === "saved" || action === "all") {
          state.saved = false;
          const savedChip = $("[data-saved-filter]", chipsWrap);
          if (savedChip) savedChip.setAttribute("aria-pressed", "false");
        }
        update();
      });
    }

    window.nolisRefreshShop = update;
    update();

    if (state.saved) {
      toast("Showing your saved dresses");
    }
  }

  /* ------------------------------------------------------------------------
     Forms
     ------------------------------------------------------------------------ */

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function initNewsletter() {
    $$("[data-newsletter]").forEach((form) => {
      const status = $("[data-newsletter-status]", form);
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const input = $("input[type='email']", form);
        if (!input) return;
        const email = input.value.trim();
        if (!emailPattern.test(email)) {
          if (status) {
            status.textContent = "Please enter a valid email address.";
            status.classList.add("is-visible", "is-error");
          }
          input.focus();
          return;
        }

        if (db) {
          const button = $("button[type='submit']", form);
          if (button) button.disabled = true;
          const { error } = await db.from("subscribers").insert({ email: email });
          if (button) button.disabled = false;
          if (error && error.code !== "23505") {
            console.warn("Noli's Closet: could not save the sign-up.", error);
            if (status) {
              status.textContent = "We couldn't add you just now. Please try again in a moment.";
              status.classList.add("is-visible", "is-error");
            }
            return;
          }
        }

        if (status) {
          status.textContent =
            "You're on the list — watch your inbox for new arrivals and private previews.";
          status.classList.add("is-visible");
          status.classList.remove("is-error");
        }
        form.reset();
      });
    });
  }

  function initContactForm() {
    const form = $("[data-contact-form]");
    if (!form) return;
    const success = $("[data-contact-success]");
    const waLink = $("[data-contact-wa]");

    const fields = {
      name: $("[name='name']", form),
      contact: $("[name='contact']", form),
      occasion: $("[name='occasion']", form),
      message: $("[name='message']", form),
    };

    function setError(field, message) {
      const wrap = field.closest(".form-field");
      if (!wrap) return;
      wrap.classList.toggle("has-error", Boolean(message));
      const error = $(".field-error", wrap);
      if (error && message) error.textContent = message;
      field.setAttribute("aria-invalid", message ? "true" : "false");
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;

      if (!fields.name.value.trim()) {
        setError(fields.name, "Please tell us your name.");
        valid = false;
      } else {
        setError(fields.name, "");
      }

      if (!fields.contact.value.trim()) {
        setError(fields.contact, "Add a phone number or email so we can reply.");
        valid = false;
      } else {
        setError(fields.contact, "");
      }

      if (!fields.message.value.trim() || fields.message.value.trim().length < 8) {
        setError(fields.message, "A few words about what you need helps us help you.");
        valid = false;
      } else {
        setError(fields.message, "");
      }

      if (!valid) {
        const firstError = $(".form-field.has-error input, .form-field.has-error textarea", form);
        if (firstError) firstError.focus();
        return;
      }

      const message =
        "Hello Noli's Closet!\n\nName: " +
        fields.name.value.trim() +
        "\nContact: " +
        fields.contact.value.trim() +
        "\nOccasion: " +
        fields.occasion.value +
        "\n\n" +
        fields.message.value.trim();

      if (db) {
        db.from("enquiries")
          .insert({
            name: fields.name.value.trim(),
            contact: fields.contact.value.trim(),
            occasion: fields.occasion.value || "",
            message: fields.message.value.trim(),
          })
          .then(({ error }) => {
            if (error) console.warn("Noli's Closet: could not save the enquiry.", error);
          });
      }

      const url = "https://wa.me/" + SITE.whatsappNumber + "?text=" + encodeURIComponent(message);
      if (waLink) waLink.href = url;

      form.hidden = true;
      if (success) success.classList.add("is-visible");
      window.open(url, "_blank", "noopener");
    });

    Object.values(fields).forEach((field) => {
      if (!field) return;
      field.addEventListener("input", () => setError(field, ""));
    });
  }

  /* ------------------------------------------------------------------------
     Global delegated events
     ------------------------------------------------------------------------ */

  document.addEventListener("click", (event) => {
    const quick = event.target.closest("[data-quick]");
    if (quick) {
      event.preventDefault();
      openProduct(quick.dataset.quick);
      return;
    }

    const wish = event.target.closest("[data-wish]");
    if (wish) {
      event.preventDefault();
      event.stopPropagation();
      toggleWishlist(wish.dataset.wish);
      return;
    }

    const cartOpen = event.target.closest("[data-cart-open]");
    if (cartOpen) {
      event.preventDefault();
      openCart();
    }
  });

  document.addEventListener("keydown", (event) => {
    const modal = $(".product-modal.is-open");
    if (modal) {
      if (event.key === "Escape") {
        closeModal();
        return;
      }
      trapFocus(event, modal);
      return;
    }
    const drawer = $(".cart-drawer.is-open");
    if (drawer) {
      if (event.key === "Escape") {
        closeCart();
        return;
      }
      trapFocus(event, drawer);
      return;
    }
    const nav = $(".mobile-nav.is-open");
    if (nav) trapFocus(event, nav);
  });

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  document.addEventListener("DOMContentLoaded", async () => {
    initChrome();
    if (await loadCatalogue()) revalidateStorage();
    syncWishlistUI();
    syncCartUI();
    renderFeatured();
    initShop();
    initNewsletter();
    initContactForm();
  });
})();
