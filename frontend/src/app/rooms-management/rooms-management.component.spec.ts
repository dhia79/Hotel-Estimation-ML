import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomsManagementComponent } from './rooms-management.component';

describe('RoomsManagementComponent', () => {
  let component: RoomsManagementComponent;
  let fixture: ComponentFixture<RoomsManagementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RoomsManagementComponent]
    });
    fixture = TestBed.createComponent(RoomsManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
