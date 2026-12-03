// =====================================================================
// EcoPlay — conteúdo voltado para o público adulto
// Fontes dos dados citados: ONU/OMM (clima 2024), ONU/UNITAR (Global E-waste
// Monitor 2024), ONU/PNUMA (Food Waste Index 2024), Sabesp (consumo de água).
// =====================================================================

// ---------------------------------------------------------------------
// Fase 1 — Separação de resíduos (itens do dia a dia de uma casa)
// A cada partida são sorteados RECYCLING_ITEMS_PER_GAME itens.
// ---------------------------------------------------------------------
export const recyclingItems = [
    // Papel
    { id: 'r1', icon: '📦', type: 'papel', name: 'Caixa de papelão de entrega', tip: 'Desmonte as caixas antes de descartar: ocupam menos espaço no caminhão de coleta.' },
    { id: 'r2', icon: '📰', type: 'papel', name: 'Jornal e revistas', tip: 'Papel limpo e seco vale mais na reciclagem. Papel engordurado ou molhado não recicla.' },
    { id: 'r3', icon: '📄', type: 'papel', name: 'Folhas de escritório', tip: 'Imprimir só o necessário, em frente e verso, corta pela metade o consumo de papel.' },
    // Plástico
    { id: 'r4', icon: '🧴', type: 'plastico', name: 'Frasco de detergente', tip: 'Uma enxaguada rápida basta: embalagem limpa não contamina o restante da reciclagem.' },
    { id: 'r5', icon: '🥤', type: 'plastico', name: 'Copo descartável', tip: 'Melhor que reciclar é evitar: uma garrafa ou caneca reutilizável substitui centenas de descartáveis.' },
    { id: 'r6', icon: '🛍️', type: 'plastico', name: 'Sacola plástica', tip: 'Reaproveite como saco de lixo ou troque por sacolas retornáveis nas compras.' },
    // Vidro
    { id: 'r7', icon: '🍾', type: 'vidro', name: 'Garrafa de vidro', tip: 'O vidro pode ser reciclado infinitas vezes sem perder qualidade.' },
    { id: 'r8', icon: '🫙', type: 'vidro', name: 'Pote de conserva', tip: 'Retire a tampa antes: ela é de metal e vai em outro coletor.' },
    { id: 'r9', icon: '🥛', type: 'vidro', name: 'Copo de requeijão', tip: 'Reutilizar vem antes de reciclar: o copo de requeijão pode virar copo do dia a dia.' },
    // Metal
    { id: 'r10', icon: '🥫', type: 'metal', name: 'Lata de alumínio', tip: 'O Brasil recicla quase 100% das latinhas, graças ao trabalho de catadores e cooperativas.' },
    { id: 'r11', icon: '🔩', type: 'metal', name: 'Parafusos e pregos', tip: 'Junte pequenos metais dentro de uma lata ou garrafa antes de descartar para não se perderem.' },
    { id: 'r12', icon: '🍳', type: 'metal', name: 'Frigideira velha', tip: 'Panelas velhas são sucata metálica valiosa: ferros-velhos e cooperativas aceitam.' },
    // Orgânico
    { id: 'r13', icon: '🍌', type: 'organico', name: 'Casca de banana', tip: 'Cerca de metade do lixo de uma casa é orgânico, e ele pode virar adubo na compostagem.' },
    { id: 'r14', icon: '☕', type: 'organico', name: 'Borra de café', tip: 'Borra de café vai muito bem na composteira ou direto como adubo nas plantas.' },
    { id: 'r15', icon: '🥕', type: 'organico', name: 'Restos de legumes', tip: 'Planejar as compras e congelar sobras é a forma mais barata de reduzir o desperdício.' },
    // Eletrônicos e pilhas
    { id: 'r16', icon: '📱', type: 'eletronico', name: 'Celular antigo', tip: 'Celulares têm ouro, prata e cobre. Leve a um ponto de coleta de eletrônicos ou doe se ainda funcionar.' },
    { id: 'r17', icon: '🔋', type: 'eletronico', name: 'Pilhas e baterias', tip: 'Pilhas têm metais pesados e nunca vão no lixo comum. Supermercados e lojas costumam ter coletores.' },
    { id: 'r18', icon: '🔌', type: 'eletronico', name: 'Carregador e cabos', tip: 'Aquele cabo esquecido na gaveta tem cobre reaproveitável. Descarte em pontos de coleta de eletrônicos.' },
    { id: 'r19', icon: '📡', type: 'eletronico', name: 'Roteador antigo', tip: 'Equipamento cedido em comodato volta para o provedor. Os seus, leve a um ponto de coleta de eletrônicos.' },
];

