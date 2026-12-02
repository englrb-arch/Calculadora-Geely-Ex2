import { vehicleSchema } from './vehicle';

const validVehicle = {
  id: 'v1',
  name: 'Geely EX2',
  batteryCapacityKwh: 39.4,
  initialOdometerKm: 1250,
};

describe('vehicleSchema', () => {
  it('accepts a valid vehicle', () => {
    expect(vehicleSchema.parse(validVehicle)).toEqual(validVehicle);
  });

  it('trims the name and rejects a blank one', () => {
    expect(vehicleSchema.parse({ ...validVehicle, name: '  EX2  ' }).name).toBe('EX2');
    expect(vehicleSchema.safeParse({ ...validVehicle, name: '   ' }).success).toBe(false);
  });

  it.each([0, -10])('rejects a battery capacity of %p kWh', (batteryCapacityKwh) => {
    expect(vehicleSchema.safeParse({ ...validVehicle, batteryCapacityKwh }).success).toBe(false);
  });

  it.each([-1, 10.5])('rejects an initial odometer of %p km', (initialOdometerKm) => {
    expect(vehicleSchema.safeParse({ ...validVehicle, initialOdometerKm }).success).toBe(false);
  });
});
