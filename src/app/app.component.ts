import { Component } from '@angular/core';
import { MatSidenavContainer } from '@angular/material/sidenav';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  providers: [MatSidenavContainer],
})
export default class AppComponent {
  title = 'we-love-coding';
}