// Coletores (cores do padrão CONAMA 275; laranja = resíduos perigosos)
export const binData = [
    { type: 'papel', color: '#0056b3', icon: 'description', label: 'Papel' },
    { type: 'plastico', color: '#d93025', icon: 'water_bottle', label: 'Plástico' },
    { type: 'vidro', color: '#2d7d32', icon: 'liquor', label: 'Vidro' },
    { type: 'metal', color: '#e0a000', icon: 'hardware', label: 'Metal' },
    { type: 'organico', color: '#7c4a1e', icon: 'compost', label: 'Orgânico' },
    { type: 'eletronico', color: '#ea580c', icon: 'devices', label: 'Eletrônicos' },
];

// ---------------------------------------------------------------------
// Fase 2 — Labirinto de energia (os maiores vilões da conta de luz)
// ---------------------------------------------------------------------
export const devices = [
    {
        id: 'shower',
        icon: 'shower',
        name: 'Chuveiro elétrico',
        category: 'Banheiro',
        tip: 'O chuveiro elétrico é um dos maiores consumidores da casa. Banhos de 5 minutos e a chave na posição "verão" em dias quentes pesam bem menos na conta.',
    },
    {
        id: 'ac',
        icon: 'ac_unit',
        name: 'Ar-condicionado',
        category: 'Quarto',
        tip: 'Cada grau a menos no termostato aumenta o consumo. Use por volta de 23 °C, com portas e janelas fechadas e filtros limpos.',
    },
    {
        id: 'tv',
        icon: 'tv',
        name: 'TV em stand-by',
        category: 'Sala',
        tip: 'Em stand-by, TV, videogame e micro-ondas consomem 24 horas por dia. Um filtro de linha com botão desliga tudo de uma vez.',
    },
    {
        id: 'light',
        icon: 'lightbulb',
        name: 'Luzes acesas',
        category: 'Cozinha',
        tip: 'Lâmpadas LED gastam até 80% menos que as incandescentes e duram muito mais. Aproveite a luz natural durante o dia.',
    },
];

