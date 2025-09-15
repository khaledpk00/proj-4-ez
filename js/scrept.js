let link = document.querySelector("#links");
let user = document.querySelector("#user");
let userNameContainer = document.querySelector("#user-name");
let logoutBtn = document.querySelector("#logout-btn");

// هجيب الاسم من localStorage
let username = localStorage.getItem("name");

if (username) {
  // لو فيه اسم → اخفي login/register
  link.style.display = "none";

  // اعرض الاسم
  user.textContent = "Hello," + username;
  userNameContainer.style.display = "inline";

  // أظهر زرار الخروج
  logoutBtn.style.display = "inline-block";

  // لما يضغط على Logout
logoutBtn.addEventListener("click", function () {
  localStorage.clear(); 
  userNameContainer.style.display = "none"; 
  link.style.display = "flex"; 
  document.querySelector('#logout-btn').remove();

  // 
  location.reload();
});


} else {
  // لو مفيش اسم → اخفي مكان عرض الاسم
  userNameContainer.style.display = "none";
  logoutBtn.style.display = 'none'
}

// ---------------------------prod----------------------------------

let allprod = document.querySelector('.contaner');


let prod = [
  {
    id: 1,
    title: "Midnight Brand",
    abut: "Dark and elegant fragrance for evening wear.",
    ImagUrl: "images/2355734.jpg",
    price: 120
  },
  {
    id: 2,
    title: "Warm Blanket",
    abut: "Cozy and comforting scent with soft notes.",
    ImagUrl: "images/eau-de-parfum-fragrance-bottle-fluffy-blanket.jpg",
    price: 95
  },
  {
    id: 3,
    title: "Golden Touch",
    abut: "Luxury perfume with golden details and soft floral aroma.",
    ImagUrl: "images/empty-perfume-bottle-with-golden-details.jpg",
    price: 150
  },
  {
    id: 4,
    title: "Classic Noir",
    abut: "Strong masculine fragrance with mysterious vibes.",
    ImagUrl: "images/front-view-expensive-perfume-as-present-dark-table.jpg",
    price: 110
  },
  {
    id: 5,
    title: "Blue Spirit",
    abut: "Fresh aquatic perfume with marine freshness.",
    ImagUrl: "images/pexels-iriser-916342.jpg",
    price: 100
  },
  {
    id: 6,
    title: "Sunset Breeze",
    abut: "Warm tropical scent inspired by sunsets on the beach.",
    ImagUrl: "images/perfume-bottle-nature (1).jpg",
    price: 130
  },
  {
    id: 7,
    title: "Forest Essence",
    abut: "Earthy and natural fragrance with woody notes.",
    ImagUrl: "images/perfume-bottle-nature (2).jpg",
    price: 105
  },
  {
    id: 8,
    title: "Lavender Dreams",
    abut: "Calming floral fragrance with lavender essence.",
    ImagUrl: "images/perfume-bottle-nature (3).jpg",
    price: 90
  },
  {
    id: 9,
    title: "Ocean Waves",
    abut: "Refreshing aquatic perfume with sea breeze vibes.",
    ImagUrl: "images/perfume-bottle-nature.jpg",
    price: 115
  },
  {
    id: 10,
    title: "Modern Touch",
    abut: "Trendy fragrance for everyday elegance.",
    ImagUrl: "images/pexels-mareefe-932587.jpg",
    price: 125
  },
  {
    id: 11,
    title: "Golden Classic",
    abut: "Iconic fragrance with rich golden tones.",
    ImagUrl: "images/pexels-kdjproductions-1557980.jpg",
    price: 140
  },
  {
    id: 12,
    title: "Fresh Bloom",
    abut: "Bright floral perfume with sunflower freshness.",
    ImagUrl: "images/pexels-mareefe-932587.jpg",
    price: 100
  },
  {
    id: 13,
    title: "Crystal Essence",
    abut: "Luxury perfume with amazing scent.",
    ImagUrl: "images/siora-photography-lKt5-JCePUY-unsplash.jpg",
    price: 160
  }
];



function drowitems() {
  let y = prod.map((item) => {
    return `
      <div class="card">
        <img src="${item.ImagUrl}" alt="Product Image">
        <div class="card-content">
            <h3>${item.title}</h3>
            <p>${item.abut}</p>
        </div>
        <div class="actions">
            <button class="btn" onclick="check(${item.id})">Add to Cart</button>
<span class="heart" onclick="toggleFavorite(${item.id}, this)">❤</span>

        </div>
      </div>
    `;
  }).join("");

  allprod.innerHTML = y;

}
// //
let cart = document.querySelector('#cartLink')
drowitems();

