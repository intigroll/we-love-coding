import { Component, Input } from '@angular/core';
import { Tag } from 'src/app/types/Tag/tag';

@Component({
  selector: 'app-tag',
  templateUrl: './tag.component.html',
  styleUrls: ['./tag.component.css'],
})
export default class TagComponent {
  @Input() tag: Tag = {
    name: '',
    url: '',
  };

  constructor() {
    // nothing to do.
  }
}
