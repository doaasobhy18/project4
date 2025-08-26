let allProducts = document.querySelector(".products")
let products = [
    {
        id: 1,
        count: 0,
        title: "Silver Neckles",
        price: "200",
        category: "Neckles",
        imgUrl: "images/s-nekles.jpg"
    },
    {
        id: 2,
        count: 0,
        title: "Golden Earing",
        price: "200",
        category: "Earings",
        imgUrl: "images/g-earing.jpg"
    },
    {
        id: 3,
        count: 0,
        title: "Silver Neckles",
        price: "100",
        category: "Neckles",
        imgUrl: "images/s-mnekles.jpg"
    },
    {
        id: 4,
        count: 0,
        title: "Black Watch",
        price: "350",
        category: "Watches",
        imgUrl: "images/b-watch.jpg"
    },
    {
        id: 5,
        count: 0,
        title: "Siver Set Rings",
        price: "500",
        category: "Rings",
        imgUrl: "images/s-rings.jpg"
    },
    {
        id: 6,
        count: 0,
        title: " Necklece Set",
        price: "150",
        category: "Neckles",
        imgUrl: "images/nekles-s.jpg"
    },
    {
        id: 7,
        count: 0,
        title: "Black Bracelet",
        price: "100",
        category: "Bracelet",
        imgUrl: "images/b-bracelet.jpg"
    },
    {
        id: 8,
        count: 0,
        title: "Golden Watch",
        price: "400",
        category: "Watches",
        imgUrl: "images/g-watch.jpg"
    },
    {
        id: 9,
        count: 0,
        title: "Bracelet Set",
        price: "300",
        category: "Bracelet",
        imgUrl: "images/bracelet-s.jpg"
    }
]

function drawItem() {
    let y = products.map((item) => {
        return `
        <div class="product-item col-lg-4  col-6  ">
                    <div class="card  card-item mb-4  " >
                        <div class="product-item-desc">
                            <img src="${item.imgUrl}" class="card-img-top img-fluid" alt="s-nekles"
                                style="height: 300px;">
                            <div class="card-body product-item-titles">
                                <h5 class="card-title text-center ">${item.title}</h5>
                                <p class="card-text text-center pt-2" price="200"> Price: ${item.price} $</p>
                                <p class="card-text text-center " category="nekles">Category: ${item.category}</p>
                            </div><!--End card body-->
                        </div><!-- End product desc-->

                        <div class="product-item-action mb-3">
                            <i class="fas fa-heart me-1" onClick="addToFav(${item.id})"></i>
                            <a href="#" class="btn btn-secondary addToCartBtn " onClick="addToCart(${item.id})">Add to Cart</a>
                        </div><!--End product item action-->

                    </div><!--End card-->
        </div><!--End product item-->
        `
    }).join("");
    allProducts.innerHTML = y;
}
drawItem()

let badge = document.querySelector(".badge");
let cartProductsDiv = document.querySelector(".carts_products div");
let addToCartBtn = document.querySelector(".addToCartBtn");
let totalPriceCart = localStorage.getItem("totalPriceCart")
    ? JSON.parse(localStorage.getItem("totalPriceCart"))
    : 0;
let addedItem = localStorage.getItem("productsInCarts")
    ? JSON.parse(localStorage.getItem("productsInCarts"))
    : [];


function renderCart() {
    cartProductsDiv.innerHTML = "";
    addedItem.forEach(item => {
        cartProductsDiv.innerHTML += `
            <p>
                ${item.title} <br>
                Price: ${item.price * item.count}$<br>
                <button class="border-1 mx-1 px-1" onClick="decrease(${item.id})">-</button>
                ${item.count}
                <button class="border-1 mx-1 px-1" onClick="increase(${item.id})">+</button>
                <hr>
            </p>`;
    });
}

function addToCart(id) {
    if (localStorage.getItem("email")) {
        let choosenItem = products.find(item => item.id === id);
        let existingItem = addedItem.find(item => item.id === choosenItem.id);

        if (existingItem) {
            existingItem.count += 1;
        } else {
            let newItem = { ...choosenItem, count: 1 };
            addedItem.push(newItem);
        }
        totalPriceCart += +choosenItem.price;

        localStorage.setItem("productsInCarts", JSON.stringify(addedItem));
        localStorage.setItem("totalPriceCart", JSON.stringify(totalPriceCart));
        renderCart();
        updateBadge();
        badge.style.display = "inline-block";
    } else {
        window.location = "login.html";
    }
}
renderCart();

