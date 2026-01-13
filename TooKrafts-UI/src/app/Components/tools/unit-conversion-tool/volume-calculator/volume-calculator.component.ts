import { Component } from '@angular/core';

@Component({
  selector: 'app-volume-calculator',
  templateUrl: './volume-calculator.component.html',
  styleUrls: ['./volume-calculator.component.css']
})
export class VolumeCalculatorComponent {
  selectedShape: string = 'rectangle_prism';
  length!:number;
  width!: number;
  radius!: number;
  side!:number;
  cone_radius!:number;
  cone_height!:number;
  cylinder_radius!:number;
  cylinder_height!:number;
  area: number | null = null;
  resultFlag:boolean=false;
  trapizoid_base_a!:number;
  trapizoid_base_b!:number;
  trapizoid_height!:number;
  rectangle_prism_length!:number;
  rectangle_prism_breadth!:number;
  rectangle_prism_height!:number;
    TypeChange()
    {
        this.resultFlag=false;
    }
    calculateVolume() 
    {
      if (this.selectedShape === 'cone') {
        this.area = (1/3)*Math.PI*this.cone_radius*this.cone_radius* this.cone_height;
        this.resultFlag=true;
      } else if(this.selectedShape==="rectangle_prism")
      {
          this.area=this.rectangle_prism_length*this.rectangle_prism_breadth*this.rectangle_prism_height;
          this.resultFlag=true;
      }
      else if (this.selectedShape === 'sphere') {
        this.area = (4/3)*Math.PI * this.radius * this.radius* this.radius;
        this.resultFlag=true;
      }else if(this.selectedShape==='cube'){
        this.area=this.side*this.side*this.side;
        this.resultFlag=true;
    }else if(this.selectedShape==='cylinder'){
    this.area=(Math.PI*this.cylinder_radius*this.cylinder_radius*this.cylinder_height);
    this.resultFlag=true;
  }else{
        this.area = -1; 
        this.resultFlag=true;// Reset the area if no shape is selected
    }
 }
}
