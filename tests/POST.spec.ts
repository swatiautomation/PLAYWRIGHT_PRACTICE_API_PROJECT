import { test, expect } from "./fixture/fixture";
import { validBooking } from "./data/booking-data";

test.describe("POST /booking", () => {
  test("returns 200 with bookingid", async ({ api }) => {
    const response = await api.createBooking(validBooking);
    expect(response.status()).toBe(200);

    const { bookingid } = await response.json();
    expect(bookingid).toBeDefined();
    expect(typeof bookingid).toBe("number");
  });

  test("response body matches sent data", async ({ api }) => {
    const response = await api.createBooking(validBooking);
    const { booking } = await response.json();

    expect(booking.firstname).toBe(validBooking.firstname);
    expect(booking.lastname).toBe(validBooking.lastname);
    expect(booking.totalprice).toBe(validBooking.totalprice);
    expect(booking.depositpaid).toBe(validBooking.depositpaid);
    expect(booking.bookingdates.checkin).toBe(validBooking.bookingdates.checkin);
    expect(booking.bookingdates.checkout).toBe(validBooking.bookingdates.checkout);
    expect(booking.additionalneeds).toBe(validBooking.additionalneeds);
  });
});
