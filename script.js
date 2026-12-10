const grid = document.querySelector('.grid');
const statusEl = document.querySelector('#status');
const search = document.querySelector('#search');
const categorySelect = document.querySelector('#category');
const modal = document.querySelector('.modal');

let products = [];

fetch('https://dummyjson.com/products')
    .then((res) => res.json())
    .then((data) => {
        products = data.products;
        statusEl.style.display = 'none';
        loadCategories(products);
        render(products);
    })
    .catch((err) => {
        statusEl.textContent = 'Ошибка загрузки';
        console.error(err);
    });

function render(list) {
    grid.innerHTML = '';

    if (!list.length) {
        statusEl.textContent = 'Товары не найдены';
        statusEl.style.display = 'block';
        return;
    }

    statusEl.style.display = 'none';

    list.forEach((product) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p><b>$${product.price}</b> · ★ ${product.rating}</p>
        `;
        card.onclick = () => openModal(product);
        grid.appendChild(card);
    });
}

function loadCategories(list) {
    const cats = [...new Set(list.map((product) => product.category))];
    cats.forEach((cat) => {
        const opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = cat;
        categorySelect.appendChild(opt);
    });
}

function filterData() {
    const searchValue = search.value.toLowerCase().trim();
    const categoryValue = categorySelect.value;

    const filtered = products.filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(searchValue);
        const matchesCategory = categoryValue === 'all' || product.category === categoryValue;
        return matchesSearch && matchesCategory;
    });

    render(filtered);
}

search.addEventListener('input', filterData);
categorySelect.addEventListener('change', filterData);

function openModal(product) {
    document.getElementById('m-img').src = product.thumbnail;
    document.getElementById('m-title').textContent = product.title;
    document.getElementById('m-cat').textContent = 'Категория: ' + product.category;
    document.getElementById('m-desc').textContent = product.description;
    document.getElementById('m-price').textContent = '$' + product.price;
    document.getElementById('m-rating').textContent = '★ ' + product.rating;
    modal.classList.remove('hidden');
}

document.getElementById('close').onclick = () => modal.classList.add('hidden');
modal.onclick = (e) => {
    if (e.target === modal) modal.classList.add('hidden');
};
