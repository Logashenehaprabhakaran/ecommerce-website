import { Component, Input, OnInit, Output } from '@angular/core';
import { addToCart } from '../../../store/actions/cardActions';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-card-component',
  standalone: true,
  imports: [],
  templateUrl: './card-component.component.html',
  styleUrl: './card-component.component.css',
})
export class CardComponentComponent implements OnInit {
  @Input() cardItem: any;
  selectedItems: any;
  constructor(private store: Store) {}

  addItemsToCart(cardItem: any) {
    this.store.dispatch({ addToCart: cardItem });
  }

  ngOnInit(): void {
    this.store.select(addToCart).subscribe((res: any) => console.log(res));
  }
}
