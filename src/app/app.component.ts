import { Component, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardComponent } from "./dashboard/dashboard.component";
import { ApiService } from './service/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DashboardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angtask';
  constructor(private apser: ApiService) {

    effect(() => {
      
      console.log("call signal",this.apser.trigger());
    })
  }

  ngOnInit() {
    this.apser.getuser().subscribe((res) => {
      console.log(res)
    })


  }
}
