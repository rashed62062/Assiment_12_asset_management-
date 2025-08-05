import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import useAxiosSecure from "./useAxiosSecure";

const usePaymentStatus = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useAuth();

  const {
    data: isPaid,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: [user?.email, 'isPaid'],
    enabled: !!user?.email && !loading,
    queryFn: async () => {
      const res = await axiosSecure.get(`/payment/${user?.email}`);
      return res.data?.paymentStatus;
    },
  });

  return [isPaid, isLoading, isError, error];
};

export default usePaymentStatus;
