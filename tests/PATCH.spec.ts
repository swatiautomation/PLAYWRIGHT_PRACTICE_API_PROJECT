import { test, expect } from "./fixture/fixture";
import { patchBookingPayload, validBooking } from "./data/booking-data";

test.describe("PATCH /booking/:id", () => {
  test("returns 200", async ({ api, token, bookingid }) => {
    const response = await api.patchBooking(bookingid, patchBookingPayload, token);
    expect(response.status()).toBe(200);
  });

  test("updates only the patched fields", async ({ api, token, bookingid }) => {
    const response = await api.patchBooking(bookingid, patchBookingPayload, token);
    const booking = await response.json();

    expect(booking.firstname).toBe(patchBookingPayload.firstname);
    expect(booking.lastname).toBe(patchBookingPayload.lastname);
    // unpatched fields remain unchanged
    expect(booking.totalprice).toBe(validBooking.totalprice);
    expect(booking.depositpaid).toBe(validBooking.depositpaid);
  });

  test("returns 403 with invalid token", async ({ api, bookingid }) => {
    const response = await api.patchBooking(bookingid, patchBookingPayload, "invalid-token");
    expect(response.status()).toBe(403);
  });
});
