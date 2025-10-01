import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-zone-list',
  imports: [CommonModule],
  templateUrl: './zone-list.component.html',
  styleUrl: './zone-list.component.css',
})
export class ZoneListComponent implements OnInit {
  @Input() items: any[] = [];
  @Input() type: 'vehicle' | 'asset' | 'inspection' | 'maintenance' | null =
    'vehicle';
  @Input() zone: 'red' | 'yellow' | 'green' | null = 'green';

  constructor() {}

  ngOnInit(): void {}

  ngAfterViewInit() {
    console.log(this.items);
  }
}
