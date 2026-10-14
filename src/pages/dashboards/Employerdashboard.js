import React, { useState, useEffect } from 'react';
import './workers.css';
import { Link } from 'react-router-dom';
import Sidebar from '../../component/sidebar/Sidebar';
import Dashboardheader from '../../component/dashboardheader/Dashboardheader';
import Welcomebanner from '../../component/welcomebanner/Welcomebanner';
import { MdWork, MdPeople, MdCheckCircle, MdDeleteOutline, MdPerson } from 'react-icons/md';

function Employerdashboard() {
  const [jobs, setJobs] = useState([]);
  const [acceptedWorkers, setAcceptedWorkers] = useState([]);
  const [hiredWorkers, setHiredWorkers] = useState([]);

  useEffect(() => {
    try {
      const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
      setJobs(storedJobs);
    } catch (e) {
      setJobs([]);
    }

    try {
      const workers = JSON.parse(localStorage.getItem("acceptedWorkers")) || [];
      setAcceptedWorkers(workers);
    } catch (e) {
      setAcceptedWorkers([]);
    }

    try {
      const hired = JSON.parse(localStorage.getItem("hiredWorkers")) || [];
      setHiredWorkers(hired);
    } catch (e) {
      setHiredWorkers([]);
    }
  }, []);

  const deleteJob = (id) => {
    const updatedJobs = jobs.filter((job) => job.id !== id);
    setJobs(updatedJobs);
    localStorage.setItem("jobs", JSON.stringify(updatedJobs));
  };

  const handleAcceptApplicant = (workerToHire) => {
    const updatedHired = [...hiredWorkers, workerToHire];
    setHiredWorkers(updatedHired);
    localStorage.setItem("hiredWorkers", JSON.stringify(updatedHired));

    const updatedApplicants = acceptedWorkers.filter(
      (w) => (w.id ? w.id !== workerToHire.id : w.workerName !== workerToHire.workerName)
    );
    setAcceptedWorkers(updatedApplicants);
    localStorage.setItem("acceptedWorkers", JSON.stringify(updatedApplicants));
  };

  const handleRejectApplicant = (workerToReject) => {
    const updatedApplicants = acceptedWorkers.filter(
      (w) => (w.id ? w.id !== workerToReject.id : w.workerName !== workerToReject.workerName)
    );
    setAcceptedWorkers(updatedApplicants);
    localStorage.setItem("acceptedWorkers", JSON.stringify(updatedApplicants));
  };

  const totalApplications = jobs.reduce((acc, job) => acc + (job.applications || 0), 0) + acceptedWorkers.length;

  return (
    <div className='main_container'>
      <Sidebar />

      <div className='main_container3'>
        <Dashboardheader />
        <Welcomebanner />

        {/* Stats Row */}
        <div className='container8'>
          <div className='card3'>
            <div className='icon_picture'>
              <MdWork size={28} style={{ color: 'var(--primary-color, #0071BC)' }} />
            </div>
            <div className='details'>
              <p>Active Jobs</p>
              <h3>{jobs.length}</h3>
            </div>
          </div>

          <div className='card4'>
            <div className='icon_picture'>
              <MdPeople size={28} style={{ color: 'var(--accent-color, #EB6914)' }} />
            </div>
            <div className='details'>
              <p>Applications</p>
              <h3>{totalApplications}</h3>
            </div>
          </div>

          <div className='card5'>
            <div className='icon_picture'>
              <MdCheckCircle size={28} style={{ color: '#10B981' }} />
            </div>
            <div className='details'>
              <p>Hired Workers</p>
              <h3>{hiredWorkers.length}</h3>
              <Link to="/hiredworkers" className="stat_link">
                View All →
              </Link>
            </div>
          </div>
        </div>

        {/* Notifications / Content Row */}
        <div className='container9'>
          {/* Active Job Postings */}
          <div className='work_notification'>
            <h4>Recent Posted Jobs</h4>
            <div className='recent_job'>
              {jobs.length === 0 ? (
                <div className='empty_state'>
                  <p>No jobs posted yet.</p>
                  <Link to="/postjob" style={{ color: 'var(--primary-color, #0071BC)', fontWeight: 600 }}>
                    Post your first job →
                  </Link>
                </div>
              ) : (
                jobs.map((job) => (
                  <div className='work_post' key={job.id}>
                    <div className='working_details'>
                      <Link to={`/editjob/${job.id}`} className="job_title_link">
                        <h4>{job.title}</h4>
                      </Link>
                      <p>{job.location} • ₹{job.salary}</p>
                    </div>

                    <div className='worker_application'>
                      <span className='app_count_badge'>
                        {job.applications || 0} applications
                      </span>
                      <div className='job_actions'>
                        <Link to={`/editjob/${job.id}`}>
                          <button className='edit_job_btn'>Edit</button>
                        </Link>
                        <button
                          className='delete_btn'
                          onClick={() => deleteJob(job.id)}
                          title="Delete Job"
                        >
                          <MdDeleteOutline size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Applicant Queue */}
          <div className='applicants_notification'>
            <h4>Worker Applications</h4>
            <div className='recent_worker'>
              {acceptedWorkers.length === 0 ? (
                <div className='empty_state'>
                  <p>No new applicant requests right now.</p>
                </div>
              ) : (
                acceptedWorkers.map((worker, index) => (
                  <div className='applicant_card' key={worker.id || index}>
                    <div className='applicant_info'>
                      <div className='applicant_avatar'>
                        <MdPerson size={30} style={{ color: 'var(--primary-color, #0071BC)' }} />
                      </div>
                      <div className='applicant_meta'>
                        <h4>{worker.workerName}</h4>
                        <p className='skill_tag'>{worker.skill}</p>
                        <p className='rating_text'>⭐ {worker.rating || "4.8"}</p>
                        {worker.jobTitle && <p className='for_job'>Applied for: {worker.jobTitle}</p>}
                      </div>
                    </div>

                    <div className="applicant_actions">
                      <button
                        className='accept_btn'
                        onClick={() => handleAcceptApplicant(worker)}
                      >
                        Hire
                      </button>
                      <button
                        className='reject_btn'
                        onClick={() => handleRejectApplicant(worker)}
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className='post_job_section'>
          <div className='post_job_text'>
            <h3>Need More Workers?</h3>
            <p>Post your next job and connect with verified local workers within minutes.</p>
          </div>
          <Link to="/postjob">
            <button className='post_job_btn'>
              + Post New Job
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Employerdashboard;
