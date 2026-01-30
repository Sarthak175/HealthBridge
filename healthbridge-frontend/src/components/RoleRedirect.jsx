import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RoleRedirect = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (token && role) {
      if (role === 'ROLE_DOCTOR' || role === 'doctor') {
        navigate('/doctor/dashboard');
      } else if (role === 'ROLE_USER' || role === 'user' || role === 'patient') {
        navigate('/user/dashboard');
      }
    } else {
      navigate('/landing');
    }
  }, [navigate]);

  return <div>Redirecting...</div>;
};

export default RoleRedirect;