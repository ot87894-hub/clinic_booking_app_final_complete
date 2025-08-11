
import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function DoctorDashboard({doctorId}) {
  const [bookings, setBookings] = useState([]);
  const [doctor, setDoctor] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('clinic_token') || '');
  const [price, setPrice] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [availability, setAvailability] = useState([]);

  useEffect(()=> {
    if(!doctorId) return;
    axios.get(`http://localhost:5000/api/bookings/doctor/${doctorId}`).then(r=> setBookings(r.data));
    axios.get(`http://localhost:5000/api/doctor/${doctorId}`).then(r=> { setDoctor(r.data); setPrice(r.data.price || ''); setWhatsapp(r.data.whatsapp || r.data.phone || ''); setAvailability(r.data.availability || []); });
  }, [doctorId]);

  const logout = ()=> { localStorage.removeItem('clinic_token'); window.location.reload(); };

  const saveSettings = async ()=> {
    try {
      const res = await axios.post('http://localhost:5000/api/doctor/update', {price: Number(price), whatsapp, availability}, {headers: {Authorization: 'Bearer ' + token}});
      alert('Saved');
      setDoctor(res.data.doctor);
    } catch (e){ alert('خطأ في الحفظ'); console.error(e); }
  };

  const addSlot = (day) => {
    const s = prompt('أدخل وقت البداية (HH:MM)');
    const e = prompt('أدخل وقت النهاية (HH:MM)');
    if(!s || !e) return;
    const copy = [...availability];
    const idx = copy.findIndex(a=> a.day===day);
    if(idx===-1) copy.push({day, slots:[{start:s,end:e}]});
    else copy[idx].slots.push({start:s,end:e});
    setAvailability(copy);
  };

  const removeSlot = (day, idxToRemove) => {
    const copy = availability.map(a=> ({...a, slots:[...a.slots]}));
    const idx = copy.findIndex(a=> a.day===day);
    if(idx===-1) return;
    copy[idx].slots.splice(idxToRemove,1);
    setAvailability(copy);
  };

  return (
    <div className="p-6">
      <button className="btn mb-4" onClick={logout}>Logout</button>
      <h2 className="text-xl font-semibold">لوحة الدكتور</h2>
      <div className="flex gap-6 mt-4">
        <div className="flex-1">
          <h3 className="font-medium">الحجوزات</h3>
          <ul className="mt-2 space-y-2">
            {bookings.map(b=> <li key={b._id} className="p-2 border rounded bg-white">{b.patientName} — {b.email} — {new Date(b.slot.date).toLocaleDateString()} {b.slot.start}</li>)}
          </ul>
        </div>
        <div style={{width:360}}>
          <h3 className="font-medium">اعدادات العيادة</h3>
          <div className="mt-2">السعر: <input value={price} onChange={e=> setPrice(e.target.value)} className="p-2 rounded border w-full" /></div>
          <div className="mt-2">واتساب/هاتف: <input value={whatsapp} onChange={e=> setWhatsapp(e.target.value)} className="p-2 rounded border w-full" /></div>
          <h4 className="mt-3 font-medium">تعديل الأوقات</h4>
          <div className="mt-2">
            {[0,1,2,3,4,5,6].map(d=> (
              <div key={d} className="border-t pt-2">
                <strong>يوم {d}</strong>
                <button className="btn ml-2" onClick={()=> addSlot(d)}>أضف وقت</button>
                <ul className="mt-1">
                  {(availability.find(a=> a.day===d)?.slots || []).map((s,idx)=> (
                    <li key={idx}>{s.start} - {s.end} <button className="text-red-500 ml-2" onClick={()=> removeSlot(d, idx)}>حذف</button></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <button className="btn mt-3" onClick={saveSettings}>حفظ</button>
        </div>
      </div>
    </div>
  );
}
