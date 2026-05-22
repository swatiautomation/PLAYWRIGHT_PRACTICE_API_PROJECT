import { test, expect } from "./fixture/fixture";

test.describe("GET /booking", () => {
  test("returns 200", async ({ api }) => {
    const response = await api.getBookings();
    expect(response.status()).toBe(200);
  });

  test("returns a list of booking ids", async ({ api }) => {
    const response = await api.getBookings();
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty("bookingid");
  });

  test("includes newly created booking", async ({ api, bookingid }) => {
    const response = await api.getBookings();
    const body = await response.json();
    expect(body).toContainEqual({ bookingid });
  });
});
