const express=require('express');const app=express();app.use(express.json());
const restaurants=[
{id:'r1',name:'The Pizza Corner',cuisine:'Italian',deliveryTime:'25–30 min',emoji:'🍕'},
{id:'r2',name:'Burger Barn',cuisine:'American',deliveryTime:'20–25 min',emoji:'🍔'},
{id:'r3',name:'Spice Route',cuisine:'Indian',deliveryTime:'30–35 min',emoji:'🍛'},
{id:'r4',name:'Green Bowl',cuisine:'Healthy',deliveryTime:'15–20 min',emoji:'🥗'}
];
const menus={
r1:[{id:'p1',name:'Margherita Pizza',description:'Classic cheese and basil.',price:249,emoji:'🍕'},{id:'p2',name:'Farmhouse Pizza',description:'Loaded with fresh vegetables.',price:329,emoji:'🍕'},{id:'p3',name:'Garlic Bread',description:'Toasted bread with garlic butter.',price:119,emoji:'🥖'}],
r2:[{id:'b1',name:'Classic Veg Burger',description:'Crispy patty with fresh lettuce.',price:149,emoji:'🍔'},{id:'b2',name:'Cheese Burger',description:'Double cheese, extra delicious.',price:199,emoji:'🍔'},{id:'b3',name:'French Fries',description:'Golden and crispy fries.',price:99,emoji:'🍟'}],
r3:[{id:'i1',name:'Paneer Butter Masala',description:'Creamy tomato gravy with paneer.',price:229,emoji:'🍛'},{id:'i2',name:'Veg Biryani',description:'Aromatic rice with vegetables.',price:179,emoji:'🍚'},{id:'i3',name:'Butter Naan',description:'Soft naan brushed with butter.',price:49,emoji:'🫓'}],
r4:[{id:'g1',name:'Protein Power Bowl',description:'A balanced bowl with grains and beans.',price:219,emoji:'🥗'},{id:'g2',name:'Fresh Fruit Bowl',description:'Seasonal fresh fruits.',price:159,emoji:'🍓'}]
};
app.get('/restaurants',(req,res)=>res.json(restaurants));
app.get('/restaurants/:id/menu',(req,res)=>{const restaurant=restaurants.find(r=>r.id===req.params.id);if(!restaurant)return res.status(404).json({error:'Restaurant not found'});res.json({restaurant,menu:menus[restaurant.id]||[]});});
app.get('/health',(req,res)=>res.json({service:'restaurant-service',status:'ok'}));
app.listen(3001,()=>console.log('Restaurant service on 3001'));
