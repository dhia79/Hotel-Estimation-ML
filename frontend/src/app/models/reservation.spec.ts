import { Reservation } from './reservation';

describe('Reservation', () => {
  it('should create an instance', () => {
    expect(
      new Reservation(1, '2025-01-01', '2025-01-02', 100, 'PENDING', 1, 'Room 1', 'SINGLE', 1, '2025-01-01')
    ).toBeTruthy();
  });
});
