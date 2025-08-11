
import React, {useState} from 'react';
import RoleSelection from './views/RoleSelection';
import PatientForm from './views/PatientForm';
import DoctorLogin from './views/DoctorLogin';
import DoctorDashboard from './views/DoctorDashboard';

export default function App(){
  const [route, setRoute] = useState('role');
  const [lang, setLang] = useState('ar'); // default Arabic
  const [doctorAuth, setDoctorAuth] = useState(null);
  const [doctorId, setDoctorId] = useState(null);

  return (
    <div className="app p-6">
      <header className="topbar flex justify-end mb-4">
        <button className="btn" onClick={()=> setLang(lang==='ar'?'en':'ar')}>{lang==='ar'?'English':'العربية'}</button>
      </header>
      <main>
        {route==='role' && <RoleSelection goto={setRoute} />}
        {route==='patient' && <PatientForm goto={setRoute} />}
        {route==='doctorLogin' && <DoctorLogin onLogin={(id)=>{ setDoctorId(id); setDoctorAuth(true); setRoute('doctorDash')}} />}
        {route==='doctorDash' && <DoctorDashboard doctorId={doctorId} />}
      </main>
    </div>
  );
}
