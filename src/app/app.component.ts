

import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // title = 'AngularDataCommunication';
  name = "Bhavya";
  parentfunction() {
    return "Parent function written in appcomponent.ts"
  }
  BhavyaLocation="";
  recieve(value: any) {
    console.log("Trigger from child")
    console.log(value)
    this.BhavyaLocation=value;
  }
}
