import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import LayoutSizeService from 'src/app/services/layout-size.service';
import { LayoutSizes } from 'src/app/types/layoutSizes/layout-sizes';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  providers: [LayoutSizeService],
})
export default class HeaderComponent implements OnInit {
  subscription: Subscription = new Subscription();

  currentLayoutSizes: LayoutSizes = {
    xsmall: false,
    small: false,
    medium: false,
    large: false,
  };

  constructor(private lss: LayoutSizeService) {
    // nothing to do.
  }

  ngOnInit():void {
    this.subscription = this.lss.currentLayoutSizeChanged
      .subscribe((currentLayoutSizes: LayoutSizes) => {
        this.currentLayoutSizes = currentLayoutSizes;
      });
  }
}
