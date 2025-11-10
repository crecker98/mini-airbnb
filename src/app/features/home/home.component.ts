import { Component, importProvidersFrom, OnInit } from '@angular/core';
import { ListingCardComponent } from '../../shared/components/listing-card/listing-card.component';
import { ListingsService } from '../../core/services/listings.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [ListingCardComponent, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  listings: any[] = [];

  constructor(private listingsService: ListingsService) {}

  ngOnInit(): void {
    this.listingsService.getListings().subscribe((data) => {
      console.log(data);
      this.listings = data;
    });
  }
}
