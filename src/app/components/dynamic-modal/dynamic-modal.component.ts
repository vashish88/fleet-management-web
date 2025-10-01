import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dynamic-modal',
  imports: [CommonModule],
  templateUrl: './dynamic-modal.component.html',
  styleUrl: './dynamic-modal.component.css',
})
export class DynamicModalComponent {
  @Input() title: string = '';
  @Input() content: any;
}
