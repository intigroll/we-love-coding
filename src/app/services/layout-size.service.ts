import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { LayoutSizes } from '../types/layoutSizes/layout-sizes';

@Injectable()
export default class LayoutSizeService {
  currentLayoutSize: LayoutSizes = {
    xsmall: false,
    small: false,
    medium: false,
    large: false,
  }

  currentLayoutSizeChanged = new BehaviorSubject<LayoutSizes>(this.currentLayoutSize);

  constructor(private breakpointObserver: BreakpointObserver) {
    breakpointObserver.observe([
      Breakpoints.XSmall,
    ]).subscribe((result) => {
      if (result.matches) {
        this.setLayout('xsmall');
      }
    });
    breakpointObserver.observe([
      Breakpoints.Small,
    ]).subscribe((result) => {
      if (result.matches) {
        this.setLayout('small');
      }
    });
    breakpointObserver.observe([
      Breakpoints.Medium,
    ]).subscribe((result) => {
      if (result.matches) {
        this.setLayout('medium');
      }
    });
    breakpointObserver.observe([
      Breakpoints.Large,
    ]).subscribe((result) => {
      if (result.matches) {
        this.setLayout('large');
      }
    });
  }

  setLayout(layoutStyle: string): void {
    switch (layoutStyle) {
      case 'xsmall': {
        this.currentLayoutSize = {
          xsmall: true,
          small: false,
          medium: false,
          large: false,
        };
        break;
      }
      case 'small': {
        this.currentLayoutSize = {
          xsmall: false,
          small: true,
          medium: false,
          large: false,
        };
        break;
      }
      case 'medium': {
        this.currentLayoutSize = {
          xsmall: false,
          small: false,
          medium: true,
          large: false,
        };
        break;
      }
      case 'large': {
        this.currentLayoutSize = {
          xsmall: false,
          small: false,
          medium: false,
          large: true,
        };
        break;
      }
      default: break;
    }
    this.currentLayoutSizeChanged.next(this.currentLayoutSize);
  }

  getCurrentLayoutSize(): LayoutSizes { return this.currentLayoutSize; }
}
