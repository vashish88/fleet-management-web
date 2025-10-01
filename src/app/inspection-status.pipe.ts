import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'inspectionStatus',
})
export class InspectionStatusPipe implements PipeTransform {
  transform(value: string): string {
    switch (value) {
      case 'I.C':
        return 'Good';
      case 'I.R':
        return 'Not Good';
      case 'I.R.W':
        return 'Attention Needed';
      default:
        return value;
    }
  }
}
