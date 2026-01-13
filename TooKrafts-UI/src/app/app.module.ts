import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './Components/home/home.component';
import { NavbarComponent } from './Components/layouts/navbar/navbar.component';
import { FooterComponent } from './Components/layouts/footer/footer.component';
import { AboutComponent } from './Components/about/about.component';
import { ContactComponent } from './Components/about/contact/contact.component';
import { TermAndConditionComponent } from './Components/about/term-and-condition/term-and-condition.component';
import { DisclaimerComponent } from './Components/about/disclaimer/disclaimer.component';
import { PrivacyAndPolicyComponent } from './Components/about/privacy-and-policy/privacy-and-policy.component';
import { AreaCalculatorComponent } from './Components/tools/unit-conversion-tool/area-calculator/area-calculator.component';
import { IfscToolComponent } from './Components/tools/bank-tool/ifsc-tool/ifsc-tool.component';
import { SwiftcodeComponent } from './Components/tools/bank-tool/swiftcode/swiftcode.component';
import { LoanCalculatorComponent } from './Components/tools/bank-tool/loan-calculator/loan-calculator.component';
import { EmicalculatorComponent } from './Components/tools/bank-tool/emicalculator/emicalculator.component';
import { InterestcalculatorComponent } from './Components/tools/bank-tool/interestcalculator/interestcalculator.component';
import { MergepdfComponent } from './Components/tools/pdftool/mergepdf/mergepdf.component';
import { PdftowordComponent } from './Components/tools/pdftool/pdftoword/pdftoword.component';
import { WordtopdfComponent } from './Components/tools/pdftool/wordtopdf/wordtopdf.component';
import { PdftoimageComponent } from './Components/tools/pdftool/pdftoimage/pdftoimage.component';
import { ImagetopdfComponent } from './Components/tools/pdftool/imagetopdf/imagetopdf.component';
import { LengthConversionComponent } from './Components/tools/unit-conversion-tool/length-conversion/length-conversion.component';
import { NumberToRomanComponent } from './Components/tools/unit-conversion-tool/number-to-roman/number-to-roman.component';
import { VolumeCalculatorComponent } from './Components/tools/unit-conversion-tool/volume-calculator/volume-calculator.component';
import { FrequencyCalculatorComponent } from './Components/tools/unit-conversion-tool/frequency-calculator/frequency-calculator.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NavbarComponent,
    FooterComponent,
    AboutComponent,
    ContactComponent,
    TermAndConditionComponent,
    DisclaimerComponent,
    PrivacyAndPolicyComponent,
    AreaCalculatorComponent,
    IfscToolComponent,
    SwiftcodeComponent,
    LoanCalculatorComponent,
    EmicalculatorComponent,
    InterestcalculatorComponent,
    MergepdfComponent,
    PdftowordComponent,
    WordtopdfComponent,
    PdftoimageComponent,
    ImagetopdfComponent,
    LengthConversionComponent,
    NumberToRomanComponent,
    VolumeCalculatorComponent,
    FrequencyCalculatorComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
