import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-childcomponent',
  templateUrl: './childcomponent.component.html',
  styleUrls: ['./childcomponent.component.css']
})
export class ChildcomponentComponent {

@Input('catchInput') userName:string;
@Output('releaseLocation') Location=new EventEmitter<string>;
// @Input ('catchFunction') childfunction:any;
eventclick(){
  this.userName="Vidhya";
}

sendData(){
  this.Location.emit("Banglore");
}
}
