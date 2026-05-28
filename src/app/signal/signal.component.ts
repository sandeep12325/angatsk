import { Component, effect, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-signal',
  standalone: true,
  imports: [],
  templateUrl: './signal.component.html',
  styleUrl: './signal.component.scss'
})
export class SignalComponent {
  count:WritableSignal<number | string> = signal(0)
  constructor() {
    effect(()=>{
      // console.log(this.count());
      
    })
  }

  updatec(val: string) {
    
    if (val == 'inc') {
      console.log(typeof this.count());
      
      if (typeof this.count() === 'number') {
        console.log(val);
      this.count.update(v => Number(v) + 1);
      }
    } else {
      this.count.set("cc")
    }
  }

}
