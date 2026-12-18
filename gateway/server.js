
const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
const PORT = 3000;
const urls = {
  restaurant: process.env.RESTAURANT_URL || 'http://localhost:3001',
  order: process.env.ORDER_URL || 'http://localhost:3002',
  payment: process.env.PAYMENT_URL || 'http://localhost:3003'
};
app.use(express.static(process.env.FRONTEND_DIR || (process.env.DOCKER ? '/frontend' : path.join(__dirname, '../frontend'))));
async function forward(res, url, options) {
  try {
    const upstream = await fetch(url, options);
    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (e) { res.status(503).json({error:'A backend service is unavailable',details:e.message}); }
}
app.get('/api/restaurants',(req,res)=>forward(res,`${urls.restaurant}/restaurants`));
app.get('/api/restaurants/:id/menu',(req,res)=>forward(res,`${urls.restaurant}/restaurants/${req.params.id}/menu`));
app.post('/api/orders',(req,res)=>forward(res,`${urls.order}/orders`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(req.body)}));
app.get('/api/orders',(req,res)=>forward(res,`${urls.order}/orders`));
app.post('/api/payments',(req,res)=>forward(res,`${urls.payment}/payments`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(req.body)}));
app.get('/api/health',(req,res)=>res.json({service:'api-gateway',status:'ok'}));
app.listen(PORT,()=>console.log(`API Gateway running at http://localhost:${PORT}`));
