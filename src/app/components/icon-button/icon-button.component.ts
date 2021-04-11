import { Component, Input } from '@angular/core';
import { LayoutSizes } from 'src/app/types/layoutSizes/layout-sizes';

@Component({
  selector: 'app-icon-button',
  templateUrl: './icon-button.component.html',
  styleUrls: ['./icon-button.component.css'],
})
export default class IconButtonComponent {
  @Input() currentLayoutSizes: LayoutSizes = {
    xsmall: false,
    small: false,
    medium: false,
    large: false,
  };

  @Input() buttonText: string = '';

  @Input() buttonIcon: string = '';

  @Input() expression: boolean = false;
}
