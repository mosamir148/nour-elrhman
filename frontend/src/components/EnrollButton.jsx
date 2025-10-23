import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const EnrollButton = ({ children, className = '', planId = null }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleEnroll = () => {
    if (user) {
      // User is logged in, go directly to enrollment
      navigate('/enrollment', { state: { selectedPlan: planId } });
    } else {
      // User not logged in, redirect to login with return URL
      navigate('/login', { state: { from: '/enrollment', selectedPlan: planId } });
    }
  };

  return (
    <button
      onClick={handleEnroll}
      className={className || "px-8 py-4 bg-white text-primary rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"}
    >
      {children || 'Enroll Now'}
    </button>
  );
};

export default EnrollButton;
