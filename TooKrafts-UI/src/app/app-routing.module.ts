import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Components/home/home.component';
import { AreaCalculatorComponent } from './Components/tools/unit-conversion-tool/area-calculator/area-calculator.component';
import { LengthConversionComponent } from './Components/tools/unit-conversion-tool/length-conversion/length-conversion.component';
import { NumberToRomanComponent } from './Components/tools/unit-conversion-tool/number-to-roman/number-to-roman.component';
import { VolumeCalculatorComponent } from './Components/tools/unit-conversion-tool/volume-calculator/volume-calculator.component';
import { FrequencyCalculatorComponent } from './Components/tools/unit-conversion-tool/frequency-calculator/frequency-calculator.component';
import { IfscToolComponent } from './Components/tools/bank-tool/ifsc-tool/ifsc-tool.component';
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'Home', component: HomeComponent },
  { path: 'area-calculator', component: AreaCalculatorComponent },
  { path: 'length-calculator', component: LengthConversionComponent },
  { path: 'number-to-roman-converter', component: NumberToRomanComponent },
  { path: 'volume-calculator', component: VolumeCalculatorComponent },
  { path: 'frequency-calculator', component: FrequencyCalculatorComponent },
  { path: 'search-ifsc-code', component: IfscToolComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