// ---------------------------------------------------------------------
// Fase 3 — Quiz do dia a dia
// Perguntas simples, sobre hábitos de casa que qualquer pessoa pode aplicar.
// A cada partida são sorteadas QUIZ_QUESTIONS_PER_GAME perguntas e as
// alternativas são embaralhadas (vizinhos não recebem a mesma ordem).
// `correct` é o índice da alternativa certa em `options`.
// ---------------------------------------------------------------------
export const quizQuestions = [
    // --- Água ---
    {
        topic: 'Água',
        q: 'Enquanto você escova os dentes, o que economiza mais água?',
        options: [
            'Fechar a torneira e abrir só na hora de enxaguar',
            'Deixar a torneira aberta, mas bem fraquinha',
            'Escovar mais rápido com a torneira aberta',
            'Usar água morna',
        ],
        correct: 0,
        feedback: 'Com a torneira aberta, 5 minutos de escovação gastam cerca de 12 litros. Fechando, dá para usar menos de 1 litro.',
    },
    {
        topic: 'Água',
        q: 'Qual atitude no banho ajuda o bolso e o planeta?',
        options: [
            'Banho mais curto, fechando o registro enquanto se ensaboa',
            'Banho longo, mas com água morna',
            'Deixar o chuveiro ligado esperando a água esquentar',
            'Tomar dois banhos curtos em vez de um',
        ],
        correct: 0,
        feedback: 'Um banho de 15 minutos gasta cerca de 135 litros. Em 5 minutos cai para uns 45 litros, e a conta de luz do chuveiro elétrico também diminui.',
    },
    {
        topic: 'Água',
        q: 'Qual a forma mais econômica de lavar a louça na pia?',
        options: [
            'Ensaboar tudo com a torneira fechada e depois enxaguar de uma vez',
            'Lavar peça por peça com a torneira aberta',
            'Deixar a torneira aberta para a louça "pré-lavar"',
            'Enxaguar tudo antes e depois de ensaboar',
        ],
        correct: 0,
        feedback: 'Com a torneira aberta o tempo todo, uma lavagem pode passar de 100 litros. Ensaboando primeiro, dá para usar só uns 20 litros.',
    },
    {
        topic: 'Água',
        q: 'Como descobrir se há um vazamento de água escondido em casa?',
        options: [
            'Fechar todas as torneiras e ver se o relógio de água continua girando',
            'Esperar a próxima conta chegar',
            'Observar se a água está com cor diferente',
            'Abrir todas as torneiras ao mesmo tempo',
        ],
        correct: 0,
        feedback: 'Se tudo está fechado e o relógio (hidrômetro) gira, tem vazamento. Uma torneira pingando sozinha já desperdiça dezenas de litros por dia.',
    },
    {
        topic: 'Água',
        q: 'Qual a forma mais econômica de limpar o quintal ou a calçada?',
        options: [
            'Vassoura e balde, se possível com água reaproveitada da máquina de lavar',
            'Mangueira aberta, para terminar mais rápido',
            'Mangueira com esguicho forte todos os dias',
            'Deixar a água da chuva e completar com mangueira',
        ],
        correct: 0,
        feedback: 'Lavar a calçada com mangueira por 15 minutos pode gastar cerca de 280 litros de água tratada, a mesma que chega na torneira.',
    },
    // --- Energia ---
    {
        topic: 'Energia',
        q: 'TV, micro-ondas e carregadores ligados na tomada gastam energia mesmo "desligados"?',
        options: [
            'Sim, continuam gastando um pouco o tempo todo',
            'Não, desligado não gasta nada',
            'Só gastam se estiverem quentes',
            'Só os aparelhos muito antigos',
        ],
        correct: 0,
        feedback: 'É o chamado "consumo fantasma", da luzinha de stand-by. Tirar da tomada ou usar um filtro de linha com botão ajuda a economizar.',
    },
    {
        topic: 'Energia',
        q: 'Qual hábito faz a geladeira gastar mais energia?',
        options: [
            'Abrir a porta muitas vezes e guardar comida ainda quente',
            'Manter a porta sempre bem fechada',
            'Deixar um espaço entre os alimentos',
            'Descongelar quando o gelo acumula',
        ],
        correct: 0,
        feedback: 'Espere a comida esfriar antes de guardar. Dica: feche a porta sobre uma folha de papel; se ela sair fácil, a borracha está vedando mal.',
    },
    {
        topic: 'Energia',
        q: 'Na hora de trocar uma lâmpada, qual é a mais econômica?',
        options: ['LED', 'Incandescente (a amarelada antiga)', 'Halógena', 'Tanto faz, todas gastam igual'],
        correct: 0,
        feedback: 'A LED gasta bem menos energia e dura anos. Custa um pouco mais na loja, mas se paga na conta de luz.',
    },
    {
        topic: 'Energia',
        q: 'Ao comprar uma geladeira ou um ar-condicionado, o que olhar para gastar menos luz?',
        options: [
            'A etiqueta de consumo com a letra "A" ou o Selo Procel',
            'A cor do aparelho',
            'Se a marca é a mais famosa',
            'Se é o maior modelo da loja',
        ],
        correct: 0,
        feedback: 'A etiqueta colorida mostra quanto o aparelho gasta. Os da faixa "A" consomem menos, e a economia aparece todo mês.',
    },
    {
        topic: 'Energia',
        q: 'Qual temperatura no ar-condicionado é boa para o conforto e para a conta?',
        options: ['Por volta de 23 °C', '16 °C', '18 °C', '30 °C'],
        correct: 0,
        feedback: 'Cada grau a menos aumenta o gasto. Com portas e janelas fechadas e o filtro limpo, o aparelho trabalha menos.',
    },
    {
        topic: 'Energia',
        q: 'Qual a forma mais econômica de usar a máquina de lavar roupas?',
        options: [
            'Juntar roupa e lavar com a máquina cheia',
            'Lavar poucas peças todos os dias',
            'Usar sempre o ciclo mais longo',
            'Lavar sempre com água quente',
        ],
        correct: 0,
        feedback: 'Máquina cheia economiza água, luz e sabão. E a água do enxágue pode ser reaproveitada para lavar o quintal.',
    },
    {
        topic: 'Conta de luz',
        q: 'Às vezes a conta de luz vem mais cara por causa da "bandeira vermelha". O que isso quer dizer?',
        options: [
            'Que gerar energia ficou mais caro, normalmente por falta de chuva',
            'Que a conta anterior foi paga com atraso',
            'Que faltou luz no bairro',
            'Que a casa gastou mais que os vizinhos',
        ],
        correct: 0,
        feedback: 'Com pouca chuva, as hidrelétricas produzem menos e entram usinas mais caras e poluentes. Nesses meses, economizar pesa ainda mais no bolso.',
    },
    {
        topic: 'Calor',
        q: 'Em dias muito quentes, como deixar a casa mais fresca gastando menos?',
        options: [
            'Fechar cortinas nas horas de sol forte e abrir as janelas à noite',
            'Deixar tudo aberto no horário de sol forte',
            'Ligar o ar-condicionado no mínimo, a 16 °C',
            'Manter as janelas fechadas o dia inteiro',
        ],
        correct: 0,
        feedback: 'Bloquear o sol durante o dia e ventilar quando esfria segura o calor fora de casa, e o ventilador ou o ar trabalham menos.',
    },
    // --- Lixo e reciclagem ---
    {
        topic: 'Lixo',
        q: 'O que fazer com o óleo de cozinha usado?',
        options: [
            'Guardar em uma garrafa PET fechada e levar a um ponto de coleta',
            'Jogar na pia com água quente',
            'Jogar no vaso sanitário',
            'Jogar na terra do quintal',
        ],
        correct: 0,
        feedback: 'Óleo na pia entope o encanamento e polui muita água. Em pontos de coleta, ele vira sabão e até combustível.',
    },
    {
        topic: 'Lixo',
        q: 'Onde jogar pilhas e baterias usadas?',
        options: [
            'Em pontos de coleta, comuns em supermercados e lojas',
            'No lixo comum',
            'No lixo reciclável, junto com o metal',
            'Enterrar no quintal',
        ],
        correct: 0,
        feedback: 'Pilhas têm substâncias tóxicas que contaminam a terra e a água. Guarde em um potinho e leve ao coletor quando juntar algumas.',
    },
    {
        topic: 'Eletrônicos',
        q: 'O que fazer com aquele celular velho parado na gaveta?',
        options: [
            'Doar, se ainda funcionar, ou levar a um ponto de coleta de eletrônicos',
            'Jogar no lixo comum',
            'Desmontar e jogar as peças no reciclável',
            'Jogar junto com as pilhas no lixo de casa',
        ],
        correct: 0,
        feedback: 'Celulares têm materiais valiosos, como cobre e até ouro, que podem ser reaproveitados. No lixo comum, viram contaminação.',
    },
    {
        topic: 'Eletrônicos',
        q: 'Qual atitude faz o celular durar mais e gera menos lixo eletrônico?',
        options: [
            'Usar capinha e película, e consertar em vez de trocar',
            'Trocar de aparelho todo ano',
            'Deixar a bateria sempre descarregar até 0%',
            'Usar qualquer carregador barato',
        ],
        correct: 0,
        feedback: 'Quanto mais tempo você usa o mesmo aparelho, menos lixo eletrônico e menos recursos gastos para fabricar um novo.',
    },
    {
        topic: 'Reciclagem',
        q: 'Antes de colocar uma embalagem no lixo reciclável, o ideal é:',
        options: [
            'Tirar os restos de comida e deixar secar',
            'Lavar com bastante detergente e água quente',
            'Misturar com o lixo da cozinha',
            'Deixar como está, com os restos',
        ],
        correct: 0,
        feedback: 'Uma enxaguada rápida basta. Embalagem suja de comida pode estragar o restante do material reciclável.',
    },
    {
        topic: 'Reciclagem',
        q: 'Cascas de frutas, restos de legumes e borra de café podem virar:',
        options: ['Adubo para plantas', 'Papel reciclado', 'Garrafa plástica', 'Nada, só servem para o lixo'],
        correct: 0,
        feedback: 'Isso se chama compostagem. Cerca de metade do lixo de casa é desse tipo, e uma composteira simples cabe até em apartamento.',
    },
    {
        topic: 'Reciclagem',
        q: 'Quanto tempo uma garrafa plástica pode levar para se decompor na natureza?',
        options: ['Mais de 400 anos', 'Cerca de 1 ano', 'Cerca de 10 anos', 'Cerca de 50 anos'],
        correct: 0,
        feedback: 'Por isso vale reduzir os descartáveis: uma garrafinha reutilizável substitui centenas de garrafas plásticas.',
    },
    {
        topic: 'Dia a dia',
        q: 'Qual a melhor opção para levar as compras do mercado?',
        options: [
            'Sacola retornável, mochila ou caixa de papelão',
            'Pedir várias sacolas plásticas',
            'Sacola plástica dupla, para não rasgar',
            'Uma sacola plástica para cada produto',
        ],
        correct: 0,
        feedback: 'Deixe uma sacola retornável no carro ou na bolsa. Sacolas plásticas são usadas por minutos e duram séculos na natureza.',
    },
    {
        topic: 'Alimentação',
        q: 'Qual atitude ajuda a não desperdiçar comida em casa?',
        options: [
            'Fazer lista de compras e aproveitar as sobras',
            'Comprar sempre a mais quando está em promoção',
            'Jogar fora o que sobrou do almoço',
            'Cozinhar sempre o dobro, por garantia',
        ],
        correct: 0,
        feedback: 'Boa parte da comida jogada fora no mundo sai de dentro das casas. Planejar as compras economiza dinheiro e evita desperdício.',
    },
    // --- Clima e dia a dia ---
    {
        topic: 'Clima',
        q: 'Nos últimos anos, ondas de calor, secas e enchentes ficaram mais comuns. Uma das principais causas é:',
        options: [
            'O aquecimento do planeta, causado pela poluição e pelo desmatamento',
            'As fases da lua',
            'O uso de celulares',
            'Pura coincidência',
        ],
        correct: 0,
        feedback: '2024 foi o ano mais quente já registrado. Gastar menos energia, poluir menos e cuidar das florestas ajuda a frear esse aquecimento.',
    },
    {
        topic: 'Dia a dia',
        q: 'Para ir a um lugar perto de casa, qual opção polui menos?',
        options: ['A pé, de bicicleta ou de ônibus', 'De carro, sozinho', 'De carro por aplicativo', 'De moto'],
        correct: 0,
        feedback: 'Para trajetos curtos, caminhar faz bem à saúde e não polui. Caronas e transporte coletivo também dividem a poluição entre mais pessoas.',
    },
];

