import { toVehicle, toVehicleFormInput, vehicleFormSchema } from './vehicleForm';

describe('vehicleFormSchema', () => {
  it('parses Brazilian-formatted text into numbers', () => {
    const result = vehicleFormSchema.parse({
      name: ' Geely EX2 ',
      batteryCapacityKwh: '39,4',
      initialOdometerKm: '15.200',
    });

    expect(result).toEqual({
      name: 'Geely EX2',
      batteryCapacityKwh: 39.4,
      initialOdometerKm: 15200,
    });
  });

  it('reports each problem with an i18n key', () => {
    const result = vehicleFormSchema.safeParse({
      name: '',
      batteryCapacityKwh: 'abc',
      initialOdometerKm: '15,5',
    });

    expect(result.success).toBe(false);
    const messages = Object.fromEntries(
      (result.error?.issues ?? []).map((issue) => [issue.path[0], issue.message]),
    );
    expect(messages).toEqual({
      name: 'validation.required',
      batteryCapacityKwh: 'validation.invalidNumber',
      initialOdometerKm: 'validation.invalidWholeNumber',
    });
  });

  it('rejects an implausibly large battery', () => {
    const result = vehicleFormSchema.safeParse({
      name: 'EX2',
      batteryCapacityKwh: '3940',
      initialOdometerKm: '0',
    });

    expect(result.error?.issues[0]?.message).toBe('validation.tooLarge');
  });
});

describe('toVehicleFormInput', () => {
  it('starts empty when there is no vehicle', () => {
    expect(toVehicleFormInput(null)).toEqual({
      name: '',
      batteryCapacityKwh: '',
      initialOdometerKm: '',
    });
  });

  it('fills the form with an existing vehicle, using a decimal comma', () => {
    const input = toVehicleFormInput({
      id: 'v1',
      name: 'EX2',
      batteryCapacityKwh: 39.4,
      initialOdometerKm: 15200,
    });

    expect(input).toEqual({ name: 'EX2', batteryCapacityKwh: '39,4', initialOdometerKm: '15200' });
  });
});

describe('toVehicle', () => {
  it('combines the form values with the id', () => {
    expect(
      toVehicle({ name: 'EX2', batteryCapacityKwh: 39.4, initialOdometerKm: 15200 }, 'v1'),
    ).toEqual({ id: 'v1', name: 'EX2', batteryCapacityKwh: 39.4, initialOdometerKm: 15200 });
  });
});
