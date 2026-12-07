import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationsManagementComponent } from './reservations-management.component';

describe('ReservationsManagementComponent', () => {
  let component: ReservationsManagementComponent;
  let fixture: ComponentFixture<ReservationsManagementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReservationsManagementComponent]
    });
    fixture = TestBed.createComponent(ReservationsManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
