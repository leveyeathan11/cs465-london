import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card'
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';

@Component({
  imports: [CommonModule, TripCard],
  selector: 'app-trip-listing',
  standalone: true,
  styleUrl: './trip-listing.css',
  templateUrl: './trip-listing.html',
})

export class TripListing implements OnInit {

  trips!: Trip[];
  message: string = '';

  constructor(private tripDataService: TripData, private router: Router, private cdr: ChangeDetectorRef, private authenticationService: Authentication) { 
    console.log('trip-listing constructor'); 
  } 
  
  public addTrip(): void{
    this.router.navigate(['add-trip']);
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
  
  private getStuff(): void { 
    this.tripDataService.getTrips() 
    .subscribe({ 
        next: (value: any) => { 
          this.trips = value; 
          if(value.length > 0) 
          { 
            this.message = 'There are ' + value.length + ' trips available.'; 
          } 
          else{ 
            this.message = 'There were no trips retireved from the database'; 
          } 
          console.log(this.message);
          this.cdr.detectChanges(); 
        }, 
        error: (error: any) => { 
          console.log('Error: ' + error); 
        } 
      }) 
  } 

  ngOnInit(): void { 
    console.log('ngOnInit'); 
    this.getStuff(); 
  } 
}
