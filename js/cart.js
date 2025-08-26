let productsInCart = localStorage.getItem("productsInCarts")
let productsInFav = localStorage.getItem("fevItems")
let totalPriceCart = localStorage.getItem("totalPriceCart")

let allProductsInCart = document.querySelector(".products_in_cart")
let allProductsInFav = document.querySelector(".products_in_fav")
let totalPriceDiv = document.querySelector(".total-price")
let badge = document.querySelector(".badge")

let totalPriceInCart = JSON.parse(totalPriceCart);
let productFav = JSON.parse(productsInFav);
let productsCart = JSON.parse(productsInCart)

if (productsInCart) {
    let cartItems = JSON.parse(productsInCart)
    drawCartProducts(cartItems)
}
if (productsInFav) {
    let favItems = JSON.parse(productsInFav)
    drawFavProducts(favItems)
}
else {
    allProductsInFav.innerHTML = "No Favourite Item "
}

function drawCartProducts(cproducts) {                 //draw cart products
    let y = cproducts.map((item) => {
        return `
           <div class="card m-3" style="max-width: 440px;">
                    <div class="row g-0">
                        <div class="col-md-4 ">
                            <img src="${item.imgUrl}" class="img-fluid mt-4 rounded-1 " alt="...">
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <h5 class="card-title">${item.title}</h5>
                                <p class="card-text">Category: ${item.category}</p>
                                <p class="card-text"><small class="text-body-secondary">Price: ${item.price * item.count} $ </small></p>
                                <button class="btn mx-1 border border-1" onClick="decrease(${item.id})">-</button>${item.count}
                                <button
                                    class="btn mx-1 border border-1" onClick="increase(${item.id})">+</button><button class="btn btn-danger removeFromCartBtn" onClick="removeFromCart(${item.id})">
                                    Remove From cart</button>
                            </div>
                        </div>
                    </div>
           </div><!--End card-->
        `
    }).join("");
    allProductsInCart.innerHTML = y;
    badge.style.display = "inline-block";
    let cartItemsLength = JSON.parse(productsInCart)
    badge.innerHTML = cartItemsLength.length;
    // updateBadge();
    totalPriceDiv.innerHTML = "Total Price : " + JSON.parse(totalPriceCart) + " $"

}

//remove function
function removeFromCart(id) {
    if (productsCart) {
        let newproductsCart = productsCart.filter((item) => item.id !== id)
        localStorage.setItem("newproductsCart", JSON.stringify(newproductsCart))
        let yy = newproductsCart.map((item) => {
            return `
           <div class="card m-3" style="max-width: 440px;">
                    <div class="row g-0">
                        <div class="col-md-4 ">
                            <img src="${item.imgUrl}" class="img-fluid mt-4 rounded-1 " alt="...">
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <h5 class="card-title">${item.title}</h5>
                                <p class="card-text">Category: ${item.category}</p>
                                <p class="card-text"><small class="text-body-secondary">Price: ${item.price} $ </small></p>
                                <button class="btn mx-1 border border-1" onClick="decrease(${item.id})">-</button>${item.count}
                                <button
                                    class="btn mx-1 border border-1" onClick="increase(${item.id})">+</button><button class="btn btn-danger removeFromCartBtn" onClick="removeFromCart(${item.id})">
                                    Remove From cart</button>
                            </div>
                        </div>
                    </div>
           </div><!--End card-->
        `
        }).join("");
        allProductsInCart.innerHTML = yy;
        localStorage.setItem("productsInCarts", JSON.stringify(newproductsCart))
        badge.style.display = "inline-block";
        badge.innerHTML = newproductsCart.length;
        // updateBadge();
        let newtotalPriceCart = newproductsCart.reduce((acc, item) => acc + item.price, 0);
        totalPriceDiv.innerHTML = "Total Price : " + newtotalPriceCart + " $"


    }
    else {
        allProductsInCart.innerHTML = "Cart is Empty"
        localStorage.setItem("totalPriceCart", 0);
        totalPriceDiv.innerHTML = "Total Price : " + JSON.parse(localStorage.getItem("totalPriceCart")) + " $";
    }

}


