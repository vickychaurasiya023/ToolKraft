import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrequencyCalculatorComponent } from './frequency-calculator.component';

describe('FrequencyCalculatorComponent', () => {
  let component: FrequencyCalculatorComponent;
  let fixture: ComponentFixture<FrequencyCalculatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrequencyCalculatorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FrequencyCalculatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
