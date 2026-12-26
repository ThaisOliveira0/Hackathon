export const statuses = [
  { label: 'Total', count: 4, icon: 'file', tone: 'total' },
  { label: 'Em análise', count: 2, icon: 'clock', tone: 'analysis' },
  { label: 'Aguardando documentos', count: 1, icon: 'activity', tone: 'waiting' },
  { label: 'Aprovada', count: 1, icon: 'check', tone: 'approved' },
]

export const requestSummary = [
  {
    id: 'SOL-2026-0148',
    title: 'Financiamento de Veículos',
    description: 'Solicitação #00124 • 16/12/2026',
    amount: 'R$ 45.000,00',
    status: 'Em análise',
    progress: 58,
    progressLabel: 'Aguardando conclusão da análise',
    icon: 'car',
    tone: 'blue',
  },
  {
    id: 'SOL-2026-0129',
    title: 'Crédito pessoal',
    description: 'Solicitação #00109 • 10/12/2026',
    amount: 'R$ 12.500,00',
    status: 'Documento pendente',
    progress: 35,
    progressLabel: 'Envie os documentos solicitados',
    icon: 'file',
    tone: 'violet',
  },
]

export const activities = [
  {
    title: 'Documentos recebidos',
    description: 'Sua documentação foi recebida com sucesso.',
    time: 'Hoje, às 09:30',
    icon: 'check',
    tone: 'success',
  },
  {
    title: 'Análise iniciada',
    description: 'Sua solicitação está sendo analisada.',
    time: 'Ontem, às 14:20',
    icon: 'clock',
    tone: 'blue',
  },
]
