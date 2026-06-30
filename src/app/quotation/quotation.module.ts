import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { QuotationRoutingModule } from './quotation-routing.module';
import { DecimalLimitPipe } from './hotelbooking/decimal-limit.pipe';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    QuotationRoutingModule,
    DecimalLimitPipe
  ]
})
export class QuotationModule { }
