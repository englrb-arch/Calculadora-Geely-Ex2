import {
  combustionReferenceFormSchema,
  toCombustionReferenceFormInput,
} from './combustionReferenceForm';

describe('combustionReferenceFormSchema', () => {
  it('parses the fuel price into cents per liter and the efficiency into km/L', () => {
    expect(
      combustionReferenceFormSchema.parse({ fuelPricePerLiter: '6,29', kmPerLiter: '10,5' }),
    ).toEqual({ fuelPriceCentsPerLiter: 629, kmPerLiter: 10.5 });
  });

  it('requires both values', () => {
    const result = combustionReferenceFormSchema.safeParse({
      fuelPricePerLiter: '',
      kmPerLiter: '',
    });
    expect(result.error?.issues.map((issue) => issue.message)).toEqual([
      'validation.required',
      'validation.required',
    ]);
  });
});

describe('toCombustionReferenceFormInput', () => {
  it('starts empty', () => {
    expect(toCombustionReferenceFormInput(null)).toEqual({ fuelPricePerLiter: '', kmPerLiter: '' });
  });

  it('fills the saved reference', () => {
    expect(
      toCombustionReferenceFormInput({ fuelPriceCentsPerLiter: 629, kmPerLiter: 10.5 }),
    ).toEqual({ fuelPricePerLiter: '6,29', kmPerLiter: '10,5' });
  });
});
