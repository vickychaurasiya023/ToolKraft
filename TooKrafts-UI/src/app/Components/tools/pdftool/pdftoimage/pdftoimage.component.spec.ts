import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PdftoimageComponent } from './pdftoimage.component';

describe('PdftoimageComponent', () => {
  let component: PdftoimageComponent;
  let fixture: ComponentFixture<PdftoimageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PdftoimageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PdftoimageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