// ---------------------------------------------------------------------
// Pautas para a tela inicial — "Como o mundo está hoje"
// ---------------------------------------------------------------------
export const worldFacts = [
    {
        icon: 'thermostat',
        value: '2024',
        title: 'foi o ano mais quente já registrado',
        description: 'Ondas de calor, secas e enchentes estão ficando mais fortes e mais frequentes, aqui no Brasil também.',
        source: 'ONU',
    },
    {
        icon: 'phone_android',
        value: '1 em cada 5',
        title: 'eletrônicos descartados é reciclado do jeito certo',
        description: 'O resto vai parar no lixo comum ou fica esquecido na gaveta, como celulares, cabos e carregadores velhos.',
        source: 'ONU',
    },
    {
        icon: 'restaurant',
        value: '60%',
        title: 'da comida desperdiçada sai de dentro das casas',
        description: 'Sobras esquecidas, frutas que estragam, compras a mais. Planejar as compras ajuda o bolso e o planeta.',
        source: 'ONU',
    },
    {
        icon: 'shower',
        value: '135 litros',
        title: 'é o que gasta um banho de 15 minutos',
        description: 'Em 5 minutos de banho, cai para uns 45 litros, e a conta de luz do chuveiro elétrico também diminui.',
        source: 'Sabesp',
    },
];

