import { Component } from '@angular/core';
import { BankManage } from '../models/bank.modal';
import { BANK_DATA } from '../utils/bank.data';

@Component({
  selector: 'app-bank-manage',
  standalone: true,
  imports: [],
  templateUrl: './bank-manage.component.html',
  styleUrl: './bank-manage.component.scss'
})
export class BankManageComponent {
  bankData: BankManage[] = BANK_DATA;
  constructor() {
    console.log(this.bankData);
  }
}
