import useAuth from "./useAuth";

import useAxiosSecure from "./useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const useTotalSubscription = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const { refetch, data: payment = [] } = useQuery({
    queryKey: ["payment", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/total-payment/${user?.email}`);
      return res.data;
    },
  });

  return [payment, refetch];
};

export default useTotalSubscription;
