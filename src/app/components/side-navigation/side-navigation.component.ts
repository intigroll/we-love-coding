import {
  Component,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
  EventEmitter,
} from '@angular/core';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { Subscription } from 'rxjs';
import OpenSidenavService from 'src/app/services/open-sidenav.service';
import { LayoutSizes } from 'src/app/types/layoutSizes/layout-sizes';

@Component({
  selector: 'app-side-navigation',
  templateUrl: './side-navigation.component.html',
  styleUrls: ['./side-navigation.component.css'],
  providers: [OpenSidenavService],
})
export default class SideNavigationComponent implements OnInit, OnDestroy {
  @Input() currentLayoutSizes: LayoutSizes = {
    xsmall: false,
    small: false,
    medium: false,
    large: false,
  }

  @Input() opened: boolean = false;

  ossSubscription: Subscription = new Subscription();

  status: boolean = false;

  constructor(private oss: OpenSidenavService) {
    // nothing to do.
  }

  ngOnInit(): void {
    this.ossSubscription = this.oss.sidenavStatusChanged
      .subscribe((status: boolean) => {
        this.status = status;
      });
  }

  ngOnDestroy(): void {
    this.ossSubscription.unsubscribe();
  }
}
