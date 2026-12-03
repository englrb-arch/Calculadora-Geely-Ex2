export const ptBR = {
  common: {
    loading: 'Carregando',
    errorTitle: 'Algo deu errado',
    errorMessage: 'Não foi possível carregar as informações.',
    retry: 'Tentar novamente',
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
  settings: {
    emptyTitle: 'Ajustes',
    emptyMessage: 'Aqui você vai cadastrar seu veículo e preferências.',
  },
};

export type Translation = typeof ptBR;