function drawFavProducts(fItems) {                  //draw favoraite products
    let x = fItems.map((item) => {
        return `
           <div class="card m-3" style="max-width: 440px;">
                    <div class="row g-0">
                        <div class="col-md-4 ">
                            <img src="${item.imgUrl}" class="img-fluid  rounded-1 " alt="..." >
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <h5 class="card-title">${item.title}</h5>
                                <p class="card-text">Category: ${item.category}</p>
                                <i class="fas fa-heart me-1 text-danger" onClick="RemoveFromFav(${item.id})"></i>
                            </div>
                        </div>
                    </div>
           </div><!--End card-->
        `
    }).join("");
    allProductsInFav.innerHTML = x;
}


function RemoveFromFav(id) {                 //remove from fav function
    if (productFav) {
        let newProductFav = productFav.filter((item) => item.id !== id)
        let xx = newProductFav.map((item) => {
            return `
             <div class="card m-3" style="max-width: 440px;">
                    <div class="row g-0">
                        <div class="col-md-4 ">
                            <img src="${item.imgUrl}" class="img-fluid  rounded-1 " alt="..." >
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <h5 class="card-title">${item.title}</h5>
                                <p class="card-text">Category: ${item.category}</p>
                                <i class="fas fa-heart me-1 text-danger" onClick="RemoveFromFav(${item.id})"></i>
                            </div>
                        </div>
                    </div>
           </div><!--End card-->
            `
        }).join("");
        allProductsInFav.innerHTML = xx;
        localStorage.setItem("fevItems", JSON.stringify(newProductFav))
    }
    else {
        allProductsInFav.innerHTML = "No Favoraite Item";
    }

}

function increase(id) {                          //increase Function
    let incItem = productsCart.find((item) => item.id === id)
    if (incItem) {
        incItem.count += 1;
        totalPriceInCart += +incItem.price;
    }
    updateStorageAndUI();
}
function decrease(id) {                        //decrease function
    let decItem = productsCart.find((item) => item.id === id)
    if (decItem) {
        decItem.count -= 1;
        totalPriceInCart -= +decItem.price;
        if (decItem <= 0) {
            productsCart = productsCart.filter((item) => item.id === id)
        }
    }
    updateStorageAndUI();
}
function updateStorageAndUI() {                //update UI function
    localStorage.setItem("productsInCarts", JSON.stringify(productsCart))
    localStorage.setItem("totalPriceCart", JSON.stringify(totalPriceInCart))
    renderCart();
    updateBadge();
    badge.innerHTML = productsCart.length;
    if (productsCart.length === 0) {
        badge.style.display = "none";
        totalPriceInCart = 0;
        localStorage.removeItem("totalPriceCart");
    }
}
function renderCart() {                    //render cart function
    allProductsInCart.innerHTML = ""
    productsCart.forEach((item) => {
        allProductsInCart.innerHTML += `
        <div class="card m-3" style="max-width: 440px;">
                    <div class="row g-0">
                        <div class="col-md-4 ">
                            <img src="${item.imgUrl}" class="img-fluid mt-4 rounded-1 " alt="...">
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <h5 class="card-title">${item.title}</h5>
                                <p class="card-text">Category: ${item.category}</p>
                                <p class="card-text"><small class="text-body-secondary">Price: ${item.price * item.count} $ </small></p>
                                <button class="btn mx-1 border border-1" onClick="decrease(${item.id})">-</button>${item.count}
                                <button
                                    class="btn mx-1 border border-1" onClick="increase(${item.id})">+</button><button class="btn btn-danger removeFromCartBtn" onClick="removeFromCart(${item.id})">
                                    Remove From cart</button>
                            </div>
                        </div>
                    </div>
           </div><!--End card-->
        `
    })
    totalPriceDiv.innerHTML = "Total Price : " + JSON.parse(localStorage.getItem("totalPriceCart")) + " $"
}
function updateBadge() {
    let totalCount = productsCart.reduce((sum, item) => sum + item.count, 0);
    if (totalCount > 0) {
        badge.style.display = "inline-block";
        badge.innerHTML = totalCount;
    } else {
        badge.style.display = "none";
    }
}
