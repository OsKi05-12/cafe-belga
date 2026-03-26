// Produktdata (kan nemt udvides eller udskiftes med egne varer)
const produkter = [
  {
    id: "cake1",
    navn: "Chokoladetærte",
    beskrivelse: "Intens mørk chokolade og sprød bund.",
    kategori: "cakes",
    pris: 45,
    billede: "cafebelga-cake-1.png",
  },
  {
    id: "cake2",
    navn: "Citronmåne",
    beskrivelse: "Frisk, syrlig frosting og saftig crumb.",
    kategori: "cakes",
    pris: 38,
    billede: "cafebelga-cake-2.png",
  },
  {
    id: "ice1",
    navn: "Pistacie gelato",
    beskrivelse: "Lavet på rigtige pistacienødder.",
    kategori: "icecream",
    pris: 32,
    billede: "cafebelga-icecream.png",
  },
  {
    id: "candy1",
    navn: "Salt karamelfudge",
    beskrivelse: "Blød fudge med havsaltflager.",
    kategori: "candy",
    pris: 18,
    billede: "cafebelga-karamel.png",
  },
  {
    id: "coffee1",
    navn: "Flat White",
    beskrivelse: "Dobbelt espresso med silket skum.",
    kategori: "coffee",
    pris: 42,
    billede: "cafebelga-coffee.png",
  },
];

// DOM elementer
const produktContainer = document.querySelector("#productContainer");
const filterKnapper = document.querySelectorAll(".filter-btn");
const kurvContainer = document.querySelector("#cartContainer");
const totalPrisTekst = document.querySelector("#totalPrice");
const bestilKnap = document.querySelector("#orderBtn");
const kvittering = document.querySelector("#receipt");

let kurv = [];

// Vis produkter
function visProdukter(liste) {
  produktContainer.innerHTML = "";

  liste.forEach((produkt) => {
    const kort = document.createElement("article");
    kort.className = "product-card";

    kort.innerHTML = `
      <img src="${produkt.billede}" alt="${produkt.navn}" />
      <div class="product-card-content">
        <h3>${produkt.navn}</h3>
        <p>${produkt.beskrivelse}</p>
        <p>Kategori: ${produkt.kategori}</p>
        <p>Pris: ${produkt.pris.toFixed(0)} kr.</p>
        <button class="add-to-cart">Tilføj til kurv</button>
      </div>
    `;

    kort.querySelector(".add-to-cart").addEventListener("click", () => {
      tilføjTilKurv(produkt);
    });

    produktContainer.appendChild(kort);
  });
}

// Tilføj til kurv
function tilføjTilKurv(produkt) {
  kurv.push(produkt);
  opdaterKurv();
}

// Opdater kurv
function opdaterKurv() {
  if (kurv.length === 0) {
    kurvContainer.innerHTML = "<p>Din kurv er tom.</p>";
    totalPrisTekst.textContent = "Total: 0 kr.";
    kvittering.textContent = "";
    return;
  }

  const liste = document.createElement("div");
  let total = 0;

  kurv.forEach((produkt, index) => {
    total += produkt.pris;
    const item = document.createElement("div");
    item.className = "cart-item";
    item.innerHTML = `
      <span>${produkt.navn}</span>
      <div>
        <span>${produkt.pris.toFixed(0)} kr.</span>
        <button data-index="${index}" aria-label="Fjern vare">✕</button>
      </div>
    `;
    liste.appendChild(item);
  });

  kurvContainer.innerHTML = "";
  kurvContainer.appendChild(liste);
  totalPrisTekst.textContent = `Total: ${total.toFixed(0)} kr.`;

  // Fjern knapper
  kurvContainer.querySelectorAll("button[data-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      kurv.splice(idx, 1);
      opdaterKurv();
    });
  });
}

// Filtrering
filterKnapper.forEach((knap) => {
  knap.addEventListener("click", () => {
    const kategori = knap.dataset.category;
    const filtreret =
      kategori === "all"
        ? produkter
        : produkter.filter((produkt) => produkt.kategori === kategori);
    visProdukter(filtreret);
  });
});

// Bestil
bestilKnap.addEventListener("click", () => {
  if (kurv.length === 0) return;

  const total = kurv.reduce((sum, p) => sum + p.pris, 0);
  const tidspunkt = new Date().toLocaleString("da-DK");
  kvittering.innerHTML = `Tak for din bestilling!<br />Total: ${total.toFixed(
    0,
  )} kr.<br />Tidspunkt: ${tidspunkt}`;

  kurv = [];
  opdaterKurv();
});

// Init
visProdukter(produkter);
opdaterKurv();
