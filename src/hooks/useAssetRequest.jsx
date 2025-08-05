import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
import useAuth from "./useAuth";

const useAssetRequest = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useAuth();

  const {
    data = [], 
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: [user?.email, "asset"],
    enabled: !!user?.email && !loading,
    queryFn: async () => {

      const res = await axiosSecure.get(`/requests-employee/${user?.email}`);
   
      
      return res.data;
    },
  });

  return [data, isLoading, isError, error, refetch];
};

export default useAssetRequest;
