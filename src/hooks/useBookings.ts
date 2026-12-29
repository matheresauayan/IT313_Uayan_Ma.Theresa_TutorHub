import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { bookSession, cancelBooking, checkIn, getBookings } from '@/services/bookingsApi';

export function useBookings() {
  return useQuery({ queryKey: ['bookings'], queryFn: getBookings, staleTime: 30_000 });
}

function useBookingMutation<T>(mutationFn: (input: T) => Promise<void>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bookings'] }),
  });
}

export const useBookSession = () => useBookingMutation(bookSession);
export const useCancelBooking = () => useBookingMutation(cancelBooking);
export const useCheckIn = () => useBookingMutation(checkIn);