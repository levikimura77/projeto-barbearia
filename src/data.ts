export const business = {
  name: 'Corte Nobre',
  email: 'agenda@cortenobre.example',
  whatsapp: '',
  instagram: '',
  city: 'Recife, Pernambuco',
  address: '',
  mapEmbed: '',
  route: 'https://www.google.com/maps/dir/?api=1&destination=Recife%2C+Pernambuco',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Recife%2C+Pernambuco',
  schedule: [
    { label: 'Segunda a sexta', hours: '09h às 20h', days: [1,2,3,4,5], open: 9, close: 20 },
    { label: 'Sábado', hours: '09h às 18h', days: [6], open: 9, close: 18 },
    { label: 'Domingo', hours: 'Fechado', days: [0], open: 0, close: 0 },
  ],
  payments: ['Pix', 'Crédito', 'Débito', 'Dinheiro'],
};

export const navigation = [
  ['inicio', 'Início'], ['servicos', 'Serviços'], ['historia', 'Nossa história'],
  ['equipe', 'Equipe'], ['galeria', 'Galeria'], ['clube', 'Clube de assinatura'], ['contato', 'Contato'],
] as const;

export const metrics = [
  { value: 12500, plus: true, label: 'Cortes realizados' },
  { value: 3800, plus: true, label: 'Clientes atendidos' },
  { value: 6, plus: false, label: 'Barbeiros especialistas' },
  { value: 8, plus: true, label: 'Anos de experiência' },
];

export const categories = ['Todos', 'Cortes e barba', 'Coloração', 'Tratamentos', 'Acabamentos'] as const;
export type Category = typeof categories[number];
export type Service = {
  id: string; name: string; category: Exclude<Category, 'Todos'>; price: number;
  description: string; alt: string; variable?: boolean; featured?: boolean;
};
const haircut: Service = { id:'corte', name:'Corte de cabelo', category:'Cortes e barba', price:25, featured:true, alt:'Perfil masculino com degradê e topo texturizado', description:'Clássico, moderno ou degradê. Um corte pensado para seu rosto, seu cabelo e sua rotina.' };

export const services: Service[] = [
  haircut,
  { id:'combo', name:'Cabelo e barba', category:'Cortes e barba', price:35, featured:true, alt:'Corte finalizado e barba desenhada', description:'Corte personalizado e barba alinhada em um único atendimento.' },
  { id:'sobrancelha', name:'Sobrancelha', category:'Acabamentos', price:10, featured:true, alt:'Detalhe de sobrancelha masculina alinhada', description:'Limpeza e alinhamento para definir o olhar com um acabamento natural.' },
  { id:'barba', name:'Barba', category:'Cortes e barba', price:20, alt:'Barbeiro alinhando a barba de um cliente', description:'Alinhamento, desenho e acabamento profissional, de acordo com o formato do seu rosto.' },
  { id:'pezinho', name:'Pezinho e acabamento', category:'Acabamentos', price:10, alt:'Contorno da nuca durante o acabamento', description:'Manutenção dos contornos e acabamento do corte entre visitas.' },
  { id:'reflexo', name:'Reflexo masculino', category:'Coloração', price:60, variable:true, alt:'Cabelo masculino com mechas claras', description:'Mechas personalizadas para destacar o corte e dar dimensão aos fios.' },
  { id:'platinado', name:'Platinado', category:'Coloração', price:120, variable:true, alt:'Corte masculino curto em tom platinado', description:'Descoloração profissional para um platinado pensado para o seu cabelo.' },
  { id:'coloracao', name:'Coloração capilar', category:'Coloração', price:50, variable:true, alt:'Pincel aplicando coloração nos fios', description:'Mudança de cor, tonalização ou cobertura de fios brancos.' },
  { id:'alisamento', name:'Alisamento masculino', category:'Tratamentos', price:60, variable:true, alt:'Cabelo masculino liso e finalizado', description:'Alinhamento personalizado conforme a textura e as características dos fios.' },
  { id:'hidratacao', name:'Hidratação capilar', category:'Tratamentos', price:30, alt:'Aplicação de máscara hidratante nos cabelos', description:'Cuidado cosmético para melhorar a maciez e a aparência dos cabelos.' },
  { id:'reconstrucao', name:'Reconstrução capilar', category:'Tratamentos', price:45, variable:true, alt:'Produto cosmético distribuído pelos fios', description:'Tratamento cosmético para fios danificados e fragilizados.' },
  { id:'couro', name:'Cuidado do couro cabeludo', category:'Tratamentos', price:40, variable:true, alt:'Higienização de cabelo masculino em lavatório', description:'Higienização e aplicação de produtos cosméticos para o couro cabeludo e os fios.' },
];

