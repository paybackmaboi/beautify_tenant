// UserContext component
import React, { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch user profile data
    const fetchUserProfile = async () => {
      try {
        // Simulate API call
        const mockProfile = {
          name: 'John Doe',
          email: 'john@example.com',
          role: 'tenant',
        };
        setUserProfile(mockProfile);
      } catch (error) {
        console.error('Failed to fetch user profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  const updateProfile = (updatedData) => {
    setUserProfile((prev) => ({ ...prev, ...updatedData }));
  };

  return (
    <UserContext.Provider value={{ userProfile, loading, updateProfile }}>
      {children}
    </UserContext.Provider>
  );
};
