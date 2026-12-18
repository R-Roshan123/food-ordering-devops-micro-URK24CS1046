const API = '';
let cart = [];
let selectedRestaurant = null;
const $ = (id) => document.getElementById(id);
const money = (n) => `₹${Number(n).toFixed(0)}`;

async function request(path, options={}) {
  const response = await fetch(`/api${path}`, {
    headers: {'Content-Type':'application/json'}, ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Request failed');
  return data;
}
async function loadRestaurants() {
  try {
    const restaurants = await request('/restaurants');
    $('status').textContent = 'Services connected';
    $('restaurants').innerHTML = restaurants.map(r => `
      <article class="restaurant-card" data-id="${r.id}">
        <div class="food-emoji">${r.emoji}</div><h3>${r.name}</h3>
        <p>${r.cuisine} · ${r.deliveryTime}</p>
      </article>`).join('');
    document.querySelectorAll('.restaurant-card').forEach(card =>
      card.addEventListener('click', () => loadMenu(card.dataset.id)));
    if (restaurants.length) loadMenu(restaurants[0].id);
  } catch (e) { $('status').textContent = `Could not connect: ${e.message}`; }
}
async function loadMenu(id) {
  try {
    const data = await request(`/restaurants/${id}/menu`);
    selectedRestaurant = data.restaurant;
    $('menu-title').textContent = `${data.restaurant.name} menu`;
    $('menu').innerHTML = data.menu.map(item => `
      <article class="food-card">
        <div class="food-top"><span>${item.emoji}</span><b class="price">${money(item.price)}</b></div>
        <h3>${item.name}</h3><p>${item.description}</p>
        <button class="primary" data-item="${item.id}">Add to cart</button>
      </article>`).join('');
    document.querySelectorAll('[data-item]').forEach(btn => btn.addEventListener('click', () => {
      const item = data.menu.find(x => x.id === btn.dataset.item);
      const existing = cart.find(x => x.id === item.id);
      if (existing) existing.quantity++; else cart.push({...item, quantity:1, restaurantId:id, restaurantName:data.restaurant.name});
      renderCart();
    }));
  } catch(e) { $('menu').textContent = e.message; }
}
function renderCart() {
  $('cart-count').textContent = cart.reduce((s,x)=>s+x.quantity,0);
  $('cart-items').innerHTML = cart.length ? cart.map(x=>`
    <div class="cart-line"><span>${x.emoji} ${x.name} × ${x.quantity}</span><b>${money(x.price*x.quantity)}</b></div>`).join('') : '<p class="muted">Your cart is empty.</p>';
  $('cart-total').textContent = money(cart.reduce((s,x)=>s+x.price*x.quantity,0));
}
function openCart(open) { $('cart-panel').classList.toggle('open',open); $('overlay').classList.toggle('show',open); }
$('cart-toggle').onclick=()=>openCart(true);
$('close-cart').onclick=()=>openCart(false);
$('overlay').onclick=()=>openCart(false);
$('checkout').onclick=async()=>{
  const customerName=$('customer-name').value.trim();
  if(!cart.length){$('checkout-message').textContent='Add an item before placing an order.';return;}
  if(!customerName){$('checkout-message').textContent='Please enter your name.';return;}
  $('checkout').disabled=true; $('checkout-message').textContent='Placing your order…';
  try{
    const order=await request('/orders',{method:'POST',body:JSON.stringify({customerName,items:cart.map(x=>({itemId:x.id,name:x.name,price:x.price,quantity:x.quantity,restaurantId:x.restaurantId,restaurantName:x.restaurantName}))})});
    const payment=await request('/payments',{method:'POST',body:JSON.stringify({orderId:order.id,amount:order.total})});
    $('checkout-message').textContent=`Order #${order.id} placed! ${payment.message}`;
    cart=[];renderCart();
  }catch(e){$('checkout-message').textContent=`Could not place order: ${e.message}`;}
  finally{$('checkout').disabled=false;}
};
renderCart();loadRestaurants();
