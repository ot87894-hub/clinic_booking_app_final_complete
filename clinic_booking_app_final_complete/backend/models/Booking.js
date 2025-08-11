
const mongoose = require('mongoose');
const BookingSchema = new mongoose.Schema({
  patientName: String,
  age: Number,
  email: String,
  phone: String,
  extra: String,
  serviceType: {type:String, enum:['consultation','surgery']},
  doctor: {type: mongoose.Schema.Types.ObjectId, ref: 'Doctor'},
  slot: {date: String, start: String, end: String},
  files: [String],
  createdAt: {type: Date, default: Date.now}
});
module.exports = mongoose.model('Booking', BookingSchema);
