import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  if (!token) {
    return <Navigate to="/landing" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0) {
    const normalizedRole = userRole?.replace('ROLE_', '').toLowerCase();
    const normalizedAllowedRoles = allowedRoles.map(role => role.toLowerCase().replace('role_', ''));
    
    if (!normalizedAllowedRoles.includes(normalizedRole)) {
      const redirectPath = (normalizedRole === 'doctor') ? '/doctor/dashboard' : '/user/dashboard';
      return <Navigate to={redirectPath} replace />;
    }
  }

  return children;
};

export default ProtectedRoute;