import { test, expect } from "./fixture/fixture";
import { validBooking } from "./data/booking-data";

test.describe("DELETE /booking/:id", () => {
  test("returns 201 on successful delete", async ({ api, token }) => {
    const { bookingid } = await (await api.createBooking(validBooking)).json();
    const response = await api.deleteBooking(bookingid, token);
    expect(response.status()).toBe(201);
  });

  test("deleted booking returns 404 on subsequent GET", async ({ api, token }) => {
    const { bookingid } = await (await api.createBooking(validBooking)).json();
    await api.deleteBooking(bookingid, token);
    const getResponse = await api.getBooking(bookingid);
    expect(getResponse.status()).toBe(404);
  });

  test("returns 403 with invalid token", async ({ api, bookingid }) => {
    const response = await api.deleteBooking(bookingid, "invalid-token");
    expect(response.status()).toBe(403);
  });
});
