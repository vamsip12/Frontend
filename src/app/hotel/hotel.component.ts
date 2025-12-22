import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HotelService } from '../services/hotel.service';

@Component({
  selector: 'app-hotel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hotel.component.html'
})
export class HotelComponent {

  amenities = ['Wifi', 'Pool', 'Parking'];
  selectedAmenities: string[] = [];

  hotels: any[] = [];
  mapViewResult = '';
  taxResult = '';

  bookingId!: number;
  reason = '';

  constructor(private hotelService: HotelService) {}

  loadMapView() {
    this.hotelService.getMapView().subscribe({
      next: res => this.mapViewResult = res,
      error: () => alert('Failed to load map view')
    });
  }

  toggleAmenity(a: string) {
    this.selectedAmenities.includes(a)
      ? this.selectedAmenities = this.selectedAmenities.filter(x => x !== a)
      : this.selectedAmenities.push(a);
  }

  filterHotels() {
    this.hotelService.filterHotels(this.selectedAmenities).subscribe({
      next: res => this.hotels = res,
      error: () => alert('Filter failed')
    });
  }

  calculateTax(amount: string) {
    const numAmount = Number(amount);

    if (isNaN(numAmount)) {
      alert('Please enter a valid number');
      return;
    }

    this.hotelService.getTaxBreakdown(numAmount).subscribe({
      next: res => this.taxResult = res,
      error: () => alert('Tax calculation failed')
    });
  }

  requestLateCheckout() {
    this.hotelService
      .requestLateCheckout(this.bookingId, this.reason)
      .subscribe({
        next: res => alert(res),
        error: () => alert('Late checkout failed')
      });
  }
}
