const snacks = [
  {
    id: "granola-bars",
    name: "Granola Bars",
    price: 1.25,
    stock: 16,
    location: "Front counter basket",
    days: "Monday to Friday",
    payment: "Cash, card, or school lunch account",
    onSale: true,
    image:
      "https://www.allrecipes.com/thmb/Dc1NFaBM_3_BxwR-0U5ohMmxUK8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/ar-quaker-2x1-c25d3f490d0d41bea31556020054c2e3.jpg",
    description: "Crunchy bars for a quick bite between classes.",
  },
  {
    id: "apple-slices",
    name: "Apple Slices",
    price: 1.0,
    stock: 9,
    location: "Cold fridge, top shelf",
    days: "Monday, Wednesday, Friday",
    payment: "Cash or school lunch account",
    onSale: true,
    image:
      "https://www.allrecipes.com/thmb/5TNwFneEqSK4IvR0ff9dyXYQbWg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/11833308-Invisible-Apple-Cake-DDMFS-Beauty-4x3-e01fbb673aff4c2ea1f4a856c7a4661b.jpg",
    description: "Fresh fruit cups ready to grab on the go.",
  },
  {
    id: "pretzels",
    name: "Pretzels",
    price: 0.95,
    stock: 0,
    location: "Snack rack, middle row",
    days: "Tuesday and Thursday",
    payment: "Cash only",
    onSale: false,
    image:
      "https://www.foodrepublic.com/img/gallery/the-pretzel-capital-of-the-world-is-located-in-this-pennsylvania-city/from-pretzel-twists-to-pretzel-sticks-1757087593.jpg",
    description: "Salty, simple, and easy to grab if they are restocked.",
  },
  {
    id: "cheese-crackers",
    name: "Cheese Crackers",
    price: 1.5,
    stock: 7,
    location: "Snack rack, lower shelf",
    days: "Monday to Friday",
    payment: "Cash, card, or school lunch account",
    onSale: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Cheez-It-Crackers.jpg/250px-Cheez-It-Crackers.jpg",
    description: "A savory snack box for bigger hunger.",
  },
  {
    id: "juice-box",
    name: "Juice Box",
    price: 1.1,
    stock: 12,
    location: "Cold fridge, door shelf",
    days: "Monday to Friday",
    payment: "Cash or card",
    onSale: false,
    image: "https://patch.com/img/cdn/users/237856/2011/10/raw/5c1f2874176a2b7b17c851534db5ac35.jpg",
    description: "Cold drinks to pair with a snack or save for later.",
  },
  {
    id: "cookies",
    name: "Mini Cookies",
    price: 1.4,
    stock: 4,
    location: "Front counter jar",
    days: "Friday only",
    payment: "Cash, card, or school lunch account",
    onSale: true,
    image:
      "https://www.cookingclassy.com/wp-content/uploads/2014/07/chocolate-chip-cookie-bites-final%2Bsrgb..jpg",
    description: "Sweet bite-size cookies for a fast pick-me-up.",
  },
];

const salesGrid = document.getElementById("sales-grid");
const menuList = document.getElementById("menu-list");
const detailPanel = document.getElementById("detail-panel");

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

function stockBadge(stock) {
  if (stock > 0) {
    return `<span class="badge badge--stock">In stock: ${stock}</span>`;
  }
  return `<span class="badge badge--out">Out of stock</span>`;
}

function cardMarkup(snack) {
  const saleBadge = snack.onSale
    ? `<span class="badge badge--sale">On sale</span>`
    : `<span class="badge">Regular price</span>`;

  return `
    <article class="snack-card">
      <button type="button" data-snack="${snack.id}" aria-label="View details for ${snack.name}">
        <img class="snack-card__image" src="${snack.image}" alt="${snack.name}" />
        <div class="snack-card__body">
          <h3 class="snack-card__name">${snack.name}</h3>
          <p class="meta">${snack.description}</p>
          <div class="price-row">
            <span class="price">${money(snack.price)}</span>
            ${saleBadge}
          </div>
          <p class="meta">${stockBadge(snack.stock)}</p>
        </div>
      </button>
    </article>
  `;
}

function renderDetails(snack) {
  const stockText = snack.stock > 0 ? `There are ${snack.stock} left.` : "This item is currently sold out.";

  detailPanel.innerHTML = `
    <img class="details__photo" src="${snack.image}" alt="${snack.name}" />
    <h3 class="details__title">${snack.name}</h3>
    <p class="meta">${snack.description}</p>
    <p class="details__price">${money(snack.price)}</p>
    <div class="details__meta">
      <div>${stockBadge(snack.stock)}</div>
      <p class="meta">${stockText}</p>
      <p class="meta"><strong>Find it:</strong> ${snack.location}</p>
      <p class="meta"><strong>Sold on:</strong> ${snack.days}</p>
      <p class="meta"><strong>Pay with:</strong> ${snack.payment}</p>
      <p class="meta"><strong>Sale status:</strong> ${snack.onSale ? "On sale today" : "Not on sale"}</p>
    </div>
    <div class="details__buttons">
      <a href="#menu">Back to menu</a>
      <button type="button" data-focus-top>Show top sale</button>
    </div>
  `;
}

salesGrid.innerHTML = snacks
  .filter((snack) => snack.onSale)
  .map(cardMarkup)
  .join("");

menuList.innerHTML = snacks.map(cardMarkup).join("");

const firstAvailable = snacks.find((snack) => snack.stock > 0) || snacks[0];
renderDetails(firstAvailable);

document.addEventListener("click", (event) => {
  const snackButton = event.target.closest("[data-snack]");
  if (snackButton) {
    const snack = snacks.find((item) => item.id === snackButton.dataset.snack);
    if (snack) {
      renderDetails(snack);
      return;
    }
  }

  if (event.target.matches("[data-focus-top]")) {
    const topSale = snacks.find((snack) => snack.onSale) || snacks[0];
    renderDetails(topSale);
    document.getElementById("sales-title").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
