import React from 'react';
import './acceptedstatcard.css';
import { MdCheckCircleOutline } from "react-icons/md";

function Acceptedstatcard({ count }) {
  return (
    <div className='card2'>
      <div className='icon_symbol'>
        <MdCheckCircleOutline size={36} style={{ color: 'var(--accent-color, #EB6914)' }} />
      </div>

      <div className='details'>
        <p style={{ color: '#64748B', fontWeight: 600, fontSize: '14px' }}>Accepted Jobs</p>
        <h3 style={{ fontSize: '28px', color: '#1E293B', fontWeight: 800 }}>{count}</h3>
        <p style={{ color: '#10B981', fontSize: '13px', fontWeight: 500 }}>Active Engagements</p>
      </div>
    </div>
  );
}

export default Acceptedstatcard;
