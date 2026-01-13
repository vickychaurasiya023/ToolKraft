import { Component } from '@angular/core';

@Component({
  selector: 'app-length-conversion',
  templateUrl: './length-conversion.component.html',
  styleUrls: ['./length-conversion.component.css']
})
export class LengthConversionComponent {
  fromUnit: string = 'source';
  toUnit: string = 'target';
  inputLength!: number;
  resultFlag:boolean=false;
  result: number = 0;
  inputPlaceholder: string = 'Enter Length';
  SelectionChange(){
     this.inputPlaceholder="Enter Unit in "+this.fromUnit.toString(); 
     this.resultFlag=false;   
  }
  convert() {
    if (this.fromUnit === 'meter' && this.toUnit === 'foot') {
      this.result = this.inputLength * 3.28084;
      this.resultFlag=true;
    } else if (this.fromUnit === 'foot' && this.toUnit === 'meter') {
      this.result = this.inputLength / 3.28084;
      this.resultFlag=true;
    }
  }
}
