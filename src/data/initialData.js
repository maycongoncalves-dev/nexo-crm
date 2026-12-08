// Dados demonstrativos iniciais do NEXO CRM

export const STAGES = [
  { id: 'novo', label: 'Novo contato', color: '#3978E8' },
  { id: 'qualificacao', label: 'Qualificação', color: '#7C5CFC' },
  { id: 'proposta', label: 'Proposta enviada', color: '#F5A524' },
  { id: 'negociacao', label: 'Negociação', color: '#F31260' },
  { id: 'fechado', label: 'Fechado', color: '#24B47E' },
  { id: 'perdido', label: 'Perdido', color: '#889096' },
];

export const PRIORITIES = [
  { id: 'baixa', label: 'Baixa', color: '#889096' },
  { id: 'media', label: 'Média', color: '#F5A524' },
  { id: 'alta', label: 'Alta', color: '#F31260' },
];

export const CLIENT_STATUSES = [
  { id: 'ativo', label: 'Ativo' },
  { id: 'inativo', label: 'Inativo' },
  { id: 'lead', label: 'Lead' },
];

export const CATEGORIES = ['Tecnologia', 'Serviços', 'Comércio', 'Saúde', 'Educação', 'Consultoria', 'Outros'];

const now = new Date();
const days = (n) => {
  const d = new Date(now);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};
const hours = (h, m = 0) => {
  const d = new Date(now);
  d.setHours(h, m, 0, 0);
  return d.toISOString();
};

export const initialClients = [
  { id: 'c1', name: 'Ana Souza', email: 'ana.souza@techflow.com.br', phone: '(11) 98765-4321', company: 'TechFlow Sistemas', category: 'Tecnologia', status: 'ativo', notes: 'Cliente desde 2023. Interessada em expansão do contrato.', createdAt: '2024-03-12' },
  { id: 'c2', name: 'Bruno Mendes', email: 'bruno@mendesconsultoria.com', phone: '(21) 99876-5432', company: 'Mendes Consultoria', category: 'Consultoria', status: 'ativo', notes: 'Prefere contato por WhatsApp.', createdAt: '2024-05-20' },
  { id: 'c3', name: 'Carla Oliveira', email: 'carla.o@saudeplus.com', phone: '(31) 97654-3210', company: 'Saúde Plus', category: 'Saúde', status: 'lead', notes: 'Indicação de Ana Souza.', createdAt: '2025-11-02' },
  { id: 'c4', name: 'Diego Ferreira', email: 'diego@comerciomais.com.br', phone: '(41) 96543-2109', company: 'Comércio Mais', category: 'Comércio', status: 'ativo', notes: '', createdAt: '2024-08-15' },
  { id: 'c5', name: 'Eduarda Lima', email: 'eduarda@edulab.com.br', phone: '(51) 95432-1098', company: 'EduLab', category: 'Educação', status: 'inativo', notes: 'Contrato encerrado em 2025.', createdAt: '2023-11-08' },
  { id: 'c6', name: 'Felipe Rocha', email: 'felipe.rocha@nexservicos.com', phone: '(11) 94321-0987', company: 'Nex Serviços', category: 'Serviços', status: 'ativo', notes: 'Pagamento em dia. Bom relacionamento.', createdAt: '2024-01-22' },
  { id: 'c7', name: 'Gabriela Santos', email: 'gabi@santosdesign.com', phone: '(21) 93210-9876', company: 'Santos Design', category: 'Serviços', status: 'lead', notes: 'Solicitou proposta em novembro.', createdAt: '2025-11-18' },
  { id: 'c8', name: 'Henrique Alves', email: 'henrique@alvestech.io', phone: '(11) 92109-8765', company: 'Alves Tech', category: 'Tecnologia', status: 'ativo', notes: '', createdAt: '2024-09-30' },
];

