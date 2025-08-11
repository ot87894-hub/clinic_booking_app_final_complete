
/* Run this after npm install in backend to seed the doctor account:
   node seed_doctor.js
*/
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const Doctor = require('./models/Doctor');
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/clinic_db';
mongoose.connect(MONGO, {useNewUrlParser:true, useUnifiedTopology:true}).then(async ()=> {
  const pw = await bcrypt.hash(process.env.DOCTOR_PASSWORD || 'taha@1974', 10);
  const d = new Doctor({email: process.env.DOCTOR_EMAIL || 'antaha1974@gmail.com', password: pw, phone: '01002334562', whatsapp: '01002334562', price: 200, availability: [{day:1, slots:[{start:'09:00',end:'09:30'},{start:'10:00',end:'10:30'}]},{day:3, slots:[{start:'14:00',end:'14:30'}]}]});
  await Doctor.deleteMany({email: d.email});
  await d.save();
  console.log('Doctor seeded', d._id.toString());
  process.exit(0);
}).catch(e=> console.error(e));
