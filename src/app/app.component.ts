import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SharedServicesService } from '../shared/services/shared-services.service';
import { cardItemModel } from '../model/cardModel';
import { CardComponentComponent } from '../shared/components/card-component/card-component.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CardComponentComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'e-commerce-app';
  productsList: cardItemModel[] = [];
  constructor(private cardService: SharedServicesService) {}

  ngOnInit(): void {
    this.cardService.getCardItems().subscribe((res: any) => {
      const data = res.products;
      this.productsList = [...data];
    });
  }
}