export const initialDeals = [
  { id: 'd1', title: 'Licença anual TechFlow', clientId: 'c1', value: 48000, stage: 'negociacao', owner: 'Você', expectedClose: days(12), createdAt: '2025-10-05', notes: 'Proposta enviada. Aguardando retorno da diretoria.' },
  { id: 'd2', title: 'Consultoria estratégica Q1', clientId: 'c2', value: 22500, stage: 'proposta', owner: 'Você', expectedClose: days(25), createdAt: '2025-11-10', notes: '' },
  { id: 'd3', title: 'Sistema de gestão clínica', clientId: 'c3', value: 67500, stage: 'qualificacao', owner: 'Você', expectedClose: days(40), createdAt: '2025-11-20', notes: 'Primeira reunião agendada.' },
  { id: 'd4', title: 'ERP varejo — fase 1', clientId: 'c4', value: 89000, stage: 'fechado', owner: 'Você', expectedClose: days(-15), createdAt: '2025-08-01', notes: 'Fechado com sucesso.' },
  { id: 'd5', title: 'Plataforma EAD customizada', clientId: 'c5', value: 35000, stage: 'perdido', owner: 'Você', expectedClose: days(-30), createdAt: '2025-07-12', notes: 'Orçamento acima do disponível.' },
  { id: 'd6', title: 'Pacote manutenção anual', clientId: 'c6', value: 18000, stage: 'fechado', owner: 'Você', expectedClose: days(-5), createdAt: '2025-09-18', notes: '' },
  { id: 'd7', title: 'Identidade visual + site', clientId: 'c7', value: 12500, stage: 'novo', owner: 'Você', expectedClose: days(20), createdAt: '2025-11-25', notes: 'Contato inicial via formulário.' },
  { id: 'd8', title: 'API integração + suporte', clientId: 'c8', value: 32000, stage: 'negociacao', owner: 'Você', expectedClose: days(8), createdAt: '2025-10-28', notes: 'Em discussão de escopo.' },
  { id: 'd9', title: 'Upgrade de módulos', clientId: 'c1', value: 15000, stage: 'proposta', owner: 'Você', expectedClose: days(18), createdAt: '2025-11-05', notes: '' },
];

export const initialTasks = [
  { id: 't1', title: 'Enviar proposta revisada', description: 'Incluir desconto de 8% para fechamento em dezembro.', clientId: 'c1', priority: 'alta', dueDate: days(2), status: 'pendente', createdAt: '2025-12-01' },
  { id: 't2', title: 'Agendar demo do produto', description: 'Preparar ambiente de demonstração para Saúde Plus.', clientId: 'c3', priority: 'media', dueDate: days(5), status: 'pendente', createdAt: '2025-12-02' },
  { id: 't3', title: 'Follow-up pós-reunião', description: 'Confirmar próximos passos com Bruno.', clientId: 'c2', priority: 'alta', dueDate: days(1), status: 'pendente', createdAt: '2025-12-03' },
  { id: 't4', title: 'Atualizar contrato de manutenção', description: 'Renovar termos e enviar para assinatura.', clientId: 'c6', priority: 'media', dueDate: days(7), status: 'concluida', createdAt: '2025-11-20' },
  { id: 't5', title: 'Pesquisar concorrentes', description: 'Mapear preços de soluções similares no mercado.', clientId: 'c8', priority: 'baixa', dueDate: days(10), status: 'pendente', createdAt: '2025-11-28' },
  { id: 't6', title: 'Preparar apresentação comercial', description: 'Slides para reunião com EduLab (caso reative).', clientId: 'c5', priority: 'baixa', dueDate: days(14), status: 'pendente', createdAt: '2025-11-15' },
];

export const initialEvents = [
  { id: 'e1', title: 'Reunião de alinhamento — TechFlow', clientId: 'c1', date: days(1), startTime: '10:00', endTime: '11:00', notes: 'Discussão de proposta e cronograma.' },
  { id: 'e2', title: 'Demo produto — Saúde Plus', clientId: 'c3', date: days(4), startTime: '14:30', endTime: '15:30', notes: 'Preparar ambiente de sandbox.' },
  { id: 'e3', title: 'Call de follow-up — Mendes', clientId: 'c2', date: days(2), startTime: '09:00', endTime: '09:30', notes: '' },
  { id: 'e4', title: 'Revisão de escopo — Alves Tech', clientId: 'c8', date: days(6), startTime: '16:00', endTime: '17:00', notes: 'Definir módulos prioritários.' },
  { id: 'e5', title: 'Kickoff projeto ERP', clientId: 'c4', date: days(-3), startTime: '11:00', endTime: '12:30', notes: 'Projeto já fechado. Reunião de início.' },
];

export const initialUser = {
  name: 'Alex Rivera',
  email: 'alex@krythos.demo',
  role: 'Administrador',
  company: 'KRYTHOS Technologies',
  avatar: null,
};
