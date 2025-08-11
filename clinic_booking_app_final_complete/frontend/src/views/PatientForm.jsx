
import React, {useState, useEffect} from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export default function PatientForm({goto}){
  const [form, setForm] = useState({patientName:'', age:'', email:'', phone:'', extra:'', serviceType:'consultation'});
  const [files, setFiles] = useState([]);
  const [msg, setMsg] = useState('');
  const [doctor, setDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);

  useEffect(()=> {
    const doctorId = window.__CLINIC_DOCTOR_ID__;
    if(!doctorId) return;
    axios.get(`http://localhost:5000/api/doctor/${doctorId}`).then(r=> setDoctor(r.data)).catch(()=> {});
  },[]);

  useEffect(()=> {
    if(!doctor || !selectedDate) return;
    const day = new Date(selectedDate).getDay();
    const avail = doctor.availability?.find(a=> a.day === day);
    if(!avail) { setAvailableSlots([]); return; }
    setAvailableSlots(avail.slots || []);
  }, [doctor, selectedDate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if(!doctor) return setMsg('لا يوجد دكتور محدد');
      if(!selectedDate) return setMsg('اختر يوم');
      if(availableSlots.length === 0) return setMsg('لا توجد مواعيد متاحة لليوم المختار');

      const slot = availableSlots[0];
      const fd = new FormData();
      Object.entries(form).forEach(([k,v])=> fd.append(k,v));
      fd.append('doctorId', window.__CLINIC_DOCTOR_ID__ || doctor._id);
      fd.append('slot', JSON.stringify({date: selectedDate.toISOString().slice(0,10), start: slot.start, end: slot.end}));
      files.forEach(f => fd.append('files', f));
      const res = await axios.post('http://localhost:5000/api/bookings', fd);
      setMsg('تم الحجز — تأكيد أُرسل عبر الإيميل');
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.msg || 'خطأ أثناء الحجز');
    }
  };

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="p-6">
      <button className="btn mb-4" onClick={()=> goto('role')}>رجوع</button>
      <h2 className="text-xl font-semibold">نموذج المريض</h2>
      <div className="flex gap-6 mt-4">
        <div className="flex-1">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div><label>الاسم</label><input required value={form.patientName} onChange={e=> setForm({...form, patientName: e.target.value})} className="w-full p-2 rounded border" /></div>
            <div><label>العمر</label><input required value={form.age} onChange={e=> setForm({...form, age: e.target.value})} className="w-full p-2 rounded border" /></div>
            <div><label>الإيميل</label><input required value={form.email} onChange={e=> setForm({...form, email: e.target.value})} className="w-full p-2 rounded border" /></div>
            <div><label>الهاتف</label><input required value={form.phone} onChange={e=> setForm({...form, phone: e.target.value})} className="w-full p-2 rounded border" /></div>
            <div><label>بيانات إضافية</label><textarea value={form.extra} onChange={e=> setForm({...form, extra: e.target.value})} className="w-full p-2 rounded border" /></div>
            <div><label>الملفات (أشعة/تحاليل)</label><input type="file" multiple onChange={e=> setFiles(Array.from(e.target.files))} /></div>
            <div>
              <label>نوع الخدمة</label>
              <select value={form.serviceType} onChange={e=> setForm({...form, serviceType: e.target.value})} className="p-2 rounded border">
                <option value="consultation">كشف</option>
                <option value="surgery">عملية</option>
              </select>
            </div>
            <button className="btn" type="submit">احجز</button>
          </form>
          {msg && <div className="mt-3 p-2 bg-green-50 rounded">{msg}</div>}
        </div>
        <div style={{width:340}}>
          <h3 className="font-semibold">التقويم — اختر يوم</h3>
          <Calendar onChange={setSelectedDate} value={selectedDate} />
          <div className="mt-3">
            <h4 className="font-medium">الأوقات المتاحة</h4>
            {availableSlots.length===0 && <div>لا توجد أوقات متاحة</div>}
            <ul>
              {availableSlots.map((s,idx)=> <li key={idx}>{s.start} - {s.end}</li>)}
            </ul>
          </div>
          <div className="mt-3">
            {doctor && <div>سعر الكشف: {doctor.price || '—'} جنيه<br/>واتساب: <a href={"https://wa.me/20" + (doctor.whatsapp || '').replace('+','').replace(/^0/,'')} target="_blank" rel="noreferrer">{doctor.whatsapp || doctor.phone}</a></div>}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