function check(id) {
  if (localStorage.getItem("name")) {
    // لو فيه يوزر → ضيف في الكارت
    addtocart(id);
  } else {
    // لو مفيش يوزر → رسالة + توجيه
    alert("Please log in to continue 🛑");
    window.location = 'loging.html';
  }
}


function addtocart(id) {
  let chosenItem = prod.find((item) => item.id === id);
  cart.innerHTML += `<p> ${chosenItem.title}</p>`
}
// ---------------------------------------------------------
let prodactNum = document.querySelector(".prodactNum");
let cartBox = document.querySelector(".cart"); // 🟢 جبت الديف الأساسي

function updateCartCount() {
  let items = cart.querySelectorAll("div");
  prodactNum.textContent = items.length;

  // 🟢 اخفاء/اظهار الكارت حسب وجود منتجات
  if (items.length === 0) {
    cartBox.style.display = "none";
  } else {
    cartBox.style.display = "block";
  }
}

// إضافة عنصر
function addtocart(id) {
  let chosenItem = prod.find((item) => item.id === id);

  let newItem = document.createElement("div");
  newItem.innerHTML = `
    ${chosenItem.title} - ${chosenItem.price}$
    <button onclick="removeFromCart(this, ${chosenItem.id})">❌</button>
  `;

  cart.appendChild(newItem);
  updateCartCount();

  // 🟢 نخزن المنتج الجديد
  let cartData = JSON.parse(localStorage.getItem("cartItems")) || [];
  cartData.push(chosenItem);
  localStorage.setItem("cartItems", JSON.stringify(cartData));
}

// حذف عنصر
function removeFromCart(button, id) {
  button.parentElement.remove();
  updateCartCount();

  let cartData = JSON.parse(localStorage.getItem("cartItems")) || [];
  let index = cartData.findIndex(item => item.id === id);
  if (index !== -1) {
    cartData.splice(index, 1);
  }
  localStorage.setItem("cartItems", JSON.stringify(cartData));
}

// 🟢 تحميل المنتجات المخزنة بعد كل رفرش
function loadCartFromStorage() {
  let cartData = JSON.parse(localStorage.getItem("cartItems")) || [];
  cartData.forEach(item => {
    let newItem = document.createElement("div");
    newItem.innerHTML = `
      ${item.title} - ${item.price}$
      <button onclick="removeFromCart(this, ${item.id})">❌</button>
    `;
    cart.appendChild(newItem);
  });
  updateCartCount();
}

// 🟢 استدعاء عند فتح الصفحة
loadCartFromStorage();

// ------------------------------favorites-------------------------------------------
function toggleFavorite(id, heartElement) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  let chosenItem = prod.find(item => item.id === id);
  let exists = favorites.some(item => item.id === id);

  if (exists) {
    favorites = favorites.filter(item => item.id !== id);
    heartElement.classList.remove("liked");
  } else if (chosenItem) {
    favorites.push(chosenItem);
    heartElement.classList.add("liked");
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));
}



// 🟢 بعد رسم المنتجات خلي القلوب على الحالة المخزنة
function loadFavorites() {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  favorites.forEach(fav => {
    let heart = document.querySelector(`.heart[onclick="toggleFavorite(${fav.id}, this)"]`);
    if (heart) {
      heart.classList.add("liked");
    }
  });
}
drowitems();
loadFavorites();


// 🟢 البحث الفوري
let searchInput = document.querySelector("#searchInput");

searchInput.addEventListener("input", function () {
  let query = searchInput.value.toLowerCase().trim();

  let filtered = prod.filter(item =>
    item.title.toLowerCase().includes(query) ||
    item.abut.toLowerCase().includes(query)
  );

  // لو مفيش نتائج
  if (filtered.length === 0) {
    allprod.innerHTML = `<p class="empty-msg">No products found 🔍</p>`;
  } else {
    let y = filtered.map((item) => {
      return `
        <div class="card">
          <img src="${item.ImagUrl}" alt="Product Image">
          <div class="card-content">
              <h3>${item.title}</h3>
              <p>${item.abut}</p>
          </div>
          <div class="actions">
              <button class="btn" onclick="check(${item.id})">Add to Cart</button>
              <span class="heart" onclick="toggleFavorite(${item.id}, this)">❤</span>
          </div>
        </div>
      `;
    }).join("");

    allprod.innerHTML = y;

    // 🟢 رجّع القلوب المحفوظة
    loadFavorites();
  }
});
