import { Injectable } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable()
export default class OpenSidenavService {
  open: boolean = false;

  sidenavStatusChanged: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(this.open);

  changeSidenavStatus(): void {
    this.open = !this.open;
    this.sidenavStatusChanged.next(this.open);
  }
}
