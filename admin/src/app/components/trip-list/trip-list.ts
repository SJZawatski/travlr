import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripDataService } from '../../services/trip-data.service';
import { Trip } from '../../models/trip';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule],   // 👈 THIS MUST BE HERE
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.css'
})
export class TripListComponent implements OnInit {

  trips: Trip[] = [];

  constructor(private tripService: TripDataService) {}

  ngOnInit(): void {
    this.tripService.getTrips().subscribe({
      next: (data) => {
        console.log("Trips loaded:", data);
        this.trips = data;
      },
      error: (err) => console.error("GET trips failed:", err)
    });
  }
}