let fevIcon = document.querySelector(".product-item-action i");
let addedFevItem = localStorage.getItem("fevItems") ? JSON.parse(localStorage.getItem("fevItems")) : [];
function addToFav(id) {                           //Fevorate Function
    if (localStorage.getItem("email")) {          //when user login
        let fevItem = products.find((item) => item.id === id)
        addedFevItem = [...addedFevItem, fevItem]
        localStorage.setItem("fevItems", JSON.stringify(addedFevItem));
        fevIcon.style.color = "red";
    }
    else {
        window.location = "login.html"           //user not login
    }
}

if (addedItem) {                         //if refresh the page the cart not be empty
    addedItem.map((item) => {
        cartProductsDiv.innerHTML += `<p> ${item.title} <br> Price: ${item.price}$<br>
                             <button class="border-1  mx-1 px-1" onClick="decrease(${item.id})">-</button>${item.count}
                             <button class="border-1  mx-1 px-1" onClick="increase(${item.id})">+</button><hr></p>`
    })
    badge.style.display = "inline-block";
    // badge.innerHTML = addedItem.length;
    updateBadge();
}

let shoppingCartIcon = document.querySelector(".shopping_cart")  //show cart Div
let cartProducts = document.querySelector(".carts_products")
shoppingCartIcon.addEventListener("click", openCart)
function openCart() {
    if (cartProductsDiv.innerHTML != "") {

        cartProducts.style.display = "block"

    }

}

function increase(id) {
    let incItem = addedItem.find((item) => item.id === id)
    if (incItem) {
        incItem.count += 1;
        totalPriceCart += +incItem.price;
    }
    updateStorageAndUI();
}
function decrease(id) {
    let decItem = addedItem.find((item) => item.id === id)
    if (decItem) {
        decItem.count -= 1;
        totalPriceCart -= +decItem.price;
        if (decItem.count <= 0) {
            addedItem = addedItem.filter((item) => item.id === id)
        }
    }
    updateStorageAndUI();
}
function updateStorageAndUI() {
    localStorage.setItem("productsInCarts", JSON.stringify(addedItem))
    localStorage.setItem("totalPriceCart", JSON.stringify(totalPriceCart))
    renderCart();
    updateBadge();

    if (addedItem.length === 0) {
        badge.style.display = "none";
        totalPriceCart = 0;
        localStorage.removeItem("totalPriceCart");
    }
}
function updateBadge() {
    let totalCount = addedItem.reduce((sum, item) => sum + item.count, 0);
    if (totalCount > 0) {
        badge.style.display = "inline-block";
        badge.innerHTML = totalCount;
    } else {
        badge.style.display = "none";
    }
}

let searchType = document.querySelector("#search-type")
let searchInput = document.querySelector("#search-input")
let searchBtn = document.querySelector("#search-btn")

searchBtn.addEventListener("click", doSearch)
searchInput.addEventListener("keyup", doSearch)  //live search

function doSearch() {
    let query = searchInput.value.trim().toLowerCase();
    let type = searchType.value;
    let results = [];

    if (type === "Search by Product Name") {
        results = products.filter((item) => item.title.toLowerCase().includes(query))
    }
    else if (type === "Search by Category") {
        results = products.filter((item) => item.category.toLowerCase().includes(query))
    }
    displayResults(results)
}
function displayResults(results) {
    allProducts.innerHTML = ""
    if (results.length === 0) {
        allProducts.innerHTML = "No Result Found"
        return;
    }
    results.forEach((item) => {
        allProducts.innerHTML += `
        <div class="product-item col-lg-4  col-6  ">
                    <div class="card  card-item mb-4  " >
                        <div class="product-item-desc">
                            <img src="${item.imgUrl}" class="card-img-top img-fluid" alt="s-nekles"
                                style="height: 300px;">
                            <div class="card-body product-item-titles">
                                <h5 class="card-title text-center ">${item.title}</h5>
                                <p class="card-text text-center pt-2" price="200"> Price: ${item.price} $</p>
                                <p class="card-text text-center " category="nekles">Category: ${item.category}</p>
                            </div><!--End card body-->
                        </div><!-- End product desc-->

                        <div class="product-item-action mb-3">
                            <i class="fas fa-heart me-1" onClick="addToFav(${item.id})"></i>
                            <a href="#" class="btn btn-secondary addToCartBtn " onClick="addToCart(${item.id})">Add to Cart</a>
                        </div><!--End product item action-->

                    </div><!--End card-->
        </div><!--End product item-->
        `
    }
    )
}

















