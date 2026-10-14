import React, { useState, useEffect } from 'react';
import './workers.css';
import Sidebar from '../../component/sidebar/Sidebar';
import Dashboardheader from '../../component/dashboardheader/Dashboardheader';
import Welcomebanner from '../../component/welcomebanner/Welcomebanner';
import Profilecard from '../../component/profilecard/Profilecard';
import AcceptedJobCard from '../../component/AcceptedJobCard/AcceptedJobCard';
import Acceptedstatcard from '../../component/Acceptedstatcard/Acceptedstatcard';
import { useAuth } from '../../context/AuthContext';
import { MdWorkOutline } from 'react-icons/md';

const DEFAULT_SAMPLE_JOBS = [
  {
    id: 101,
    title: "Residential Electrical Wiring",
    location: "Koramangala, Bangalore",
    salary: "1,200/day",
    workType: "Full Day",
    experience: "3+ Years",
    description: "Complete house rewiring and switchboard installation for a 2BHK apartment.",
    jobDate: "2026-10-10",
    entryTime: "09:00 AM",
    exitTime: "06:00 PM",
    applications: 2
  },
  {
    id: 102,
    title: "Plumbing Pipe Repairs",
    location: "HSR Layout, Bangalore",
    salary: "900/day",
    workType: "Half Day",
    experience: "1+ Years",
    description: "Fixing bathroom sink leakage and installing new taps.",
    jobDate: "2026-10-12",
    entryTime: "10:00 AM",
    exitTime: "02:00 PM",
    applications: 1
  }
];

function Workerdashboards() {
  const { currentUser } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [nextJobs, setNextJobs] = useState([]);
  const [rejectedJobIds, setRejectedJobIds] = useState([]);

  useEffect(() => {
    let storedJobs = [];
    try {
      storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    } catch (e) {
      storedJobs = [];
    }

    if (storedJobs.length === 0) {
      storedJobs = DEFAULT_SAMPLE_JOBS;
      localStorage.setItem("jobs", JSON.stringify(DEFAULT_SAMPLE_JOBS));
    }
    setJobs(storedJobs);

    try {
      const storedNext = JSON.parse(localStorage.getItem("nextJobs")) || [];
      setNextJobs(storedNext);
    } catch (e) {
      setNextJobs([]);
    }

    try {
      const storedRejected = JSON.parse(localStorage.getItem("rejectedJobIds")) || [];
      setRejectedJobIds(storedRejected);
    } catch (e) {
      setRejectedJobIds([]);
    }
  }, []);

  const handleAccept = (job) => {
    const updatedNextJobs = [...nextJobs, job];
    setNextJobs(updatedNextJobs);
    localStorage.setItem("nextJobs", JSON.stringify(updatedNextJobs));

    let acceptedWorkers = [];
    try {
      acceptedWorkers = JSON.parse(localStorage.getItem("acceptedWorkers")) || [];
    } catch (e) {
      acceptedWorkers = [];
    }

    acceptedWorkers.push({
      id: Date.now(),
      workerId: currentUser?.id || "worker_1",
      workerName: currentUser?.name || "Ramesh B",
      skill: currentUser?.skill || "Electrician",
      rating: currentUser?.rating || "4.8",
      jobId: job.id,
      jobTitle: job.title
    });

    localStorage.setItem("acceptedWorkers", JSON.stringify(acceptedWorkers));

    // Increment application count for the job
    const updatedJobs = jobs.map((j) =>
      j.id === job.id
        ? { ...j, applications: (j.applications || 0) + 1 }
        : j
    );
    setJobs(updatedJobs);
    localStorage.setItem("jobs", JSON.stringify(updatedJobs));
  };

  const handleReject = (jobId) => {
    // Hide job ONLY for this worker, DO NOT delete from employer's global list!
    const updatedRejected = [...rejectedJobIds, jobId];
    setRejectedJobIds(updatedRejected);
    localStorage.setItem("rejectedJobIds", JSON.stringify(updatedRejected));
  };

  // Available jobs are jobs not yet accepted by this worker and not hidden/rejected by this worker
  const availableJobs = jobs.filter(
    (j) => !rejectedJobIds.includes(j.id) && !nextJobs.some((nj) => nj.id === j.id)
  );

  return (
    <div className='main_container'>
      <Sidebar />

      <div className='main_container3'>
        <Dashboardheader />
        <Welcomebanner />

        <div className='container3'>
          <Profilecard />
          <Acceptedstatcard count={nextJobs.length} />
        </div>

        <div className='container4'>
          <h4>Next Job</h4>
          <div className='job_details'>
            {nextJobs.length === 0 ? (
              <div className='empty_state'>
                <p>No jobs accepted yet. Explore available jobs below!</p>
              </div>
            ) : (
              nextJobs.map((job) => (
                <AcceptedJobCard key={job.id} job={job} />
              ))
            )}
          </div>
        </div>

        <div className='container5'>
          <h4>Available Job Opportunities</h4>
          {availableJobs.length === 0 ? (
            <div className='empty_state'>
              <p>No new job openings at the moment. Check back soon!</p>
            </div>
          ) : (
            availableJobs.map((job) => (
              <div className='job_notify' key={job.id}>
                <div className='work_details'>
                  <div className='icon_symbol'>
                    <MdWorkOutline size={24} style={{ color: 'var(--primary-color, #0071BC)' }} />
                  </div>
                  <div className='details'>
                    <h5>{job.title}</h5>
                    <p>{job.location}</p>
                    <span className='job_tag'>New Job Available</span>
                  </div>
                </div>

                <div className='payment'>
                  <h4>₹{job.salary}</h4>
                  <p>{job.workType}</p>
                </div>

                <div className='btn'>
                  <button className='accept_btn' onClick={() => handleAccept(job)}>
                    Accept
                  </button>
                  <button className='reject_btn' onClick={() => handleReject(job.id)}>
                    Dismiss
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Workerdashboards;
