import React, { useState } from 'react';
import './login.css';
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebook } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from '../../context/AuthContext';

function Login({ onLogin }) {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [role, setRole] = useState("worker");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const cleanPhone = phoneNumber.trim();

    if (!cleanPhone) {
      setError("Please enter your phone number");
      return;
    }

    if (cleanPhone.length !== 10 || !/^\d+$/.test(cleanPhone)) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }

    const assignedRole = login(cleanPhone, role);

    if (onLogin) {
      onLogin(assignedRole);
    }

    // Navigate back to the home page after login as requested
    navigate("/");
  };

  return (
    <div className='main'>
      <div className='main2'>
        <div className='loginpage'>
          <div className='welcomemsg'>
            <h2>Login</h2>
            <div className='welcome-msg-content'>
              <h1>Welcome Back!</h1>
              <p>
                Simplify your workflow and boost your productivity with{" "}
                <span className='appname'>Karyabandhu</span>
              </p>
            </div>
          </div>

          <form className='details' onSubmit={handleSubmit}>
            <div className='form_group'>
              <label>Select Role</label>
              <div className='role_selector'>
                <button
                  type="button"
                  className={`role_tab ${role === 'worker' ? 'active' : ''}`}
                  onClick={() => setRole('worker')}
                >
                  Worker / Labour
                </button>
                <button
                  type="button"
                  className={`role_tab ${role === 'employer' ? 'active' : ''}`}
                  onClick={() => setRole('employer')}
                >
                  Employer
                </button>
              </div>
            </div>

            <div className='form_group'>
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                id="phoneNumber"
                className='phoneNumber'
                type='tel'
                placeholder='Enter 10-digit mobile number'
                maxLength={10}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>

            {error && <p className='error_message'>{error}</p>}

            <button type="submit" className='login_submit_btn'>
              Continue
            </button>
          </form>

          <div className='otheroption'>
            <div className='divider'>
              <span>Or continue with</span>
            </div>

            <div className='login_icons'>
              <FcGoogle title="Google login" />
              <FaApple className="apple" title="Apple login" />
              <FaFacebook className="facebook" title="Facebook login" />
            </div>

            <p className='register'>
              Not a Member?{" "}
              <span className='registeration'>
                <Link to="/signup">Register Now</Link>
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className='login_image'>
        <img src="/login_signup_images/loginimage.png" alt="Karyabandhu Login" />
      </div>
    </div>
  );
}

export default Login;
