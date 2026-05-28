import { Component } from '@angular/core';
import { ApiService } from '../service/api.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sub-unsub',
  standalone: true,
  imports: [],
  templateUrl: './sub-unsub.component.html',
  styleUrl: './sub-unsub.component.scss'
})
export class SubUnsubComponent {
  sub!: Subscription;
  constructor(private apiservice: ApiService) {

  }
  ngOnInit() {
    this.sub = this.apiservice.getFakeData().subscribe((res) => {
      console.log(res);
    })
  }

  ngOnDestroy() {
    console.log("ggg");
    this.sub.unsubscribe()
  }

}
