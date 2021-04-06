import { Component, Input } from '@angular/core';
import { LayoutSizes } from 'src/app/types/layoutSizes/layout-sizes';

@Component({
  selector: 'app-searchbar',
  templateUrl: './searchbar.component.html',
  styleUrls: ['./searchbar.component.css'],
})
export default class SearchbarComponent {
  @Input() currentLayoutSizes: LayoutSizes = {
    xsmall: false,
    small: false,
    medium: false,
    large: false,
  };

  @Input() expression: boolean = false;
}
