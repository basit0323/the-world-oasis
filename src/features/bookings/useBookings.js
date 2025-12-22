import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";

export function useBookings() {
  const queryClient = useQueryClient();

  const [searchParams] = useSearchParams();

  const statusField = searchParams.get("status");

  const field =
    !statusField || statusField === "all"
      ? null
      : { field: "status", value: statusField };
  // { field: "totalPrice", value: 6000, method: "gte" };

  const sortByField = searchParams.get("sortBy") || "startDate-asc";

  const [value, direction] = sortByField.split("-");

  const sortBy = { value, direction };

  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));

  const { data: { data: bookings, count } = {}, isLoading } = useQuery({
    queryKey: ["bookings", field, sortBy, page],
    queryFn: () => getBookings({ field, sortBy, page }),
  });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["bookings", field, sortBy, page - 1],
      queryFn: () => getBookings({ field, sortBy, page: page - 1 }),
    });

  const totalPages = Math.ceil(count / PAGE_SIZE);

  if (page < totalPages)
    queryClient.prefetchQuery({
      queryKey: ["bookings", field, sortBy, page + 1],
      queryFn: () => getBookings({ field, sortBy, page: page + 1 }),
    });

  return { isLoading, bookings, count };
}
