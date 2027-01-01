
/* ==================================
   TECHCHIP STUDIO PRODUCT DATABASE
   Add new products inside this array.
================================== */

const products = [

    {
        id: "file-organizer-pro",
        name: "File Organizer Pro",
        category: "Windows",
        description:
            "Organize your files automatically by file type and category with a simple desktop application.",
        version: "6.22.3",
        image: "assets/products/File Organizer.png",
        download: "https://github.com/professorshreyash018-design/Files-Organizer/releases/download/v1.0.0/File.Organizer.zip",
        status: "available",
        type: "download"
    },

    {
        id: "smart-kirana-pro",
        name: "Smart Kirana Pro",
        category: "Windows",
        description:
            "A shop management application with billing, inventory and financial management features.",
        version: "1.0.0",
        image: "assets/products/Smart Shop manager.png",
        download: "https://github.com/professorshreyash018-design/Smart-Kirana-Manager/archive/refs/tags/v1.0.0.zip",
        status: "available",
        type: "download"
    },

    {
        id: "16-parchi",
        name: "16 Parchi",
        category: "Browser Game",
        description:
            "Play the classic 16 Parchi game online with friends. Create rooms, invite players and enjoy multiplayer gameplay.",
        version: "1.0",
        image: "assets/products/16-parchi.png",
        download: "https://one6-parchi-online.onrender.com/",
        status: "available",
        type: "web"
    }

];


/* ==================================
   DISPLAY PRODUCTS
================================== */

const grid = document.getElementById("productsGrid");
const searchInput = document.getElementById("productSearch");
const categoryFilter = document.getElementById("categoryFilter");
const productCount = document.getElementById("productCount");


function displayProducts() {

    const search = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.description.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    grid.innerHTML = "";

    if (filteredProducts.length === 0) {

        grid.innerHTML = `
            <div class="no-products">
                <h2>No products found</h2>
                <p>Try another search or category.</p>
            </div>
        `;

        productCount.textContent = "0 products found";
        return;
    }

    filteredProducts.forEach(product => {

        const available =
            product.status === "available" &&
            product.download.trim() !== "";

        const isWebGame = product.type === "web";

        const statusText =
            product.status === "coming-soon"
                ? "COMING SOON"
                : available
                    ? isWebGame
                        ? "PLAYABLE ONLINE"
                        : "AVAILABLE"
                    : "COMING SOON";

        const buttonText = available
            ? isWebGame
                ? "Play Now ↗"
                : "Download Now ↗"
            : "Coming Soon";

        const card = document.createElement("article");
        card.className = "product-card product-card-clickable";
        card.setAttribute("role", "link");
        card.setAttribute("tabindex", "0");
        card.setAttribute("aria-label", available
            ? (isWebGame ? "Play " : "Open download for ") + product.name
            : "More information about " + product.name);

        const image = document.createElement("img");
        image.className = "product-image";
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        image.onerror = function () {
            this.style.display = "none";
        };

        const content = document.createElement("div");
        content.className = "product-content";

        const categoryLabel = document.createElement("span");
        categoryLabel.className = "product-category";

        categoryLabel.textContent = isWebGame
            ? product.category
            : product.category + " Software";

        const status = document.createElement("span");
        status.className = "product-status";

        if (!available) {
            status.classList.add("coming-soon");
        }

        status.textContent = statusText;

        const heading = document.createElement("h2");
        heading.textContent = product.name;

        const description = document.createElement("p");
        description.className = "product-description";
        description.textContent = product.description;

        const version = document.createElement("p");
        version.className = "product-version";
        version.textContent = "Version: " + product.version;

        const button = document.createElement("a");
        button.className = "product-button";
        button.textContent = buttonText;

        if (available) {

            button.href = product.download;
            button.target = "_blank";
            button.rel = "noopener noreferrer";

        } else {

            button.classList.add("disabled");
            button.removeAttribute("href");
            button.setAttribute("aria-disabled", "true");

        }

        if (available) {
            const openProduct = () => {
                window.open(product.download, "_blank", "noopener,noreferrer");
            };

            card.addEventListener("click", event => {
                if (event.target.closest("a, button")) return;
                openProduct();
            });

            card.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openProduct();
                }
            });
        }

        content.append(
            categoryLabel,
            document.createElement("br"),
            document.createElement("br"),
            status,
            heading,
            description,
            version,
            button
        );

        card.append(image, content);
        grid.appendChild(card);

    });

    productCount.textContent =
        filteredProducts.length + " product(s) found";
}


/* ==================================
   SEARCH AND FILTER
================================== */

searchInput.addEventListener("input", displayProducts);

categoryFilter.addEventListener("change", displayProducts);


/* ==================================
   INITIALIZE PAGE
================================== */

const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

displayProducts();
