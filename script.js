const content = document.getElementById("content");
const catalogLink = document.getElementById("catalogLink");
const openCatalogBtn = document.getElementById("openCatalogBtn");

catalogLink.addEventListener("click", function (event) {
    event.preventDefault();
    loadCatalog();
});

openCatalogBtn.addEventListener("click", function () {
    loadCatalog();
});

function loadCatalog() {
    fetch("data/categories.json")
        .then(response => response.json())
        .then(categories => {
            let html = "<h2>Каталог</h2>";
            html += '<div class="category-list">';

            categories.forEach(category => {
                html += `
                    <div class="category-card">
                        <h3>${category.name}</h3>
                        <p>${category.notes}</p>
                        <a onclick="loadCategory('${category.shortname}')">Відкрити</a>
                    </div>
                `;
            });

            html += `
                <div class="category-card">
                    <h3>Specials</h3>
                    <p>Випадкова категорія каталогу.</p>
                    <a onclick="loadSpecials()">Відкрити Specials</a>
                </div>
            `;

            html += "</div>";
            content.innerHTML = html;
        });
}

function loadCategory(shortname) {
    fetch(`data/${shortname}.json`)
        .then(response => response.json())
        .then(data => {
            let html = `<h2>${data.categoryName}</h2>`;
            html += '<div class="products">';

            data.items.forEach(item => {
                html += `
                    <div class="product-card">
                        <img src="${item.image}" alt="${item.name}">
                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                        <p class="price">${item.price} грн</p>
                    </div>
                `;
            });

            html += "</div>";
            content.innerHTML = html;
        });
}

function loadSpecials() {
    fetch("data/categories.json")
        .then(response => response.json())
        .then(categories => {
            const randomIndex = Math.floor(Math.random() * categories.length);
            const randomCategory = categories[randomIndex];
            loadCategory(randomCategory.shortname);
        });
}