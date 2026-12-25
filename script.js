"use strict";

/* ---------- Helpers ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const naira = (n) => "₦" + Math.round(n).toLocaleString("en-NG");

/* ---------- Header + mobile nav ---------- */
const header = $(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const navToggle = $("#navToggle");
const mainNav = $("#mainNav");
navToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
$$("a", mainNav).forEach((a) =>
  a.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Scroll reveal ---------- */
const revealEls = $$(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = `${Math.min(i * 70, 280)}ms`;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

/* ---------- Menu tabs ---------- */
const tabs = $$(".tab");
const dishes = $$(".dish");
function filterMenu(cat) {
  dishes.forEach((d) => {
    const show = cat === "all" || d.dataset.cat === cat;
    d.hidden = !show;
    if (show) {
      d.classList.remove("in");
      requestAnimationFrame(() =>
        requestAnimationFrame(() => d.classList.add("in"))
      );
    }
  });
}
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.toggle("is-active", t === tab);
      t.setAttribute("aria-selected", String(t === tab));
    });
    filterMenu(tab.dataset.filter);
  });
});
filterMenu("starters");

/* ---------- Cart ---------- */
const cart = new Map(); // name -> {price, qty}
const drawer = $("#cartDrawer");
const backdrop = $("#drawerBackdrop");
const cartList = $("#cartList");
const cartEmpty = $("#cartEmpty");
const cartTotals = $("#cartTotals");
const checkoutBtn = $("#checkoutBtn");
const cartMsg = $("#cartMsg");
const cartCount = $("#cartCount");
const toast = $("#toast");
let toastTimer;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function cartTotalsCalc() {
  let count = 0;
  let subtotal = 0;
  cart.forEach(({ price, qty }) => {
    count += qty;
    subtotal += price * qty;
  });
  const service = subtotal * 0.1;
  return { count, subtotal, service, total: subtotal + service };
}

