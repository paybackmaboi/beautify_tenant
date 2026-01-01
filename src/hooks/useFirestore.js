// useFirestore hook
import { useState, useEffect } from 'react';

export const useFirestore = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async (collection, id) => {
    setLoading(true);
    try {
      // Simulate Firestore data fetch
      const mockData = { id, name: 'Sample Data' };
      setData(mockData);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchData };
};
