let allprod = document.querySelector('.contaner');
let cartTotal = document.querySelector('.cart-total');
let items = JSON.parse(localStorage.getItem('cartItems')) || [];

drowcartitmes(items);

function drowcartitmes(items) {
    if (items.length === 0) {
        allprod.innerHTML = `<p class="empty-msg">Your cart is empty 🛒</p>`;
        cartTotal.style.display = "none";  // نخفيه
        return;
    }

    // نخلي الديف يظهر لو فيه منتجات
    cartTotal.style.display = "block";  


    // نجمع المنتجات المكررة
    let grouped = {};
    items.forEach(item => {
        if (grouped[item.id]) {
            grouped[item.id].quantity += 1;
        } else {
            grouped[item.id] = { ...item, quantity: 1 };
        }
    });

    let groupedItems = Object.values(grouped);

    // نعرض الكروت
    allprod.innerHTML = groupedItems.map(item => `
        <div class="card">
            <img class="card-img" src="${item.ImagUrl}" alt="Product Image">
            <div class="card-content">
                <h3>${item.title}</h3>
                <p>${item.abut}</p>
                <p><strong>Price: $${item.price}</strong></p>
                <p><strong>Quantity: ${item.quantity}</strong></p>
                <p><strong>Subtotal: $${item.price * item.quantity}</strong></p>
            </div>
            <div class="actions">
                <button class="btn" onclick="decreaseItem(${item.id})">➖</button>
                <button class="btn" onclick="increaseItem(${item.id})">➕</button>
                <button class="btn remove" onclick="removeItem(${item.id})">🗑 Remove</button>
            </div>
        </div>
    `).join("");

    // حساب السعر الكلي
    let total = items.reduce((sum, item) => sum + (item.price || 0), 0);
    cartTotal.innerHTML = `Total: $${total}`;
}

function increaseItem(id) {
    let item = items.find(it => it.id === id);
    if (item) {
        items.push(item);
        localStorage.setItem('cartItems', JSON.stringify(items));
        drowcartitmes(items);
    }
}

function decreaseItem(id) {
    let index = items.findIndex(it => it.id === id);
    if (index !== -1) {
        items.splice(index, 1);
        localStorage.setItem('cartItems', JSON.stringify(items));
        drowcartitmes(items);
    }
}

function removeItem(id) {
    // هنشيل كل النسخ من المنتج
    items = items.filter(it => it.id !== id);
    localStorage.setItem('cartItems', JSON.stringify(items));
    drowcartitmes(items);
}

// ------------favorites-----
function loadFavorites() {
  let favBox = document.querySelector('.favorites');
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  if (favorites.length === 0) {
    favBox.innerHTML = `<p class="empty-msg">No favorites yet ❤️</p>`;
    return;
  }

  favBox.innerHTML = favorites.map(item => `
    <div class="fav-card">
      <img src="${item.ImagUrl}" width="50">
      <span>${item.title} - ${item.price}$</span>
      <button onclick="removeFavorite(${item.id})">❌</button>
    </div>
  `).join("");
}

function removeFavorite(id) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  favorites = favorites.filter(fav => fav.id !== id);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  loadFavorites();
}

// ✅ شغّلها أول ما الصفحة تفتح
window.onload = loadFavorites;