function renderCart() {
  const { count, subtotal, service, total } = cartTotalsCalc();
  cartCount.textContent = String(count);
  cartEmpty.hidden = count > 0;
  cartTotals.hidden = count === 0;
  checkoutBtn.disabled = count === 0;
  $("#cartSubtotal").textContent = naira(subtotal);
  $("#cartService").textContent = naira(service);
  $("#cartTotal").textContent = naira(total);

  cartList.innerHTML = "";
  cart.forEach(({ price, qty }, name) => {
    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <span class="cart-item-name"></span>
      <span class="cart-item-price">${naira(price * qty)}</span>
      <span class="qty">
        <button type="button" data-dec aria-label="Decrease quantity">−</button>
        <span aria-label="Quantity">${qty}</span>
        <button type="button" data-inc aria-label="Increase quantity">+</button>
      </span>
      <button type="button" class="remove-btn">Remove</button>`;
    li.querySelector(".cart-item-name").textContent = name;
    li.querySelector("[data-inc]").addEventListener("click", () => {
      cart.get(name).qty += 1;
      renderCart();
    });
    li.querySelector("[data-dec]").addEventListener("click", () => {
      const item = cart.get(name);
      item.qty -= 1;
      if (item.qty <= 0) cart.delete(name);
      renderCart();
    });
    li.querySelector(".remove-btn").addEventListener("click", () => {
      cart.delete(name);
      renderCart();
    });
    cartList.appendChild(li);
  });
}

$$("[data-add]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    const existing = cart.get(name);
    if (existing) existing.qty += 1;
    else cart.set(name, { price, qty: 1 });
    cartMsg.textContent = "";
    renderCart();
    cartCount.classList.remove("bump");
    void cartCount.offsetWidth;
    cartCount.classList.add("bump");
    const original = btn.innerHTML;
    btn.classList.add("added");
    btn.textContent = "Added ✓";
    setTimeout(() => {
      btn.classList.remove("added");
      btn.innerHTML = original;
    }, 1400);
    showToast(`${name} added to your order.`);
  });
});

function openDrawer() {
  drawer.hidden = false;
  backdrop.hidden = false;
  requestAnimationFrame(() => {
    drawer.classList.add("open");
    backdrop.classList.add("show");
  });
  document.body.classList.add("drawer-open");
  $("#cartClose").focus();
}
function closeDrawer() {
  drawer.classList.remove("open");
  backdrop.classList.remove("show");
  document.body.classList.remove("drawer-open");
  setTimeout(() => {
    drawer.hidden = true;
    backdrop.hidden = true;
  }, 500);
  $("#cartOpen").focus();
}
$("#cartOpen").addEventListener("click", openDrawer);
$("#cartClose").addEventListener("click", closeDrawer);
$("#cartContinue").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer();
});

checkoutBtn.addEventListener("click", () => {
  const { count, total } = cartTotalsCalc();
  if (!count) return;
  cart.clear();
  renderCart();
  cartMsg.textContent = `Order placed — ${naira(total)}. We will call shortly to confirm collection time. Thank you.`;
  showToast("Order placed. We will call to confirm.");
});
renderCart();

/* ---------- Reservation form ---------- */
const form = $("#reserveForm");
const success = $("#reserveSuccess");
const dateInput = $("#rDate");
const today = new Date();
const iso = (d) => d.toISOString().slice(0, 10);
dateInput.min = iso(today);

function setError(input, message) {
  const err = document.getElementById("err-" + input.id);
  if (err) err.textContent = message || "";
  input.classList.toggle("invalid", Boolean(message));
  input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

function validateField(input) {
  const v = input.value.trim();
  switch (input.id) {
    case "rName":
      return setError(input, v.length >= 2 ? "" : "Please tell us your name.");
    case "rPhone": {
      const digits = v.replace(/[^\d]/g, "");
      return setError(
        input,
        digits.length >= 7 && digits.length <= 15
          ? ""
          : "Please enter a valid phone number."
      );
    }
    case "rGuests":
      return setError(input, v ? "" : "How many guests?");
    case "rTime":
      return setError(input, v ? "" : "Please choose a time.");
    case "rDate": {
      if (!v) return setError(input, "Please choose a date.");
      const chosen = new Date(v + "T12:00:00");
      if (chosen < new Date(iso(today) + "T00:00:00"))
        return setError(input, "That date has passed. Please pick another.");
      if (chosen.getDay() === 1)
        return setError(input, "We are closed on Mondays. Please pick another day.");
      return setError(input, "");
    }
    default:
      return true;
  }
}

$$("input, select", form).forEach((input) => {
  input.addEventListener("blur", () => validateField(input));
  input.addEventListener("input", () => {
    if (input.classList.contains("invalid")) validateField(input);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = ["rName", "rPhone", "rGuests", "rDate", "rTime"].map((id) =>
    document.getElementById(id)
  );
  const results = fields.map(validateField);
  if (results.includes(false)) {
    const firstBad = fields[results.indexOf(false)];
    firstBad.focus();
    showToast("Please check the highlighted fields.");
    return;
  }
  const name = $("#rName").value.trim().split(" ")[0];
  const guests = $("#rGuests").value;
  const dateNice = new Date($("#rDate").value + "T12:00:00").toLocaleDateString(
    "en-NG",
    { weekday: "long", day: "numeric", month: "long" }
  );
  $("#successText").textContent =
    `Thank you, ${name}. We have your request for ${guests} guest${guests === "1" ? "" : "s"} on ${dateNice} at ${$("#rTime").value}. We will call ${$("#rPhone").value.trim()} within two opening hours to confirm.`;
  form.hidden = true;
  success.hidden = false;
  success.focus();
});

$("#reserveAgain").addEventListener("click", () => {
  form.reset();
  $$("input, select", form).forEach((i) => setError(i, ""));
  success.hidden = true;
  form.hidden = false;
  $("#rName").focus();
});

/* ---------- Footer year ---------- */
$("#year").textContent = String(new Date().getFullYear());
