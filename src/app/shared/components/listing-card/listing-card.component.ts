import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-listing-card',
  imports: [MatCardModule, RouterLink, MatButtonModule],
  templateUrl: './listing-card.component.html',
  styleUrl: './listing-card.component.scss'
})
export class ListingCardComponent {

  @Input() listing: any;

}
