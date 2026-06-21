import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Route, Router, RouterModule, Routes } from '@angular/router';
import { PaymentTabComponent } from './payment-tab/payment-tab.component';

const route: Routes = [
  {path:'',component:PaymentTabComponent}
]



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(route)
  ]
})
export class CopositeModule { }