// ---------------------------------------------------------------------
// "Comece em casa" — ações práticas (tela inicial e tela final)
// ---------------------------------------------------------------------
export const homeActions = [
    { icon: 'shower', title: 'Banho de 5 minutos', description: 'Cai de ~135 para ~45 litros por banho e alivia a conta de luz do chuveiro elétrico.' },
    { icon: 'power_off', title: 'Tire da tomada', description: 'Aparelhos em stand-by e carregadores consomem o dia todo. Use filtro de linha com botão.' },
    { icon: 'ac_unit', title: 'Ar-condicionado a 23 °C', description: 'Cada grau a menos aumenta o consumo. Mantenha portas fechadas e filtros limpos.' },
    { icon: 'recycling', title: 'Separe o lixo em casa', description: 'Recicláveis limpos e secos à parte. Orgânicos podem virar adubo em uma composteira.' },
    { icon: 'phone_android', title: 'Eletrônicos para a coleta', description: 'Celulares, cabos e pilhas vão para pontos de logística reversa, nunca para o lixo comum.' },
    { icon: 'shopping_basket', title: 'Compre com lista', description: 'Planejar compras e aproveitar sobras reduz desperdício e economiza dinheiro.' },
    { icon: 'oil_barrel', title: 'Óleo na garrafa PET', description: 'Nunca na pia: 1 litro de óleo contamina milhares de litros de água.' },
    { icon: 'build', title: 'Conserte antes de trocar', description: 'Usar o celular e os aparelhos por mais tempo é o que mais reduz o impacto dos eletrônicos.' },
];

// Features da tela inicial
export const features = [
    {
        icon: 'recycling',
        title: '1. Separação de resíduos',
        description: 'Itens reais de uma casa, incluindo orgânicos e eletrônicos. Acerte o coletor antes do tempo acabar.',
    },
    {
        icon: 'bolt',
        title: '2. Labirinto de energia',
        description: 'Chegue até a tomada e desligue os maiores vilões da conta de luz.',
    },
    {
        icon: 'quiz',
        title: '3. Desafio do dia a dia',
        description: 'Perguntas rápidas sobre água, luz, lixo e clima. Quanto mais rápido acertar, mais pontos.',
    },
];

// ---------------------------------------------------------------------
// Utilitários
// ---------------------------------------------------------------------
export function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

/** Sorteia perguntas e embaralha as alternativas, recalculando o índice correto. */
export function buildQuiz(count) {
    return shuffle(quizQuestions)
        .slice(0, count)
        .map((question) => {
            const order = shuffle(question.options.map((_, i) => i));
            return {
                ...question,
                options: order.map((i) => question.options[i]),
                correct: order.indexOf(question.correct),
            };
        });
}
