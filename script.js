const menuData = [
    { name: "Matcha Latte", price: 20000, img: "img/matcha.jpg" },
    { name: "Matcha Cream", price: 25000, img: "img/latte.jpg" },
    { name: "Photocard Set", price: 15000, img: "img/photocard.jpg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function renderMenu() {
    const menu = document.getElementById("menu");
    menu.innerHTML = "";

    let search = document.getElementById("search").value.toLowerCase();

    menuData
        .filter(item => item.name.toLowerCase().includes(search))
        .forEach(item => {
            let card = document.createElement("article");

            card.innerHTML = `
                <img src="${item.img}">
                <div class="card-body">
                    <h3>${item.name}</h3>
                    <p class="price">Rp ${item.price}</p>
                    <button onclick="addToCart('${item.name}', ${item.price})">Tambah</button>
                </div>
            `;

            menu.appendChild(card);
        });
}

document.getElementById("search").addEventListener("input", renderMenu);

function addToCart(name, price) {
    let item = cart.find(i => i.name === name);

    if (item) item.qty++;
    else cart.push({ name, price, qty: 1 });

    saveCart();
    renderCart();
}

function renderCart() {
    let list = document.getElementById("cart-items");
    list.innerHTML = "";

    let total = 0;
    let totalItem = 0;

    cart.forEach((item, i) => {
        let sub = item.price * item.qty;
        total += sub;
        totalItem += item.qty;

        let li = document.createElement("li");
        li.innerHTML = `
            ${item.name} x${item.qty} = Rp ${sub}
            <button onclick="inc(${i})">+</button>
            <button onclick="dec(${i})">-</button>
        `;
        list.appendChild(li);
    });

    document.getElementById("total").textContent = total;
    document.getElementById("total-item").textContent = totalItem;
}

function inc(i) {
    cart[i].qty++;
    saveCart();
    renderCart();
}

function dec(i) {
    cart[i].qty--;
    if (cart[i].qty <= 0) cart.splice(i, 1);
    saveCart();
    renderCart();
}

function checkout() {
    let nama = document.getElementById("nama").value;
    let alamat = document.getElementById("alamat").value;

    if (!nama || !alamat) {
        alert("Isi data dulu!");
        return;
    }

    let text = "WITTYCHA ORDER 💚\n\n";
    let total = 0;

    cart.forEach(item => {
        let sub = item.price * item.qty;
        total += sub;
        text += `${item.name} x${item.qty} = Rp ${sub}\n`;
    });

    text += `\nTotal: Rp ${total}`;
    text += `\n\nNama: ${nama}`;
    text += `\nAlamat: ${alamat}`;

    document.getElementById("receipt-text").textContent = text;

    window.open("https://wa.me/6281234567890?text=" + encodeURIComponent(text));
}

function toggleDark() {
    document.body.classList.toggle("dark");
}

/* INIT */
renderMenu();
renderCart();