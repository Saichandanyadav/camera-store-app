let cart = [];
const cartSidebar = document.getElementById('cart-sidebar');
const mainNav = document.getElementById('mainNav');

function swap(el) {
    const mainImg = document.getElementById("mainImage");
    mainImg.src = el.src;
    document.querySelectorAll('.thumbs img').forEach(img => img.classList.remove('active'));
    el.classList.add('active');
}

function toggleCart() {
    cartSidebar.classList.toggle('active');
}

function toggleMenu() {
    mainNav.classList.toggle('active');
}

document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
    });
});

function addToCart(name, price, img) {
    cart.push({ name, price, img });
    updateCartUI();
    if(!cartSidebar.classList.contains('active')) toggleCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartContainer = document.getElementById('cart-items');
    const countLabel = document.getElementById('cart-count');
    const totalLabel = document.getElementById('cart-total');
    
    cartContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartContainer.innerHTML += `
            <div style="display:flex; align-items:center; gap:15px; margin-bottom:20px; border-bottom:1px solid #f0f0f0; padding-bottom:15px;">
                <img src="${item.img}" style="width:60px; height:60px; object-fit:contain; background:#f9f9f9; border-radius:8px">
                <div style="flex:1">
                    <h4 style="font-size:14px; color:#111; margin-bottom:4px">${item.name}</h4>
                    <p style="color:#c9a227; font-weight:800; font-size:14px">₹${item.price.toLocaleString()}</p>
                </div>
                <i class="fas fa-trash-alt" onclick="removeFromCart(${index})" style="cursor:pointer; color:#ff4d4d; font-size:14px; padding:10px"></i>
            </div>
        `;
    });

    countLabel.innerText = cart.length;
    totalLabel.innerText = `₹${total.toLocaleString()}`;
}

window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.background = "#000";
        header.style.padding = "10px 5%";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";
    } else {
        header.style.background = "rgba(10, 10, 10, 0.98)";
        header.style.padding = "15px 5%";
        header.style.boxShadow = "none";
    }
});