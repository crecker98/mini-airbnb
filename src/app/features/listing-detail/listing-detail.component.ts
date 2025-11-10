import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ListingsService } from '../../core/services/listings.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listing-detail',
  imports: [CommonModule],
  templateUrl: './listing-detail.component.html',
  styleUrl: './listing-detail.component.scss'
})
export class ListingDetailComponent implements OnInit {

  listing: any;

  constructor(
    private route: ActivatedRoute,
    private listingsService: ListingsService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.listingsService.getListingById(id).subscribe(data => {
      this.listing = data;
    });
  }

}
