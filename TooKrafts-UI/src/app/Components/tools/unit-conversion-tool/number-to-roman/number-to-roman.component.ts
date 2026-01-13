import { Component } from '@angular/core';

@Component({
  selector: 'app-number-to-roman',
  templateUrl: './number-to-roman.component.html',
  styleUrls: ['./number-to-roman.component.css']
})
export class NumberToRomanComponent {
    num!:number;
    resultFlag:boolean=false;
    result:string="";
    NumberToRoman() 
    { 
      const romanNumerals: [number, string][] = [
        [1000, 'M'],
        [900, 'CM'],
        [500, 'D'],
        [400, 'CD'],
        [100, 'C'],
        [90, 'XC'],
        [50, 'L'],
        [40, 'XL'],
        [10, 'X'],
        [9, 'IX'],
        [5, 'V'],
        [4, 'IV'],
        [1, 'I'],
      ];
      let numb=this.num;
      for (const [value, symbol] of romanNumerals) {
        while (numb >= value) {
          this.result += symbol;
          numb -= value;
        }        
        this.resultFlag=true;  
    }
  
  }
  onInputFocus() {
    this.resultFlag=false;
  }
}
