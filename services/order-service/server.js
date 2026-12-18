const express=require('express');const app=express();app.use(express.json());
const orders=[];let nextId=1001;
app.post('/orders',(req,res)=>{
 const {customerName,items}=req.body||{};
 if(!customerName||!Array.isArray(items)||!items.length)return res.status(400).json({error:'customerName and at least one item are required'});
 if(items.some(i=>!i.name||!Number.isFinite(Number(i.price))||Number(i.quantity)<1))return res.status(400).json({error:'Invalid order item'});
 const total=items.reduce((sum,i)=>sum+Number(i.price)*Number(i.quantity),0);
 const order={id:nextId++,customerName,items,total,status:'PLACED',createdAt:new Date().toISOString()};
 orders.push(order);res.status(201).json(order);
});
app.get('/orders',(req,res)=>res.json(orders));
app.get('/health',(req,res)=>res.json({service:'order-service',status:'ok'}));
app.listen(3002,()=>console.log('Order service on 3002'));
