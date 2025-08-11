
import React from 'react';
export default function RoleSelection({goto}){
  return (
    <div className="text-center p-10">
      <h1 className="text-2xl font-bold">مرحبا — اختر دورك</h1>
      <div className="flex gap-4 justify-center mt-6">
        <button className="btn" onClick={()=> goto('patient')}>مريض</button>
        <button className="btn" onClick={()=> goto('doctorLogin')}>دكتور</button>
      </div>
    </div>
  );
}
