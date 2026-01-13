import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImagetopdfComponent } from './imagetopdf.component';

describe('ImagetopdfComponent', () => {
  let component: ImagetopdfComponent;
  let fixture: ComponentFixture<ImagetopdfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ImagetopdfComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImagetopdfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
