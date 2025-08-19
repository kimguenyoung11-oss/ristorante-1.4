
const CART_KEY = "ktakeout_cart_v1";
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "{}");
const saveCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));
function cartCount(){const c=getCart(); return Object.values(c).reduce((a,b)=>a+b,0);}
function addToCart(id, qty=1){const c=getCart(); c[id]=(c[id]||0)+qty; if(c[id]<=0) delete c[id]; saveCart(c); updateCartBadge();}
function setQty(id, qty){const c=getCart(); if(qty<=0) delete c[id]; else c[id]=qty; saveCart(c); updateCartBadge();}
function clearCart(){saveCart({}); updateCartBadge();}
function updateCartBadge(){document.querySelectorAll("[data-cart-count]").forEach(e=>e.textContent=cartCount());}
document.addEventListener("DOMContentLoaded", updateCartBadge);
