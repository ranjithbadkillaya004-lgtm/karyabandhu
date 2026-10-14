import React from 'react';
import './welcomebanner.css';
import { useAuth } from '../../context/AuthContext';

function Welcomebanner({ title, subtitle }) {
  const { currentUser, userRole } = useAuth();

  const isEmployer = userRole === 'employer';
  const userName = currentUser?.name?.split(' ')[0] || (isEmployer ? 'Employer' : 'Worker');

  const defaultTitle = isEmployer
    ? `Welcome back, ${userName}!`
    : `Namaste, ${userName}!`;

  const defaultSubtitle = isEmployer
    ? "Manage your active jobs, review applicants, and hire trusted workers."
    : "Find verified jobs nearby, earn fair wages, and support your family.";

  return (
    <section className='welcomebanner'>
      <h1>{title || defaultTitle}</h1>
      <p>{subtitle || defaultSubtitle}</p>
    </section>
  );
}

export default Welcomebanner;
