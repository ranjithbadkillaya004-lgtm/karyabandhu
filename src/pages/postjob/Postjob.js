import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./postjob.css";

function PostJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    salary: "",
    workType: "Full Day",
    experience: "",
    description: "",
    jobDate: "",
    entryTime: "09:00",
    exitTime: "18:00"
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    try {
      const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
      const job = jobs.find((j) => String(j.id) === String(id));

      if (job) {
        setFormData({
          title: job.title || "",
          location: job.location || "",
          salary: job.salary || "",
          workType: job.workType || "Full Day",
          experience: job.experience || "",
          description: job.description || "",
          jobDate: job.jobDate || "",
          entryTime: job.entryTime || "09:00",
          exitTime: job.exitTime || "18:00"
        });
      }
    } catch (e) {
      console.error(e);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePostJob = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.title.trim()) {
      setError("Please specify a Job Title");
      return;
    }

    if (!formData.location.trim()) {
      setError("Please specify the job Location / Address");
      return;
    }

    if (!formData.salary.trim()) {
      setError("Please specify the wage or salary");
      return;
    }

    let jobs = [];
    try {
      jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    } catch (err) {
      jobs = [];
    }

    if (id) {
      const updatedJobs = jobs.map((job) =>
        String(job.id) === String(id)
          ? {
              ...job,
              ...formData
            }
          : job
      );

      localStorage.setItem("jobs", JSON.stringify(updatedJobs));
    } else {
      const newJob = {
        id: Date.now(),
        ...formData,
        applications: 0
      };

      const updatedJobs = [newJob, ...jobs];
      localStorage.setItem("jobs", JSON.stringify(updatedJobs));
    }

    navigate("/employerdashboard");
  };

  return (
    <div className="postjob_container">
      <div className="postjob_header">
        <Link to="/employerdashboard" className="back_btn">
          ← Back To Dashboard
        </Link>
        <h1>{id ? "Edit Job Posting" : "Post a New Job"}</h1>
        <p>Find trusted local workers for your construction, maintenance, or repair projects.</p>
      </div>

      <div className="job_form_card">
        {error && <div className="postjob_error">{error}</div>}

        <form className="job_form" onSubmit={handlePostJob}>
          <div className="form_field">
            <label htmlFor="title">Job Title / Required Trade *</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Senior Electrician, Masonry Work, Painter"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="form_row">
            <div className="form_field">
              <label htmlFor="location">Work Location *</label>
              <input
                id="location"
                name="location"
                type="text"
                placeholder="e.g. HSR Layout, Sector 2, Bangalore"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="form_field">
              <label htmlFor="salary">Daily Wage / Salary (₹) *</label>
              <input
                id="salary"
                name="salary"
                type="text"
                placeholder="e.g. 1,000/day or 5,000 project"
                value={formData.salary}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form_row">
            <div className="form_field">
              <label htmlFor="workType">Work Duration / Shift</label>
              <select
                id="workType"
                name="workType"
                value={formData.workType}
                onChange={handleChange}
              >
                <option value="Full Day">Full Day (8 hrs)</option>
                <option value="Half Day">Half Day (4 hrs)</option>
                <option value="Project Based">Project Based</option>
              </select>
            </div>

            <div className="form_field">
              <label htmlFor="experience">Experience Preferred</label>
              <input
                id="experience"
                name="experience"
                type="text"
                placeholder="e.g. 2+ Years"
                value={formData.experience}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form_row">
            <div className="form_field">
              <label htmlFor="jobDate">Date of Work</label>
              <input
                id="jobDate"
                name="jobDate"
                type="date"
                value={formData.jobDate}
                onChange={handleChange}
              />
            </div>

            <div className="form_field">
              <label htmlFor="entryTime">Start Time</label>
              <input
                id="entryTime"
                name="entryTime"
                type="time"
                value={formData.entryTime}
                onChange={handleChange}
              />
            </div>

            <div className="form_field">
              <label htmlFor="exitTime">End Time</label>
              <input
                id="exitTime"
                name="exitTime"
                type="time"
                value={formData.exitTime}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form_field">
            <label htmlFor="description">Job Description & Scope</label>
            <textarea
              id="description"
              name="description"
              placeholder="Describe tasks, tools needed, and specific site guidelines..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="job_submit_btn">
            {id ? "Save Changes" : "Post Job Opening"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;