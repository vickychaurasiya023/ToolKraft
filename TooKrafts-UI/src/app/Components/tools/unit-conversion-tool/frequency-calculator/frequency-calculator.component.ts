import { Component } from '@angular/core';

@Component({
  selector: 'app-frequency-calculator',
  templateUrl: './frequency-calculator.component.html',
  styleUrls: ['./frequency-calculator.component.css']
})
export class FrequencyCalculatorComponent {
  selectedShape: string = 'rectangle';
  length!:number;
  width!: number;
  radius!: number;
  side!:number;
  triangle_base!:number;
  triangle_height!:number;
  parallelogram_base!:number;
  parallelogram_height!:number;
  area: number | null = null;
  resultFlag:boolean=false;
  trapizoid_base_a!:number;
  trapizoid_base_b!:number;
  trapizoid_height!:number;
    TypeChange()
    {
        this.resultFlag=false;
    }
    calculateArea() 
    {
      if (this.selectedShape === 'rectangle') {
        this.area = this.length * this.width;
        this.resultFlag=true;
      } else if (this.selectedShape === 'circle') {
        this.area = Math.PI * this.radius * this.radius;
        this.resultFlag=true;
      }else if(this.selectedShape==='square'){
        this.area=this.side*this.side;
        this.resultFlag=true;
    }else if(this.selectedShape==='triangle'){
      this.area=0.5*this.triangle_base*this.triangle_height;
      this.resultFlag=true;
  }else if(this.selectedShape==='parallelogram'){
    this.area=((this.trapizoid_base_a*this.trapizoid_base_b)/2)*this.trapizoid_height;
    this.resultFlag=true;
}
      else {
        this.area = -1; 
        this.resultFlag=true;// Reset the area if no shape is selected
      }
    }
}