export const team = [
  { name:'Rafael Nogueira', specialty:'Cortes clássicos', years:12, bio:'Fundador da casa, trabalha o corte na tesoura com atenção ao caimento natural.' },
  { name:'Caio Santana', specialty:'Degradês e taper', years:7, bio:'Especialista em transições limpas e no desenho de cortes para cabelos crespos e cacheados.' },
  { name:'Bruno Valença', specialty:'Barba e navalha', years:10, bio:'Desenha a barba a partir do formato do rosto e finaliza com técnica de toalha quente.' },
  { name:'Ícaro Duarte', specialty:'Visagismo e textura', years:6, bio:'Cria cortes que acompanham o movimento dos fios e funcionam na rotina de cada cliente.' },
  { name:'Davi Monteiro', specialty:'Coloração e platinado', years:8, bio:'Planeja a cor a partir da condição dos fios e do efeito que o cliente quer alcançar.' },
  { name:'André Marinho', specialty:'Acabamento e tesoura', years:15, bio:'Une a técnica da barbearia clássica aos cortes sociais e aos acabamentos de precisão.' },
];

export const gallery = [
  ['Degradê baixo','Degradês'], ['Degradê médio','Degradês'], ['Degradê alto','Degradês'],
  ['Skin fade','Degradês'], ['Low fade','Degradês'], ['Taper fade','Degradês'],
  ['Corte social','Clássicos'], ['Corte clássico','Clássicos'], ['Corte moderno','Clássicos'],
  ['Platinado','Coloração'], ['Reflexos','Coloração'], ['Barba desenhada','Barba'],
].map(([name, category], index) => ({ name, category, src: 'galeria-' + (index+1) }));

export const space = [
  'Fachada da barbearia ao anoitecer', 'Balcão da recepção em madeira',
  'Cadeiras, bancadas e espelhos da barbearia', 'Ferramentas profissionais sobre a bancada',
  'Área de espera com sofá de couro', 'Espaço de convivência com poltronas',
].map((name,index)=>({ name, src:'ambiente-' + (index+1) }));

export const club = {
  price: 99.90,
  benefits: ['Cortes ilimitados mediante agendamento', 'Prioridade de agendamento', '10% de desconto em serviços adicionais', 'Atendimento personalizado', 'Benefícios exclusivos para membros'],
  conditions: 'A assinatura é mensal e inclui cortes de cabelo agendados. Barba, coloração, platinado e tratamentos são cobrados à parte com o desconto do clube. Nesta demonstração, a confirmação apenas simula o interesse e nenhuma cobrança é feita.',
};

export const reviews = [
  ['Daniel Farias','O barbeiro ouviu o que eu queria e ajustou o corte ao jeito que meu cabelo cresce. Saí conseguindo arrumar em casa sem dificuldade.'],
  ['Miguel Torres','Marquei cabelo e barba antes de um casamento. O acabamento ficou do jeito que pedi e o atendimento respeitou o horário.'],
  ['Henrique Alves','Fui para o primeiro platinado e gostei de entender as etapas antes de começar. O resultado ficou no tom que eu tinha em mente.'],
  ['Luís Medeiros','O ambiente é tranquilo, dá para tomar um café e esperar com calma. Na cadeira, a atenção aos detalhes aparece de verdade.'],
];

export const faq = (formatPrice: (price: number) => string) => [
  ['Preciso agendar antes de ir?', 'Indicamos agendar para escolher seu profissional e o melhor horário. A versão demonstrativa permite simular todo o fluxo.'],
  ['Quais são as formas de pagamento?', 'As opções previstas são Pix, cartão de crédito, débito e dinheiro, no estabelecimento.'],
  ['Quanto custa um corte de cabelo?', 'O corte de cabelo sai por ' + formatPrice(haircut.price) + ' na tabela demonstrativa.'],
  ['Quanto tempo dura um atendimento?', 'Um corte costuma ocupar de 30 a 45 minutos. Combos, colorações e tratamentos podem exigir mais tempo.'],
  ['Posso escolher meu barbeiro?', 'Sim. Você pode selecionar um profissional no agendamento ou na seção Equipe.'],
  ['Como funciona a assinatura mensal?', 'O Clube Premium custa ' + formatPrice(club.price) + ' por mês e inclui cortes ilimitados mediante agendamento, com prioridade e 10% de desconto em serviços adicionais.'],
  ['A assinatura inclui barba?', 'A mensalidade cobre cortes de cabelo. Barba e outros serviços são cobrados separadamente com desconto de 10%.'],
  ['Preciso fazer avaliação antes do platinado?', 'Sim. O profissional avalia o histórico químico e a condição dos fios para definir se pode realizar o serviço.'],
  ['Como posso cancelar meu agendamento?', 'Com a operação ativa, você poderá combinar o cancelamento pelo canal comercial usado no agendamento. Na versão atual, os horários são simulados.'],
];

