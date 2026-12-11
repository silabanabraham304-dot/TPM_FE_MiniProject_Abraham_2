/* NavyMart - Mini Project 2 (Front End)
   Data dummy statis. Belum ada storage / fetch: data hanya hidup di memori
   dan akan kembali ke awal ketika halaman di-refresh. */

// ===== Data dummy =====
let products = [
  { id: 1, name: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops", price: 109.95, category: "men's clothing", image: "", description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday." },
  { id: 2, name: "Mens Casual Premium Slim Fit T-Shirts", price: 22.3, category: "men's clothing", image: "", description: "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing." },
  { id: 3, name: "Mens Cotton Jacket", price: 55.99, category: "men's clothing", image: "", description: "Great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing." },
  { id: 4, name: "Mens Casual Slim Fit", price: 15.99, category: "men's clothing", image: "", description: "The color could be slightly different between on the screen and in practice. Please note that body builds vary by person." },
  { id: 5, name: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet", price: 695, category: "jewelery", image: "", description: "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl." },
  { id: 6, name: "Solid Gold Petite Micropave", price: 168, category: "jewelery", image: "", description: "Satisfaction guaranteed. Return or exchange any order within 30 days. Designed and sold by Hafeez Center in the United States." },
  { id: 7, name: "White Gold Plated Princess", price: 9.99, category: "jewelery", image: "", description: "Classic created wedding engagement solitaire diamond promise ring for her. Gifts to spoil your love more for Engagement or Anniversary." },
  { id: 8, name: "Pierced Owl Rose Gold Plated Stainless Steel Double Flared Tunnel Plug Earrings", price: 10.99, category: "jewelery", image: "", description: "Rose gold plated double flared tunnel plug earrings. Made of 316L stainless steel." },
  { id: 9, name: "WD 2TB Elements Portable External Hard Drive - USB 3.0", price: 64, category: "electronics", image: "", description: "USB 3.0 and USB 2.0 compatibility. Fast data transfers, improve PC performance, high capacity, compatibility formatted NTFS for Windows 10, Windows 8.1, Windows 7." },
  { id: 10, name: "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s", price: 109, category: "electronics", image: "", description: "Easy upgrade for faster boot up, shutdown, application load and response. Boosts burst write performance, making it ideal for typical PC workloads." },
  { id: 11, name: "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5", price: 109, category: "electronics", image: "", description: "3D NAND flash are applied to deliver high transfer speeds. Supports TRIM command, garbage collection technology, RAID, and ECC." },
  { id: 12, name: "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive", price: 114, category: "electronics", image: "", description: "Expand your PS4 gaming experience. Play anywhere. Fast and easy setup. Sleek design with high capacity." },
  { id: 13, name: "Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin", price: 599, category: "electronics", image: "", description: "21.5 inches Full HD IPS display. Radeon free sync technology with a zero frame design and a 75Hz refresh rate." },
  { id: 14, name: "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor", price: 999.99, category: "electronics", image: "", description: "49 inch super ultrawide 32:9 curved gaming monitor with dual 27 inch screen side by side. Quantum dot (QLED) technology, HDR support and factory calibration." },
  { id: 15, name: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats", price: 56.99, category: "women's clothing", image: "", description: "Note: The Jackets is US standard size. Please choose size as your usual wear. Detachable liner fabric: warm fleece." },
  { id: 16, name: "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket", price: 29.95, category: "women's clothing", image: "", description: "100% polyurethane (shell) 100% polyester (lining) 75% polyester 25% cotton (faux fur lining). Faux leather jacket with detachable hood." },
  { id: 17, name: "Rain Jacket Women Windbreaker Striped Climbing Raincoats", price: 39.99, category: "women's clothing", image: "", description: "Lightweight perfect for trip or casual wear. Lined with soft fabric, adjustable drawstring waist, hooded with detachable design." },
  { id: 18, name: "MBJ Women's Solid Short Sleeve Boat Neck V", price: 9.85, category: "women's clothing", image: "", description: "95% rayon, 5% spandex. Made in USA or imported. Do not bleach. Lightweight fabric with great stretch for comfort." },
  { id: 19, name: "Opna Women's Short Sleeve Moisture", price: 7.95, category: "women's clothing", image: "", description: "100% polyester, machine wash, 100% cationic polyester interlock. Lightweight, breathable, and quick-drying fabric." },
  { id: 20, name: "DANVOUY Womens T Shirt Casual Cotton Short", price: 12.99, category: "women's clothing", image: "", description: "95% cotton, 5% spandex. Features: casual, short sleeve, letter print, V-neck, fashion tees. Suitable for daily wear." }
];

let nextId = products.length + 1;
let editingId = null;   // null = mode tambah, angka = mode edit
let deletingId = null;

// ===== Elemen =====
const $ = (id) => document.getElementById(id);
const grid = $("product-grid");
const emptyBox = $("empty");
const countEl = $("count");
const searchEl = $("search");

const modal = $("modal");
const form = $("product-form");
const fName = $("f-name");
const fPrice = $("f-price");
const fCategory = $("f-category");
const fImage = $("f-image");
const fDesc = $("f-desc");

const confirmBox = $("confirm");
const SVG_NS = "http://www.w3.org/2000/svg";

// ===== Helper =====
function icon(paths, cls) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  if (cls) svg.setAttribute("class", cls);
  svg.innerHTML = paths;
  return svg;
}
const ICON_EDIT = '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z"/>';
const ICON_TRASH = '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>';
const ICON_IMAGE = '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>';

function formatPrice(n) {
  return "$" + Number(n).toFixed(2);
}
function formatCategory(c) {
  return c.replace(/\b\w/g, (m) => m.toUpperCase()).replace("'S", "'s");
}

// ===== Render =====
function createCard(p) {
  const card = document.createElement("article");
  card.className = "card";

  const media = document.createElement("div");
  media.className = "card-media";
  const placeholder = icon(ICON_IMAGE, "placeholder");
  if (p.image) {
    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.name;
    img.loading = "lazy";
    img.addEventListener("error", () => img.replaceWith(placeholder));
    media.append(img);
  } else {
    media.append(placeholder);
  }
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = p.category;
  media.append(badge);

  const body = document.createElement("div");
  body.className = "card-body";
  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = p.name;
  const price = document.createElement("p");
  price.className = "card-price";
  price.textContent = formatPrice(p.price);
  const desc = document.createElement("p");
  desc.className = "card-desc";
  desc.textContent = p.description;
  body.append(title, price, desc);

  const foot = document.createElement("div");
  foot.className = "card-foot";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "icon-btn edit";
  editBtn.setAttribute("aria-label", "Edit " + p.name);
  editBtn.append(icon(ICON_EDIT), document.createTextNode("Edit"));
  editBtn.addEventListener("click", () => openModal(p.id));

  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "icon-btn delete";
  delBtn.setAttribute("aria-label", "Hapus " + p.name);
  delBtn.append(icon(ICON_TRASH));
  delBtn.addEventListener("click", () => openConfirm(p.id));

  foot.append(editBtn, delBtn);
  card.append(media, body, foot);
  return card;
}

function render() {
  const q = searchEl.value.trim().toLowerCase();
  const list = products.filter(
    (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );

  grid.replaceChildren(...list.map(createCard));
  emptyBox.hidden = list.length > 0;
  countEl.textContent = list.length + (list.length === 1 ? " product" : " products");
}

// ===== Modal tambah / edit =====
function clearErrors() {
  form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
  form.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
}

function openModal(id = null) {
  editingId = id;
  clearErrors();

  if (id === null) {
    $("modal-eyebrow").textContent = "New inventory";
    $("modal-title").textContent = "Add product";
    $("btn-submit").textContent = "Add product";
    form.reset();
    fCategory.value = "electronics";
  } else {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    $("modal-eyebrow").textContent = "Product editor";
    $("modal-title").textContent = "Update product";
    $("btn-submit").textContent = "Save changes";
    fName.value = p.name;
    fPrice.value = p.price;
    fCategory.value = p.category;
    fImage.value = p.image;
    fDesc.value = p.description;
  }

  modal.hidden = false;
  fName.focus();
}

function closeModal() {
  modal.hidden = true;
  editingId = null;
}

function setError(inputEl, errId, msg) {
  $(errId).textContent = msg;
  inputEl.closest(".field").classList.add("invalid");
}

function validate() {
  clearErrors();
  let ok = true;

  if (!fName.value.trim()) { setError(fName, "e-name", "Product name is required."); ok = false; }

  const price = parseFloat(fPrice.value);
  if (fPrice.value === "" || isNaN(price) || price < 0) {
    setError(fPrice, "e-price", "Enter a valid price (0 or more)."); ok = false;
  }

  const img = fImage.value.trim();
  if (img) {
    try {
      const u = new URL(img);
      if (!/^https?:$/.test(u.protocol)) throw new Error();
    } catch {
      setError(fImage, "e-image", "Image URL must start with http:// or https://"); ok = false;
    }
  }

  if (!fDesc.value.trim()) { setError(fDesc, "e-desc", "Description is required."); ok = false; }

  return ok;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate()) return;

  const data = {
    name: fName.value.trim(),
    price: parseFloat(fPrice.value),
    category: fCategory.value,
    image: fImage.value.trim(),
    description: fDesc.value.trim()
  };

  if (editingId === null) {
    products.unshift({ id: nextId++, ...data });
  } else {
    products = products.map((p) => (p.id === editingId ? { ...p, ...data } : p));
  }

  closeModal();
  searchEl.value = "";
  render();
});

// ===== Konfirmasi hapus =====
function openConfirm(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  deletingId = id;
  $("confirm-text").textContent = `"${p.name}" will be removed from your catalog.`;
  confirmBox.hidden = false;
  $("confirm-cancel").focus();
}

function closeConfirm() {
  confirmBox.hidden = true;
  deletingId = null;
}

$("confirm-ok").addEventListener("click", () => {
  products = products.filter((p) => p.id !== deletingId);
  closeConfirm();
  render();
});
$("confirm-cancel").addEventListener("click", closeConfirm);

// ===== Event lain =====
$("btn-add").addEventListener("click", () => openModal());
$("btn-cancel").addEventListener("click", closeModal);
$("modal-close").addEventListener("click", closeModal);
searchEl.addEventListener("input", render);

// klik area gelap = tutup
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
confirmBox.addEventListener("click", (e) => { if (e.target === confirmBox) closeConfirm(); });

// tombol Esc
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!confirmBox.hidden) closeConfirm();
  else if (!modal.hidden) closeModal();
});

render();
