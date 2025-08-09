const API_URL = "http://localhost:8000/products";
const form = document.getElementById("productForm");
const productsContainer = document.getElementById("products");


async function loadProducts() {
    productsContainer.innerHTML = "";
    try {
        const res = await fetch(API_URL);
        const products = await res.json();

        products.forEach(product => {
            const productEl = document.createElement("div");
            productEl.classList.add("product");
            productEl.innerHTML = `
                <img src="${product.image}" alt="${product.title}" width="150">
                <h3>${product.title}</h3>
                <p>${product.description}</p>
                <strong>${product.price} ₽</strong><br>
                <button data-id="${product.id}">Удалить</button>
            `;

           
            productEl.querySelector("button").addEventListener("click", () => deleteProduct(product.id, productEl));

            productsContainer.appendChild(productEl);
        });
    } catch (err) {
        console.error("Ошибка загрузки товаров:", err);
    }
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            body: formData
        });

        if (res.ok) {
            form.reset();
            loadProducts();
        } else {
            console.error("Ошибка добавления товара");
        }
    } catch (err) {
        console.error("Ошибка отправки:", err);
    }
});


async function deleteProduct(id, element) {
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (res.ok) {
            element.remove(); 
        } else {
            console.error("Ошибка удаления");
        }
    } catch (err) {
        console.error("Ошибка удаления:", err);
    }
}

loadProducts();
