
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Booking = require('../models/Booking');
const Doctor = require('../models/Doctor');
const nodemailer = require('nodemailer');

const storage = multer.diskStorage({
  destination: (req,file,cb) => cb(null, 'uploads/'),
  filename: (req,file,cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({storage});

function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASS
    }
  });
}

router.post('/', upload.array('files', 8), async (req,res) => {
  try {
    const {patientName, age, email, phone, extra, serviceType, doctorId, slot} = req.body;
    const parsedSlot = JSON.parse(slot);
    const existing = await Booking.findOne({'doctor': doctorId, 'slot.date': parsedSlot.date, 'slot.start': parsedSlot.start});
    if(existing) return res.status(400).json({msg:'Slot already booked'});

    const files = (req.files || []).map(f => f.path);
    const booking = new Booking({
      patientName, age, email, phone, extra,
      serviceType, doctor: doctorId, slot: parsedSlot, files
    });
    await booking.save();

    const doctor = await Doctor.findById(doctorId);
    const transporter = createTransporter();
    const attachments = (req.files || []).map(f => ({filename: path.basename(f.path), path: f.path}));

    const htmlToDoctor = `
      <p>New booking received</p>
      <ul>
        <li><strong>Patient:</strong> ${patientName}</li>
        <li><strong>Phone:</strong> ${phone}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Service:</strong> ${serviceType}</li>
        <li><strong>Slot:</strong> ${parsedSlot.date} ${parsedSlot.start} - ${parsedSlot.end}</li>
        <li><strong>Extra:</strong> ${extra || '-'}</li>
      </ul>
    `;

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: doctor.email,
      subject: 'New booking received',
      html: htmlToDoctor,
      attachments
    });

    const htmlToPatient = `
      <p>Dear ${patientName},</p>
      <p>Your booking for <strong>${serviceType}</strong> on <strong>${parsedSlot.date}</strong> at <strong>${parsedSlot.start}</strong> has been confirmed.</p>
      <p>Clinic contact: ${doctor.phone || ''} - WhatsApp: ${doctor.whatsapp || ''}</p>
    `;

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: 'Booking confirmation',
      html: htmlToPatient,
      attachments
    });

    res.json({ok:true, booking});
  } catch (err) {
    console.error(err);
    res.status(500).json({err: err.message});
  }
});

router.get('/doctor/:doctorId', async (req,res) => {
  const list = await Booking.find({doctor: req.params.doctorId}).sort({createdAt:-1});
  res.json(list);
});

module.exports = router;
