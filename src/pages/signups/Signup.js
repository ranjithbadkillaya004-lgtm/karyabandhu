import React, { useState } from 'react';
import './signup.css';
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebook } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'worker',
    agreeTerms: false
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError('Please enter your full name');
      return;
    }

    const cleanPhone = formData.phone.trim();
    if (!cleanPhone || cleanPhone.length !== 10 || !/^\d+$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!formData.agreeTerms) {
      setError('You must agree to the Terms & Conditions');
      return;
    }

    signup({
      name: formData.name.trim(),
      phone: cleanPhone,
      email: formData.email.trim(),
      role: formData.role
    });

    // Navigate to Home page after successful registration
    navigate("/");
  };

  return (
    <div className='signup_container'>
      <div className='signup_image_col'>
        <img src='/login_signup_images/signupimage.png' alt='Karyabandhu Signup' />
      </div>

      <div className='signup_form_col'>
        <div className='signuppage'>
          <div className='signupdetails'>
            <h2>Sign Up</h2>
            <h1>Create your Account</h1>
            <p>
              Join <span className='appname'>Karyabandhu</span> and simplify your workflow to get more done every day.
            </p>
          </div>

          {error && <div className='error_banner'>{error}</div>}

          <form className='signup_form' onSubmit={handleSignup}>
            <div className='signup_form_group'>
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                className='signup_input'
                value={formData.name}
                onChange={handleChange}
                type='text'
                placeholder='e.g. Ramesh Kumar'
              />
            </div>

            <div className='signup_form_group'>
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                className='signup_input'
                value={formData.phone}
                onChange={handleChange}
                type='tel'
                placeholder='10-digit mobile number'
                maxLength={10}
              />
            </div>

            <div className='signup_form_group'>
              <label htmlFor="email">Email (Optional)</label>
              <input
                id="email"
                name="email"
                className='signup_input'
                value={formData.email}
                onChange={handleChange}
                type='email'
                placeholder='you@example.com'
              />
            </div>

            <div className='signup_form_group'>
              <label htmlFor="role">Choose your Role</label>
              <select
                id="role"
                name="role"
                className='roleselection'
                value={formData.role}
                onChange={handleChange}
              >
                <option value="worker">Worker / Labour</option>
                <option value="employer">Employer / Contractor</option>
              </select>
            </div>

            <div className='signup_form_group'>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                className='signup_input'
                value={formData.password}
                onChange={handleChange}
                type='password'
                placeholder='Minimum 6 characters'
              />
            </div>

            <div className='signup_form_group'>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                className='signup_input'
                value={formData.confirmPassword}
                onChange={handleChange}
                type='password'
                placeholder='Re-type password'
              />
            </div>

            <div className='terms'>
              <input
                id="terms"
                name="agreeTerms"
                type='checkbox'
                checked={formData.agreeTerms}
                onChange={handleChange}
              />
              <label htmlFor="terms">I agree to the Terms & Conditions</label>
            </div>

            <button type="submit" className='signup_submit_btn'>
              Create Account
            </button>
          </form>

          <div className='otheroptions'>
            <div className='signup_divider'>
              <span>Or sign up with</span>
            </div>

            <div className='signup_icon'>
              <FcGoogle title="Sign up with Google" />
              <FaApple className="apple" title="Sign up with Apple" />
              <FaFacebook className="facebook" title="Sign up with Facebook" />
            </div>

            <p className='signup_register_link'>
              Already have an account?{' '}
              <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
