import {
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

import LayoutSizeService from 'src/app/services/layout-size.service';
import { LayoutSizes } from 'src/app/types/layoutSizes/layout-sizes';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  providers: [LayoutSizeService],
})
export default class HeaderComponent implements OnInit, OnDestroy {
  lssSubscription: Subscription = new Subscription();

  ossSubscription: Subscription = new Subscription();

  currentLayoutSizes: LayoutSizes = {
    xsmall: false,
    small: false,
    medium: false,
    large: false,
  };

  opened: boolean = true;

  @ViewChild(MatSidenav) sidenav!: MatSidenav;

  constructor(
    private lss: LayoutSizeService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {
    // nothing to do.
  }

  ngOnInit(): void {
    this.lssSubscription = this.lss.currentLayoutSizeChanged
      .subscribe((currentLayoutSizes: LayoutSizes) => {
        this.currentLayoutSizes = currentLayoutSizes;
      });
    // this.ossSubscription = this.oss.sidenavStatusChanged
    //   .subscribe(() => {
    //     this.opened = !this.opened;
    //   });
  }

  ngOnDestroy(): void {
    this.lssSubscription.unsubscribe();
    // this.ossSubscription.unsubscribe();
  }

  onClick(): void {
    // this.oss.changeSidenavStatus(this.opened);
  }

  navigate(): void {
    this.router.navigate(['/']);
  }

  toggle(sidenav: any) {
    sidenav.toggle();
  }
}
