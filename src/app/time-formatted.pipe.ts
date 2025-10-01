import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeFormatted',
})
export class TimeFormattedPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    const [hours, minutes, seconds] = value.split(':');
    const [sec, ms] = seconds.split('.');
    return `${hours}:${minutes}:${sec}`;
  }
}
