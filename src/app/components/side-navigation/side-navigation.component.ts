import {
  Component,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { Subscription } from 'rxjs';
import OpenSidenavService from 'src/app/services/open-sidenav.service';
import { LayoutSizes } from 'src/app/types/layoutSizes/layout-sizes';

@Component({
  selector: 'app-side-navigation',
  templateUrl: './side-navigation.component.html',
  styleUrls: ['./side-navigation.component.css'],
  providers: [],
})
export default class SideNavigationComponent implements OnInit, OnDestroy {
  @Input() currentLayoutSizes: LayoutSizes = {
    xsmall: false,
    small: false,
    medium: false,
    large: false,
  }

  @Input() opened: boolean = false;

  @ViewChild('sidenav') sidenav!: MatSidenav;

  ossSubscription: Subscription = new Subscription();

  @Input() status: boolean = false;

  constructor(private oss: OpenSidenavService) {
    // nothing to do.
  }

  ngOnInit(): void {
    this.ossSubscription = this.oss.sidenavStatusChanged
      .subscribe((status: boolean) => {
        this.status = status;
      });
  }

  ngAfterViewInit(): void {
  }

  ngOnDestroy(): void {
    this.ossSubscription.unsubscribe();
  }

  toggle(): void {
    this.sidenav.toggle();
  }
}
