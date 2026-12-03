export const ptBR = {
  common: {
    loading: 'Carregando',
    errorTitle: 'Algo deu errado',
    errorMessage: 'Não foi possível carregar as informações.',
    retry: 'Tentar novamente',
    save: 'Salvar',
  },
  validation: {
    required: 'Campo obrigatório',
    invalidNumber: 'Digite um número, ex.: 39,4',
    invalidWholeNumber: 'Digite um número inteiro, ex.: 15200',
    mustBePositive: 'Deve ser maior que zero',
    tooLarge: 'Valor alto demais',
    tooLong: 'Texto longo demais',
    generic: 'Valor inválido',
  },
  tabs: {
    dashboard: 'Painel',
    recharges: 'Recargas',
    expenses: 'Gastos',
    settings: 'Ajustes',
  },
  dashboard: {
    emptyTitle: 'Sem dados ainda',
    emptyMessage: 'Registre suas recargas para ver o custo por km e o consumo do seu carro.',
  },
  recharges: {
    emptyTitle: 'Nenhuma recarga',
    emptyMessage: 'Suas recargas aparecerão aqui.',
  },
  expenses: {
    emptyTitle: 'Nenhum gasto',
    emptyMessage: 'Manutenção, seguro, IPVA e outros gastos aparecerão aqui.',
  },
  vehicle: {
    sectionTitle: 'Seu veículo',
    intro: 'Cadastre seu carro para começar a registrar recargas.',
    name: 'Nome',
    namePlaceholder: 'Ex.: Geely EX2',
    batteryCapacity: 'Capacidade da bateria (kWh)',
    batteryCapacityPlaceholder: 'Ex.: 39,4',
    initialOdometer: 'Odômetro inicial (km)',
    initialOdometerPlaceholder: 'Ex.: 15200',
    initialOdometerHint: 'Os km rodados serão contados a partir daqui.',
    saved: 'Veículo salvo.',
    saveFailed: 'Não foi possível salvar. Tente novamente.',
  },
};

export type Translation = typeof ptBR;
