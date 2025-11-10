import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertyEditPage } from './property-edit-page';

describe('PropertyEditPage', () => {
  let component: PropertyEditPage;
  let fixture: ComponentFixture<PropertyEditPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropertyEditPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PropertyEditPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
