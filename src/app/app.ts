import { Component } from '@angular/core';
import { Listcomponent } from './listcomponent/listcomponent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Listcomponent],
  templateUrl: './app.html',
})
export class App {
  numberOfTimes = 0;
  hidden = false;

  count() {
    this.numberOfTimes++;
  }

  show() {
    this.hidden = !this.hidden;
  }
}