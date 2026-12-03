// Public API of the vehicle feature. Other features and the app import only from here.
export { vehicleSchema, type Vehicle } from './domain/vehicle';
export { VehicleRequiredState } from './components/VehicleRequiredState';
export { VehicleSettings } from './components/VehicleSettings';
export { useSaveVehicle, useVehicle, vehicleKeys } from './hooks/useVehicle';
export {
  createVehicleRepository,
  VehicleRepositoryProvider,
  type VehicleRepository,
} from './services/vehicleRepository';
