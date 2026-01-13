import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwiftcodeComponent } from './swiftcode.component';

describe('SwiftcodeComponent', () => {
  let component: SwiftcodeComponent;
  let fixture: ComponentFixture<SwiftcodeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SwiftcodeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwiftcodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
