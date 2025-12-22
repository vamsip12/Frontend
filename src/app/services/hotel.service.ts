import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HotelService {

  private baseUrl = 'http://localhost:8081';

  constructor(private http: HttpClient) {}

  // 1. Map View
  getMapView() {
    return this.http.get(
      `${this.baseUrl}/hotels/map-view`,
      { responseType: 'text' }
    );
  }

  // 2. Filter Hotels by Amenities
  filterHotels(amenities: string[]) {
    return this.http.get<any[]>(
      `${this.baseUrl}/hotels/filter`,
      { params: { amenities } }
    );
  }

  // 3. View Tax Breakdown
  getTaxBreakdown(amount: number) {
    return this.http.get(
      `${this.baseUrl}/hotels/tax`,
      { params: { amount }, responseType: 'text' }
    );
  }

  // 4. Request Late Checkout
  requestLateCheckout(bookingId: number, reason: string) {
    return this.http.post(
      `${this.baseUrl}/booking/late-checkout`,
      null,
      {
        params: { bookingId, reason },
        responseType: 'text'
      }
    );
  }
}
