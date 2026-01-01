// useUserRole hook
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useUserRole = () => {
  const { role } = useContext(AuthContext);
  return role;
};
