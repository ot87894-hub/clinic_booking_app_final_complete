
const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const jwt = require('jsonwebtoken');

function auth(req,res,next){
  const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
  if(!token) return res.status(401).json({msg:'No token'});
  try{
    const data = jwt.verify(token, process.env.JWT_SECRET || 'change_this_secret');
    req.doctorId = data.id;
    next();
  }catch(e){ return res.status(401).json({msg:'Invalid token'}); }
}

router.get('/:id', async (req,res)=> {
  const d = await Doctor.findById(req.params.id);
  if(!d) return res.status(404).json({msg:'Not found'});
  res.json(d);
});

router.post('/update', auth, async (req,res)=> {
  const {availability, price, phone, whatsapp} = req.body;
  const d = await Doctor.findById(req.doctorId);
  if(!d) return res.status(404).json({msg:'Not found'});
  if(availability) d.availability = availability;
  if(price !== undefined) d.price = price;
  if(phone) d.phone = phone;
  if(whatsapp) d.whatsapp = whatsapp;
  await d.save();
  res.json({ok:true, doctor:d});
});

module.exports = router;
