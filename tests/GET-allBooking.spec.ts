import { test, expect } from "./fixture/fixture";
import { validBooking } from "./data/booking-data";

test.describe("GET /booking/:id", () => {
  test("returns 200 for existing booking", async ({ api, bookingid }) => {
    const response = await api.getBooking(bookingid);
    expect(response.status()).toBe(200);
  });

  test("response body matches created booking data", async ({ api, bookingid }) => {
    const response = await api.getBooking(bookingid);
    const booking = await response.json();
    expect(booking.firstname).toBe(validBooking.firstname);
    expect(booking.lastname).toBe(validBooking.lastname);
    expect(booking.totalprice).toBe(validBooking.totalprice);
    expect(booking.depositpaid).toBe(validBooking.depositpaid);
    expect(booking.bookingdates.checkin).toBe(validBooking.bookingdates.checkin);
    expect(booking.bookingdates.checkout).toBe(validBooking.bookingdates.checkout);
  });

  test("returns 404 for non-existent id", async ({ api }) => {
    const response = await api.getBooking(999999999);
    expect(response.status()).toBe(404);
  });
});
