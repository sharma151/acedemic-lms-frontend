import { useQuery } from "@tanstack/react-query";
import { getAuthMe } from "@/features/auth/api/auth";
import { QUERY_KEYS } from "@/configs/querykey";
import { useSession } from "@/lib/session";

export const useGetProfile = () => {
  const token = useSession((state) => state.token);

  return useQuery({
    queryKey: [QUERY_KEYS.AUTH_PROFILE],
    queryFn: getAuthMe,
    enabled: !!token,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
