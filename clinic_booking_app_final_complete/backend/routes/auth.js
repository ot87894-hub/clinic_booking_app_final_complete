
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Doctor = require('../models/Doctor');
const jwt = require('jsonwebtoken');

router.post('/login', async (req,res) => {
  const {email, password} = req.body;
  const doc = await Doctor.findOne({email});
  if(!doc) return res.status(401).json({msg:'Invalid credentials'});
  const match = await bcrypt.compare(password, doc.password);
  if(!match) return res.status(401).json({msg:'Invalid credentials'});
  const token = jwt.sign({id: doc._id, email: doc.email}, process.env.JWT_SECRET || 'change_this_secret', {expiresIn:'7d'});
  res.json({doctorId: doc._id, email: doc.email, token});
});

router.post('/create', async (req,res) => {
  try {
    const {secret} = req.body;
    if(secret !== (process.env.CREATE_SECRET || 'create_dev_secret')) return res.status(403).json({msg:'Forbidden'});
    const {email, password, phone, whatsapp, price} = req.body;
    const hash = await bcrypt.hash(password, 10);
    const d = new Doctor({email, password: hash, phone, whatsapp, price});
    await Doctor.deleteMany({email});
    await d.save();
    res.json({ok:true, doctorId: d._id});
  } catch(e){ res.status(500).json({err: e.message}); }
});

module.exports = router;
