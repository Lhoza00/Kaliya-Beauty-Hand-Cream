/*=====================================
    script.js
=====================================*/

const hero = document.getElementById("hero");
const variantGrid = document.getElementById("variantGrid");

const stickyName = document.getElementById("stickyName");
const stickyPrice = document.getElementById("stickyPrice");
const buyButton = document.getElementById("buyNow");

let products = [];
let activeProduct = null;

/*=============================
    Load Products
=============================*/

fetch("products.json")
    .then(response => response.json())
    .then(data => {

        products = data;

        buildCards();

        selectProduct(products[0]);

    });

/*=============================
    Create Product Cards
=============================*/

function buildCards(){

    variantGrid.innerHTML = "";

    products.forEach(product=>{

        const card = document.createElement("div");

        card.className = "variantCard";

        card.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.shortName}</h3>

            <p>${product.shortDescription}</p>

            <div class="variantPrice">

                ${product.price}

            </div>

        `;

        card.onclick = ()=>{

            selectProduct(product);

        };

        variantGrid.appendChild(card);

    });

}

/*=============================
    Hero
=============================*/

function selectProduct(product){

    activeProduct = product;

    hero.classList.add("fade-out");

    setTimeout(()=>{

        hero.innerHTML = `

        <div class="heroContent">

            <span class="badge">

                🍓 Fruit Extract Formula

            </span>

            <h1>

                ${product.name}

            </h1>

            <p>

                ${product.description}

            </p>

            <div class="price">

                ${product.price}

            </div>

            <button class="buyBtn">

                Buy Now

            </button>

        </div>

        <div class="heroImage">

            <img

            src="${product.image}"

            alt="${product.name}"

            >

        </div>

        `;

        hero.classList.remove("fade-out");

        hero.classList.add("fade-in");

        updateTheme(product);

        updateSticky(product);

        updateCards(product);

    },250);
    document.getElementById("hero").scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}

/*=============================
    Theme
=============================*/

function updateTheme(product){

    document.documentElement.style.setProperty(

        "--primary",

        product.primary

    );

    document.documentElement.style.setProperty(

        "--secondary",

        product.secondary

    );

    document.documentElement.style.setProperty(

        "--background",

        product.background

    );

}

/*=============================
    Sticky Buy
=============================*/

function updateSticky(product){

    stickyName.textContent = product.name;

    stickyPrice.textContent = product.price;

    buyButton.onclick=()=>{

        alert(

            "Buying: " +

            product.name

        );

    }

}

/*=============================
    Active Card
=============================*/

function updateCards(product){

    const cards = document.querySelectorAll(".variantCard");

    cards.forEach((card,index)=>{

        card.classList.remove("active");

        if(products[index].id===product.id){

            card.classList.add("active");

        }

    });

}

/*=============================
    Buy Button
=============================*/

buyButton.addEventListener(

    "click",

    ()=>{

        if(!activeProduct) return;

        alert(

            "Buying " +

            activeProduct.name

        );

    }

);

/*=============================
    Optional HTMX Support
=============================*/

document.body.addEventListener(

    "htmx:afterSwap",

    ()=>{

        console.log(

            "Hero Updated"

        );

    }

);