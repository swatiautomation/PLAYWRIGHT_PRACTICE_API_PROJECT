import type { Booking, PatchBooking } from "../types/booking";

export const validBooking: Booking = {
  firstname: "Jim",
  lastname: "Brown",
  totalprice: 111,
  depositpaid: true,
  bookingdates: { checkin: "2018-01-01", checkout: "2019-01-01" },
  additionalneeds: "Breakfast",
};

export const updateBookingPayload: Booking = {
  firstname: "Jane",
  lastname: "Brown",
  totalprice: 200,
  depositpaid: true,
  bookingdates: { checkin: "2018-01-01", checkout: "2019-01-01" },
  additionalneeds: "Lunch",
};

export const patchBookingPayload: PatchBooking = {
  firstname: "Swati",
  lastname: "Sharma",
};
