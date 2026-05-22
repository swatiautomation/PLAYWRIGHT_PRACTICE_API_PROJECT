import type { APIRequestContext } from "@playwright/test";
import type { Booking, PatchBooking } from "../types/booking";

export class BookingApi {
  constructor(private request: APIRequestContext) {}

  createToken(username: string, password: string) {
    return this.request.post("/auth", { data: { username, password } });
  }

  getBookings() {
    return this.request.get("/booking");
  }

  getBooking(id: number) {
    return this.request.get(`/booking/${id}`);
  }

  createBooking(data: Booking) {
    return this.request.post("/booking", { data });
  }

  updateBooking(id: number, data: Booking, token: string) {
    return this.request.put(`/booking/${id}`, {
      data,
      headers: { Cookie: `token=${token}` },
    });
  }

  patchBooking(id: number, data: PatchBooking, token: string) {
    return this.request.patch(`/booking/${id}`, {
      data,
      headers: { Cookie: `token=${token}` },
    });
  }
  deleteBooking(id: number, token: string) {
    return this.request.delete(`/booking/${id}`, {
      headers: { Cookie: `token=${token}` },
    });
  }
}
