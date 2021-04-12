import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export default class OpenSidenavService {
  open: boolean = true;

  sidenavStatusChanged: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(this.open);

  changeSidenavStatus(status: boolean): void {
    this.open = status;
    this.sidenavStatusChanged.next(this.open);
  }
}
