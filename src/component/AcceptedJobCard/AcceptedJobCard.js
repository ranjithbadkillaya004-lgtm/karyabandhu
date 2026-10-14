import React from 'react';
import { Link } from 'react-router-dom';
import './acceptedjobcard.css';
import { MdWork } from "react-icons/md";

function AcceptedJobCard({ job }) {
  if (!job) return null;

  return (
    <div className='accepted_job'>
      <div className='work_details'>
        <div className='icon_symbol'>
          <MdWork size={28} style={{ color: 'var(--primary-color, #0071BC)' }} />
        </div>

        <div className='details'>
          <h5>{job.title}</h5>
          <p>{job.location}</p>
        </div>
      </div>

      <div className='payment'>
        <h4>₹{job.salary}</h4>
        <p>{job.workType}</p>
      </div>

      <Link to={`/jobdetails/${job.id}`}>
        <button className='job_detail'>
          Job Details
        </button>
      </Link>
    </div>
  );
}

export default AcceptedJobCard;
