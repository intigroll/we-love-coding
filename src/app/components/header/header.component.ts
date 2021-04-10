import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

import LayoutSizeService from 'src/app/services/layout-size.service';
import OpenSidenavService from 'src/app/services/open-sidenav.service';
import { LayoutSizes } from 'src/app/types/layoutSizes/layout-sizes';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  providers: [LayoutSizeService, OpenSidenavService],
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

  opened: boolean = false;

  constructor(
    private lss: LayoutSizeService,
    private oss: OpenSidenavService,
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
    this.ossSubscription = this.oss.sidenavStatusChanged
      .subscribe((currentStatus: boolean) => {
        this.opened = currentStatus;
      });
  }

  ngOnDestroy(): void {
    this.lssSubscription.unsubscribe();
  }

  onClick(): void {
    this.oss.changeSidenavStatus();
  }

  navigate(): void {
    this.router.navigate(['/']);
  }
}
