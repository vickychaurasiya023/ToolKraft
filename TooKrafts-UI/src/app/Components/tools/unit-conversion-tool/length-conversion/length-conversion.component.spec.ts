import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LengthConversionComponent } from './length-conversion.component';

describe('LengthConversionComponent', () => {
  let component: LengthConversionComponent;
  let fixture: ComponentFixture<LengthConversionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LengthConversionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LengthConversionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
