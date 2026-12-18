const express=require('express');const app=express();app.use(express.json());
const payments=[];
app.post('/payments',(req,res)=>{
 const {orderId,amount}=req.body||{};
 if(!orderId||!Number.isFinite(Number(amount))||Number(amount)<=0)return res.status(400).json({error:'Valid orderId and amount are required'});
 const payment={id:`PAY-${Date.now()}`,orderId,amount:Number(amount),status:'SUCCESS',createdAt:new Date().toISOString()};
 payments.push(payment);res.status(201).json({...payment,message:'Demo payment successful (no money charged).'});
});
app.get('/payments',(req,res)=>res.json(payments));
app.get('/health',(req,res)=>res.json({service:'payment-service',status:'ok'}));
app.listen(3003,()=>console.log('Payment service on 3003'));
