import { Component } from '@angular/core';

@Component({
  selector: 'app-musician-list-item',
  templateUrl: './musician-list-item.component.html',
  styleUrls: ['./musician-list-item.component.css'],
})
export default class MusicianListItemComponent {
  bandlogo = {
    text: 'Image',
    cols: 1,
    rows: 2,
    color: 'lightblue',
  };

  bandname = {
    text: 'Bandname',
    cols: 2,
    rows: 1,
    color: 'lightgreen',
  }

  info = {
    text: 'Info',
    cols: 2,
    rows: 1,
    color: 'lightpink',
  }
}
