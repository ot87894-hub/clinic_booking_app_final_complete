
const mongoose = require('mongoose');
const DoctorSchema = new mongoose.Schema({
  email: {type: String, required:true, unique:true},
  password: {type: String, required:true},
  phone: String,
  whatsapp: String,
  price: {type: Number, default: 0},
  availability: [
    {
      day: Number, // 0-6 Sun-Sat
      slots: [{start: String, end: String}]
    }
  ]
});
module.exports = mongoose.model('Doctor', DoctorSchema);
