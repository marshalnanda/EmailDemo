import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-side-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './side-nav.html',
  styleUrls: ['./side-nav.scss']
})
export class SideNav {
  activeIndex: number = 0;

  @Output() activeIndexChange = new EventEmitter<number>();

  setActive(index: number) {
    this.activeIndex = index;
    console.log("SideNav: activeIndex =", index);
    this.activeIndexChange.emit(this.activeIndex);
  }
}
