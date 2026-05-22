import { test as base, expect } from "@playwright/test";
import { BookingApi } from "../lib/booking-api";
import { validBooking } from "../data/booking-data";

type Fixtures = {
  api: BookingApi;
  token: string;
  bookingid: number;
};

export const test = base.extend<Fixtures>({
  api: async ({ request }, use) => {
    await use(new BookingApi(request));
  },

  token: async ({ api }, use) => {
    const response = await api.createToken(
      process.env.API_USERNAME ?? "admin",
      process.env.API_PASSWORD ?? "password123",
    );
    const { token } = await response.json();
    await use(token);
  },

  bookingid: async ({ api, token }, use) => {
    const response = await api.createBooking(validBooking);
    const { bookingid } = await response.json();
    await use(bookingid);
    await api.deleteBooking(bookingid, token);
  },
});

export { expect };
