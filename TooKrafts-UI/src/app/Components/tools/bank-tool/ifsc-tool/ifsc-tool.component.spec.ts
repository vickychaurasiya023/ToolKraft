import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IfscToolComponent } from './ifsc-tool.component';

describe('IfscToolComponent', () => {
  let component: IfscToolComponent;
  let fixture: ComponentFixture<IfscToolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IfscToolComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IfscToolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
