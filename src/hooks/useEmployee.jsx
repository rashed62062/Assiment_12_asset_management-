import useAuth from "./useAuth";
import useAxiosSecure from "./useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const useEmployee = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useAuth();

  const { data: isEmployee, isLoading, isError, error } = useQuery({
    queryKey: [user?.email, 'isEmployee'],
    enabled: !!user?.email && !loading,
    queryFn: async () => {
      const res = await axiosSecure.get(`/user/employee/${user.email}`);
      
      return res.data?.employee;
    },
  });

  return [isEmployee, isLoading, isError, error];
};

export default useEmployee;
