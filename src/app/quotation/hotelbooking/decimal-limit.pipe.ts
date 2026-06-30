import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'decimalLimit',
  standalone: true
})
export class DecimalLimitPipe implements PipeTransform {
  transform(value: any, digits: number = 2): string {
    if (value === null || value === undefined || value === '') {
      return '';
    }
    const num = parseFloat(value);
    return isNaN(num) ? value : num.toFixed(digits);
  }
}
