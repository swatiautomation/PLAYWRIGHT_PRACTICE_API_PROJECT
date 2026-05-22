import { test, expect } from "./fixture/fixture";
import { updateBookingPayload } from "./data/booking-data";

test.describe("PUT /booking/:id", () => {
  test("returns 200", async ({ api, token, bookingid }) => {
    const response = await api.updateBooking(bookingid, updateBookingPayload, token);
    expect(response.status()).toBe(200);
  });

  test("response body reflects updated data", async ({ api, token, bookingid }) => {
    const response = await api.updateBooking(bookingid, updateBookingPayload, token);
    const booking = await response.json();

    expect(booking.firstname).toBe(updateBookingPayload.firstname);
    expect(booking.lastname).toBe(updateBookingPayload.lastname);
    expect(booking.totalprice).toBe(updateBookingPayload.totalprice);
    expect(booking.depositpaid).toBe(updateBookingPayload.depositpaid);
    expect(booking.additionalneeds).toBe(updateBookingPayload.additionalneeds);
  });

  test("returns 403 with invalid token", async ({ api, bookingid }) => {
    const response = await api.updateBooking(bookingid, updateBookingPayload, "invalid-token");
    expect(response.status()).toBe(403);
  });
});
