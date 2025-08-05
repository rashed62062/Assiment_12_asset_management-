import { useContext } from 'react';
import { AuthContext } from '../providers/AuthProvider';
import useAxiosSecure from './useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const useHrId = () => {
  const { user } = useContext(AuthContext);
  const axiosPublic = useAxiosSecure();

  const {
    data: hrData,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['hrData', user?.email], // Unique cache key
    queryFn: async () => {
      if (!user?.email) return null;
      const res = await axiosPublic.get(`/hr/email/${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  return {
    hrId: hrData?._id,
    MyEmployee: hrData?.employees,
    isLoading,
    isError,
    error,
    refetch, 
  };
};

export default useHrId;