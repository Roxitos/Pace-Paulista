// Notícias temporárias (M12, spec 026). Para tirar do ar: esvaziar o array e apagar
// as imagens em public/img/noticias/. Formato validado por tests/domain/news.test.js.
//
// Cada item:
// {
//   slug: 'exemplo', titulo: 'Título', data: '2026-11-29', resumo: 'Uma ou duas frases.',
//   capa: { src: '/img/noticias/x.jpg', alt: 'Descrição' },   // opcional
//   corpo: [
//     { tipo: 'p', texto: '…' }, { tipo: 'h2', texto: '…' },
//     { tipo: 'img', src: '/img/noticias/y.jpg', alt: '…', legenda: 'opcional' },
//   ],
// }
//
// Textos originais (.docx) em docs/notícias/. Links e tabelas dos originais viraram texto puro.
export const NOTICIAS = [
  {
    slug: 'por-que-as-pessoas-preferem-correr-acompanhadas',
    titulo: 'Por que as pessoas preferem correr acompanhadas',
    data: '2026-11-30',
    resumo:
      'Grupos de corrida crescem pelo Brasil e mostram que, para muita gente, o que mantém o hábito é a companhia, o convívio e a sensação de segurança.',
    capa: {
      src: '/img/noticias/correr-acompanhadas.jpg',
      alt: 'Corredores treinando juntos ao ar livre',
    },
    corpo: [
      {
        tipo: 'p',
        texto:
          'Em São Paulo, os grupos de corrida se reúnem em parques, avenidas e até de madrugada. O Hypc, por exemplo, sai toda terça, às 20h, da porta do Shopping Cidade São Paulo, na Avenida Paulista, é aberto a todos os níveis e tem foco em bem-estar e vínculo, não em performance. A corrida é um esporte individual, mas cada vez mais gente escolhe praticá-la junto.',
      },
      {
        tipo: 'p',
        texto:
          'O movimento tem números. Um estudo apresentado em São Paulo mostra que a participação em grupos e assessorias de corrida cresceu 33% em um ano, e a corrida é hoje o quarto esporte mais praticado do país, atrás da caminhada, da musculação e do futebol. O cenário vai além dos treinos: a Abraceo aponta salto de 2.827 provas oficiais em 2024 para 5.241 em 2025, alta de 85%. Os grupos também são variados. Há grupos de bairro, assessorias esportivas, equipes de empresas e comunidades organizadas pelas redes sociais, que aproximam pessoas de diferentes idades e níveis de experiência.',
      },
      {
        tipo: 'h2',
        texto: 'Constância',
      },
      {
        tipo: 'p',
        texto:
          'O primeiro motivo que muitas pessoas preferem correr acompanhadas é a constância. Pesquisadores brasileiros que estudaram corredores amadores concluíram que, apesar de a corrida de rua ser considerada uma modalidade individual, a prática em grupo ou em dupla faz toda diferença para sua manutenção. O peso do grupo varia por perfil. Em um estudo sobre a adesão a grupos de corrida, o grupo como fator motivador foi significativamente mais importante para as mulheres (75%) do que para os homens (40%).',
      },
      {
        tipo: 'h2',
        texto: 'O encontro conta tanto quanto o treino',
      },
      {
        tipo: 'p',
        texto:
          'O segundo motivo é que o encontro conta tanto quanto o treino. Uma pesquisa com corredores amadores analisou como os motivos da prática influenciam a satisfação com a vida e concluiu que o motivo social teve a maior influência, seguido pelo divertimento. Isso aparece no dia a dia dos grupos. Cafés depois da corrida, viagens para maratonas e pequenos eventos organizados pelos grupos passaram a fazer parte da dinâmica social, e a corrida virou uma das novas formas de conhecer pessoas. A emoção também pesa na continuidade. Uma revisão de literatura apresentada no congresso de iniciação científica da Unicamp, em 2025, aponta que viver experiências emocionais positivas durante o exercício é um dos principais fatores para que a pessoa continue a praticar.',
      },
      {
        tipo: 'h2',
        texto: 'Segurança',
      },
      {
        tipo: 'p',
        texto:
          'Há ainda a segurança. Para muitas mulheres, a companhia decide se vão correr ou não. Um levantamento da Adidas em nove países concluiu que 92% das mulheres entrevistadas temem por sua segurança ao correr. No Brasil, uma pesquisa do Movimento de Mulheres Corredoras, em Porto Alegre, ouviu 519 corredoras e mostrou que ao menos 85,5% já deixaram de correr por se sentirem inseguras. O grupo funciona como proteção. Uma corredora de São Luís disse ao jornal O Imparcial que correr perto de outros corredores a deixa mais tranquila, porque as pessoas acabam se cuidando mutuamente.',
      },
      {
        tipo: 'h2',
        texto: 'Laços com a cidade',
      },
      {
        tipo: 'p',
        texto:
          'Os grupos também criam laços com a cidade e com a comunidade. Segundo reportagem sobre uma iniciativa que valorizou grupos e crews locais, em várias cidades esses grupos passaram a dialogar com as comunidades, fortalecendo o pertencimento e a identidade. Em São Paulo, o Corre Kilombo ocupou espaços simbólicos da cidade.',
      },
      {
        tipo: 'p',
        texto:
          'Correr em grupo, porém, não agrada a todos. Em uma coluna sobre os desafios das mulheres na corrida, a autora relata que 72% das mulheres que entrevistou se sentem intimidadas ao correr em grupos ou participar de eventos por causa da competição percebida com outros corredores. Por isso, grupos que acolhem iniciantes e priorizam o convívio, e não o desempenho, ajudam a quebrar essa barreira.',
      },
      {
        tipo: 'p',
        texto:
          'A conclusão das pesquisas e das reportagens é parecida: correr junto torna o hábito mais fácil de manter, mais seguro e mais prazeroso. Quem quer começar pode escolher um grupo perto de casa, conferir nível, público e horário, e ir ao primeiro treino. Neste site, você encontra grupos de São Paulo com essas informações.',
      },
      { tipo: 'p', texto: 'Foto: Divulgação/Freepik' },
      { tipo: 'p', texto: 'Por Mariana Noronha' },
    ],
  },
  {
    slug: 'parques-para-correr-ibirapuera-villa-lobos-carmo',
    titulo:
      'Ibirapuera, Villa-Lobos ou Parque do Carmo: qual parque oferece a melhor experiência para correr em SP?',
    data: '2026-11-30',
    resumo:
      'Um raio-X comparativo sobre extensão dos percursos, relevo, estrutura, acessibilidade e paisagem para ajudar você a escolher o cenário ideal para o seu próximo treino de rua.',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Quem corre pela capital paulista sabe que a escolha do local de treino vai muito além da acessibilidade. O tipo de piso, a inclinação do terreno, a oferta de pontos de hidratação e a facilidade de acesso de transporte público influenciam diretamente o ritmo de corrida, a prevenção de lesões e a motivação do atleta.',
      },
      {
        tipo: 'p',
        texto:
          'Para guiar os leitores do Pace Paulista, analisamos e comparamos três das mais emblemáticas áreas verdes de São Paulo: o Parque Ibirapuera (Zona Sul), o Parque Villa-Lobos (Zona Oeste) e o Parque do Carmo (Zona Leste).',
      },
      {
        tipo: 'h2',
        texto: 'Parque Villa-Lobos',
      },
      {
        tipo: 'p',
        texto: 'Avenida Professor Fonseca Rodrigues, 2001 – Alto de Pinheiros, São Paulo – SP.',
      },
      {
        tipo: 'p',
        texto:
          'Se o seu objetivo no treino é manter um ritmo fixo, fazer tiros de velocidade ou rodar longas distâncias sem oscilações bruscas, o Villa-Lobos é uma das escolhas mais eficientes da cidade.',
      },
      {
        tipo: 'p',
        texto:
          'O parque conta com 732 mil m² de área total, com uma pista principal de 3 km de extensão asfaltada que circula todo o seu perímetro. O terreno é totalmente plano, com pouca diferença de altitude ao longo da área, permitindo corridas fluídas, sem paradas por semáforos ou subidas íngremes.',
      },
      {
        tipo: 'p',
        texto:
          'As pistas contam com pontos de hidratação e sanitários localizados estrategicamente ao lado do percurso, além de sinalização clara e espaço separado para a ciclovia.',
      },
      {
        tipo: 'p',
        texto:
          'É um dos parques mais acessíveis sobre trilhos, ficando ao lado da Estação Villa-Lobos–Jaguaré (Linha 9-Esmeralda). Funciona diariamente das 5h30 às 19h com entrada gratuita.',
      },
      {
        tipo: 'p',
        texto:
          'O parque proporciona um ambiente amplo e ensolarado, com uma composição da vegetação que reúne mais de 28 mil árvores nativas e bosques.',
      },
      {
        tipo: 'h2',
        texto: 'Parque Ibirapuera',
      },
      {
        tipo: 'p',
        texto: 'Avenida Pedro Álvares Cabral, s/n – São Paulo, SP.',
      },
      {
        tipo: 'p',
        texto:
          'Sendo o parque mais famoso da América Latina, o Ibirapuera destaca-se por oferecer múltiplos circuitos em um único espaço, atendendo desde quem busca um trote leve até atletas que procuram subidas íngremes para treinos de força.',
      },
      {
        tipo: 'p',
        texto:
          'Com uma área de 1,58 milhão de m², o corredor encontra a volta plana do lago com 3 km a 3,5 km em asfalto, uma pista de caminhada mais leve e corrida com piso de terra compactada, para menor impacto articular, e a volta externa da grade com cerca de 6 km. Para treinos de subida, as rampas da Bienal funcionam como um excelente complemento de condicionamento físico.',
      },
      {
        tipo: 'p',
        texto:
          'É o parque com funcionamento mais amplo na cidade, das 5h às 23h, oferecendo iluminação noturna completa, banheiros, bebedouros e ambulatório de apoio.',
      },
      {
        tipo: 'p',
        texto:
          'Fica a cerca de 15 minutos de caminhada da Estação AACD-Servidor (Linha 5-Lilás) e é atendido por diversas linhas de ônibus municipais. Conta ainda com estacionamento pago de R$ 25,00 a R$ 45,00, no local.',
      },
      {
        tipo: 'p',
        texto:
          'O percurso contorna diversos lagos, fontes e caminhos protegidos do sol pela vegetação, rodeado por construções históricas e espaços culturais como a Oca, a Bienal e o Museu de Arte Moderna (MAM).',
      },
      {
        tipo: 'h2',
        texto: 'Parque do Carmo',
      },
      {
        tipo: 'p',
        texto: 'Avenida Afonso de Sampaio e Sousa, 951 – Itaquera, São Paulo – SP.',
      },
      {
        tipo: 'p',
        texto:
          'Para quem busca fugir do asfalto tradicional e precisa trabalhar força muscular em terrenos com subidas e descidas, o Parque do Carmo – Olavo Egydio Setúbal é uma grande referência da Zona Leste.',
      },
      {
        tipo: 'p',
        texto:
          'É a segunda maior área verde urbana do município, acumulando quase 1,5 milhão de m². A característica do terreno é marcada por morros e oscilações de relevo, oferecendo circuitos que trabalham a altimetria e a resistência física. O local conta também com uma pista de cooper e uma pista de atletismo em seu núcleo esportivo.',
      },
      {
        tipo: 'p',
        texto:
          'Oferece aparelhos de ginástica, vestiários, sanitários, áreas de descanso e ponto de apoio da Guarda Civil Metropolitana. Seu horário de funcionamento vai das 5h30 às 20h.',
      },
      {
        tipo: 'p',
        texto:
          'Localizado em Itaquera, na Avenida Afonso de Sampaio e Sousa, o parque é atendido por linhas diretas de ônibus da SPTrans, como as linhas 2522-10 e 3027-10, a partir dos terminais da região.',
      },
      {
        tipo: 'p',
        texto:
          'O parque reúne uma grande diversidade de animais, áreas de vegetação natural, lagos e o famoso Bosque das Cerejeiras, que ganha um charme especial durante a época em que florescem.',
      },
      {
        tipo: 'h2',
        texto: 'Qual parque escolher?',
      },
      {
        tipo: 'p',
        texto:
          'Villa-Lobos: perfil de treino ideal para tiros, ritmo e velocidade; asfalto plano; acesso por trem (Linha 9-Esmeralda); diferencial é o circuito 100% plano e contínuo.',
      },
      {
        tipo: 'p',
        texto:
          'Ibirapuera: perfil ideal para rodagem, treinos variados e longões; asfalto e terra batida; acesso por metrô (Linha 5-Lilás) e ônibus; diferencial é a infraestrutura e a iluminação até as 23h.',
      },
      {
        tipo: 'p',
        texto:
          'Parque do Carmo: perfil ideal para subidas, força e resistência; terreno misto e terra; acesso por ônibus municipais (SPTrans); diferencial é o contato denso com a Mata Atlântica.',
      },
      {
        tipo: 'p',
        texto:
          'Escolha o Villa-Lobos se você busca um percurso plano, ideal para manter o ritmo da corrida sem grandes subidas e descidas, ou se prefere chegar ao treino de trem.',
      },
      {
        tipo: 'p',
        texto:
          'Escolha o Ibirapuera se você procura flexibilidade de horários, quer treinar bem cedo ou à noite, variar entre diferentes tipos de piso ou fazer percursos mais longos.',
      },
      {
        tipo: 'p',
        texto:
          'Escolha o Parque do Carmo se você deseja enfrentar subidas mais íngremes, trabalhar a força durante a corrida e treinar em meio a uma extensa área de vegetação nativa.',
      },
      {
        tipo: 'p',
        texto: 'Por Sofia Cingotta',
      },
    ],
  },
  {
    slug: 'grupos-de-corrida-exclusivos-para-mulheres',
    titulo:
      'Grupos de corrida exclusivos para mulheres: acolhimento, saúde e o direito de ocupar as ruas sem medo',
    data: '2026-11-30',
    resumo:
      'Coletivos femininos promovem encontros, compartilham estratégias de segurança e criam alternativas para mulheres que enfrentam o medo de correr sozinhas.',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Escolher o horário, conferir se a rua é movimentada e pensar duas vezes antes de colocar fones de ouvido. Para muitas mulheres, sair para correr envolve uma preparação que vai além do tênis e da disposição para o treino. O medo de assédio e de violência sexual interfere na escolha dos percursos e na frequência das atividades físicas em espaços públicos.',
      },
      {
        tipo: 'p',
        texto:
          'Nesse cenário, grupos de corrida exclusivos para mulheres têm ganhado espaço em diferentes cidades. Mais do que organizar treinos, os coletivos oferecem oportunidades para correr acompanhada, compartilhar experiências e criar estratégias de segurança.',
      },
      {
        tipo: 'h2',
        texto: 'O crescimento da corrida e os desafios para as mulheres',
      },
      {
        tipo: 'p',
        texto:
          'O relatório Por Dentro do Corre, realizado pela Olympikus em parceria com a consultoria Box 1824, aponta que o Brasil ganhou mais de dois milhões de corredores em um ano, chegando a 15 milhões de praticantes. As mulheres representam metade desse público, e mais da metade delas começou a correr há menos de 12 meses.',
      },
      {
        tipo: 'p',
        texto:
          'Apesar do crescimento da modalidade, a insegurança ainda interfere na experiência de muitas praticantes. Um levantamento realizado pelo Movimento das Mulheres Corredoras em Porto Alegre e na Região Metropolitana, com 519 participantes, identificou que aproximadamente 67% das entrevistadas já haviam sofrido importunação sexual durante a prática esportiva. Além disso, 85,5% afirmaram já ter deixado de correr em algum momento por medo de violência sexual.',
      },
      {
        tipo: 'h2',
        texto: 'Como funcionam os grupos femininos',
      },
      {
        tipo: 'p',
        texto:
          'Os coletivos costumam organizar encontros em parques, praças e ruas, com horários e percursos definidos previamente. A participação não depende necessariamente de experiência ou condicionamento físico, já que muitos grupos organizam treinos com diferentes ritmos e distâncias.',
      },
      {
        tipo: 'p',
        texto:
          'A proposta é permitir que cada participante acompanhe a atividade de acordo com seu próprio ritmo, sem a pressão de alcançar o desempenho de outras corredoras. Para quem está começando, o ambiente coletivo também pode facilitar a criação de uma rotina de exercícios e o contato com outras mulheres que compartilham os mesmos objetivos.',
      },
      {
        tipo: 'p',
        texto:
          'Além da atividade física, a organização coletiva permite estabelecer estratégias para os deslocamentos. Compartilhar os percursos, combinar pontos de encontro e organizar horários de saída e retorno são algumas das medidas que podem fazer parte da dinâmica dos grupos.',
      },
      {
        tipo: 'p',
        texto:
          'A troca de informações também é importante. As participantes podem compartilhar trajetos, alertar sobre situações de risco e indicar locais em que se sentem mais seguras para correr. Dessa maneira, o grupo funciona como uma rede de apoio que ultrapassa o momento do treino.',
      },
      {
        tipo: 'p',
        texto:
          'Embora os coletivos representem uma alternativa para mulheres que não se sentem seguras correndo sozinhas, a iniciativa não substitui a responsabilidade do poder público. Iluminação adequada, manutenção dos espaços esportivos, patrulhamento e canais de denúncia são medidas necessárias para garantir a segurança nas ruas e nos parques.',
      },
      {
        tipo: 'p',
        texto:
          'A criação de grupos femininos mostra que a corrida também pode ser um espaço de convivência e apoio. Mas o direito de praticar uma atividade física em espaços públicos não deveria depender da organização de estratégias coletivas para evitar situações de violência.',
      },
      {
        tipo: 'p',
        texto: 'Por Sofia Sá Sodero',
      },
    ],
  },
  {
    slug: 'como-escolher-um-grupo-de-corrida',
    titulo: 'Como escolher um grupo de corrida: quatro pontos para avaliar',
    data: '2026-11-30',
    resumo:
      'Nível, objetivo, horário e localização são os critérios mais importantes na hora de decidir.',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Para escolher um grupo de corrida, o corredor deve avaliar quatro pontos: o próprio nível, o objetivo, o horário e o local dos treinos. Quem começa com um grupo compatível tem mais chance de manter a rotina e menos risco de lesão. Antes de qualquer teste, quem está parado há muito tempo ou tem alguma condição de saúde deve fazer uma avaliação médica.',
      },
      {
        tipo: 'h2',
        texto: '1. Veja o seu nível',
      },
      {
        tipo: 'p',
        texto:
          'Grupos para iniciantes costumam alternar caminhada e corrida e têm ritmo mais lento. Os de nível intermediário e avançado trabalham com tiros, treinos longos e metas de pace (tempo por quilômetro).',
      },
      {
        tipo: 'p',
        texto:
          'Escolher um grupo mais forte que o seu nível aumenta o risco de lesão e de desânimo. Procure um em que você consiga acompanhar o ritmo e conversar durante o treino.',
      },
      {
        tipo: 'h2',
        texto: '2. Defina o objetivo',
      },
      {
        tipo: 'p',
        texto:
          'Quem quer emagrecer ou criar o hábito se dá bem em grupos mais descontraídos, com foco na convivência. Quem pretende disputar provas, como 5 km, 10 km ou meia maratona, precisa de uma assessoria esportiva, com planilha de treinos e acompanhamento de um profissional de educação física.',
      },
      {
        tipo: 'h2',
        texto: '3. Compare horário, local e custo',
      },
      {
        tipo: 'p',
        texto:
          'O treino precisa caber na sua rotina. Grupos de parques e praças costumam ser gratuitos ou ter mensalidade baixa. Assessorias privadas cobram mais, mas oferecem planilha individual, avaliação física e suporte em provas. Veja também se o trajeto é seguro, bem iluminado e fácil de chegar.',
      },
      {
        tipo: 'h2',
        texto: '4. Faça uma aula experimental',
      },
      {
        tipo: 'p',
        texto:
          'A maioria dos grupos permite um ou mais treinos de teste, gratuitos ou a preço reduzido. Aproveite para observar o clima da turma, se os novatos são bem recebidos e se o professor acompanha todos os níveis. Se o ambiente não agradar, vale testar outro grupo.',
      },
      {
        tipo: 'h2',
        texto: 'Sinais de um bom grupo',
      },
      {
        tipo: 'p',
        texto:
          'Professor qualificado e atento aos alunos; treinos que respeitam o seu nível; ambiente acolhedor; horários e local compatíveis com a sua rotina; e possibilidade de testar antes de assinar.',
      },
      {
        tipo: 'h2',
        texto: 'Cuidados antes de começar',
      },
      {
        tipo: 'p',
        texto:
          'Use tênis adequado para corrida, hidrate-se e respeite os sinais do corpo. Dor persistente, tontura ou falta de ar fora do normal são motivos para parar e procurar um médico.',
      },
      {
        tipo: 'p',
        texto: 'Por Isabela Sena',
      },
    ],
  },
  {
    slug: 'onde-correr-em-sao-paulo-roteiro-de-fim-de-semana',
    titulo: 'Onde correr em São Paulo: lugares, como chegar e um roteiro de fim de semana',
    data: '2026-11-30',
    resumo:
      'Os pontos turísticos de São Paulo também funcionam como pista de corrida: o guia mostra lugares para correr, como chegar a cada um e como juntar alguns deles num roteiro de dois dias.',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Quem decide correr pela capital de São Paulo costuma esbarrar na mesma dúvida: por onde correr numa cidade tão grande? A resposta pode estar nos próprios pontos turísticos, avenidas, parques e até em um viaduto fechado para carros. E dá para chegar a todos sem alugar carro nem gastar com aplicativo.',
      },
      {
        tipo: 'p',
        texto:
          'Os lugares abaixo estão separados por região, para facilitar a escolha. No final, tem uma sugestão de como encaixar tudo num fim de semana.',
      },
      {
        tipo: 'h2',
        texto: 'Centro',
      },
      {
        tipo: 'p',
        texto:
          'O Minhocão fica fechado para os carros nos fins de semana, e nos dias úteis também libera a passagem de pedestres à noite, a partir das 20h. São menos de 3 km de elevado, com prédios colados dos dois lados e grafites pelo caminho. Não é o percurso mais longo, mas é diferente de tudo que se corre por aí. Os acessos ficam perto das estações Marechal Deodoro e Santa Cecília, da Linha 3-Vermelha.',
      },
      {
        tipo: 'h2',
        texto: 'Zona Sul',
      },
      {
        tipo: 'p',
        texto:
          'O Parque Ibirapuera é o mais conhecido da cidade e também um dos mais cheios. Tem lago, bastante sombra e caminhos de sobra para variar o percurso. Nos fins de semana, vale chegar cedo. A Linha 5-Lilás atende a região, e a estação AACD-Servidor é uma das opções.',
      },
      {
        tipo: 'p',
        texto:
          'O Parque da Independência, no Ipiranga, tem jardins, o Museu do Ipiranga e um clima histórico que combina com o fim de um treino. Dá para correr de manhã e entrar no museu depois.',
      },
      {
        tipo: 'h2',
        texto: 'Zona Oeste',
      },
      {
        tipo: 'p',
        texto:
          'A USP, na Cidade Universitária, tem ruas arborizadas e espaço de sobra, além da Raia Olímpica, que costuma receber corredores. É bem mais tranquila aos domingos do que durante a semana.',
      },
      {
        tipo: 'p',
        texto:
          'O Parque Villa-Lobos é grande e plano, bom para quem quer fazer um treino mais longo sem parar em semáforo. A estação Villa-Lobos–Jaguaré, da Linha 9-Esmeralda, fica ao lado do parque, e quem está em Pinheiros chega de trem.',
      },
      {
        tipo: 'h2',
        texto: 'Montando o roteiro',
      },
      {
        tipo: 'p',
        texto:
          'Para quem tem só um fim de semana, uma sugestão é dividir os lugares pelo transporte. O sábado fica por conta do metrô, com Paulista, Minhocão e Ibirapuera, todos bem atendidos por estações. No domingo, entram os ônibus municipais, que não cobram passagem desde dezembro de 2023. A gratuidade vale das 0h às 23h59, só para os ônibus da cidade: metrô e trens continuam pagos. É um bom dia para USP, Villa-Lobos e Ipiranga. A Prefeitura também mantém as linhas Paulistar, com ônibus elétricos que passam por parques, museus e outros pontos turísticos, mas vale conferir os trajetos antes de sair. Nos outros dias, o roteiro funciona do mesmo jeito, só que com a passagem normal. Duas ou três paradas por vez já bastam. Água, protetor solar e Bilhete Único na mochila resolvem o básico.',
      },
      {
        tipo: 'p',
        texto: 'Por Letícia Banhos Pereira Gave',
      },
    ],
  },
  {
    slug: 'clubes-de-corrida-viram-ponto-de-encontro',
    titulo: 'Clubes de corrida viram o novo ponto de encontro de quem quer conhecer gente',
    data: '2026-11-30',
    resumo:
      'Se antes a corrida parecia o esporte perfeito para ficar sozinho com os próprios pensamentos, hoje ela virou desculpa (das boas) para conhecer gente.',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Os clubes de corrida no Brasil cresceram 8,6 vezes em 2025 dentro do Strava, aplicativo usado para registrar treinos. Entre os usuários brasileiros, 56% apontam os clubes como o principal lugar para conhecer pessoas, contra 37% na média mundial, segundo dados da plataforma divulgados pela Exame.',
      },
      {
        tipo: 'p',
        texto:
          'Parte da explicação está no cansaço das telas. Em entrevista à revista, Louisa Wee, diretora global de marketing do Strava, contou que a geração Z já tem conexões online de sobra, mas procura contato na vida real.',
      },
      {
        tipo: 'p',
        texto:
          'Com dia, hora e lugar marcados, os encontros de corrida facilitam esse contato, enquanto o próprio treino oferece assuntos para começar uma conversa, seja sobre o percurso, o calor ou aquela subida que quase derrubou todo mundo.',
      },
      {
        tipo: 'p',
        texto:
          'E nem precisa correr tanto. Na avenida Paulista, o Vem Com Nóis transforma a quarta à noite em corrida com dança. O treino é gratuito, sai da praça Oswaldo Cruz e tem 3 km, com várias paradas para dançar, segundo o Esportividade.',
      },
      {
        tipo: 'p',
        texto:
          'No centro, o Passe na Frente costuma reunir corredores no Minhocão em encontros quinzenais nos fins de semana. O grupo também participa de ações conjuntas, como o treino gratuito de 5 km com o Running Gang, marcado para 18 de novembro, com saída da praça Roosevelt.',
      },
      {
        tipo: 'p',
        texto:
          'A participação em provas longas acompanha esse crescimento, já que, segundo a mesma reportagem da Exame, o número de maratonas registradas no Strava cresce no Brasil duas vezes mais rápido do que nos Estados Unidos.',
      },
      {
        tipo: 'h2',
        texto: 'Grupos de corrida criam laços e sentimento de pertencimento',
      },
      {
        tipo: 'p',
        texto:
          'No primeiro dia, você chega sem conhecer ninguém e torcendo para não ficar para trás. Algumas semanas depois, alguém já pergunta por que você faltou. É assim que os encontros frequentes criam vínculos entre os corredores.',
      },
      {
        tipo: 'p',
        texto:
          "Em São Paulo, o Let's Hop Running Crew realiza cinco encontros gratuitos por mês, em bairros diferentes. Segundo os organizadores, alguns treinos reúnem mais de 300 pessoas. Também é possível caminhar, com integrantes do grupo acompanhando o percurso para que ninguém fique sozinho.",
      },
      {
        tipo: 'p',
        texto:
          'Os encontros incluem concentração, conversa, aquecimento, corrida e uma confraternização ao final.',
      },
      {
        tipo: 'p',
        texto:
          'Segundo o Notícias Turísticas, o cofundador Gledson Neix, conhecido como Glé, contou que alguns participantes começaram a namorar e outros passaram a viajar juntos.',
      },
      {
        tipo: 'p',
        texto:
          '"Temos muitas histórias de pessoas que se conheceram no Let\'s e hoje são casais, outros estão até grávidos, outros saíram de depressão, viajam juntos. É uma comunidade forte e engajada. A energia é surreal", declarou.',
      },
      {
        tipo: 'p',
        texto:
          "Os treinos do Let's Hop costumam passar pela Penha, Tatuapé, Mooca, Santa Cecília, Vila Buarque, Barra Funda e Pompeia. Não é necessário fazer inscrição, e a agenda é divulgada no Instagram do grupo.",
      },
      { tipo: 'p', texto: 'Por Lívia Zaidan' },
    ],
  },
  {
    slug: 'erros-comuns-na-alimentacao-de-quem-corre',
    titulo: 'Erros comuns na alimentação de quem corre: o que comer antes e depois do treino',
    data: '2026-11-30',
    resumo:
      'Suplemento no lugar da comida, rótulo que não confere e novidade no dia da prova estão entre os deslizes mais comuns de quem corre.',
    corpo: [
      {
        tipo: 'p',
        texto:
          'Quem corre sabe que o treino não começa na largada; começa horas antes, no prato. Entre a dúvida sobre o que comer, a promessa de diferentes produtos com várias funções diferentes e a pressa de repor nutrientes, cria-se um espaço para equívocos que podem prejudicar seu desempenho e recuperação.',
      },
      {
        tipo: 'h2',
        texto: 'Tempo e familiaridade valem mais que o alimento "perfeito"',
      },
      {
        tipo: 'p',
        texto:
          'O tempo é o fator determinante para a quantidade e montagem do prato. O mais recomendado por nutricionistas é realizar uma refeição completa entre 3 e 4 horas antes de seu treino. Já perto de 1 hora antes de correr, o ideal é focar em algo menor, visando carboidrato (para mais energia) e com menos proteína e gordura, para não estufar e deixar a sensação de "satisfeito" por muito tempo.',
      },
      {
        tipo: 'p',
        texto:
          'Ótimos exemplos de pré-treino seriam: banana com doce de leite, torradinhas com geleia de frutas ou iogurte com granola e frutas.',
      },
      {
        tipo: 'p',
        texto:
          'A importância de uma alimentação adequada também aparece nas recomendações da Sociedade Brasileira de Cardiologia e da Sociedade Brasileira de Medicina do Esporte. A diretriz inclui nutrição e hidratação entre os cuidados básicos para quem pratica atividades físicas. Na rotina do corredor amador, isso não significa buscar o alimento perfeito ou recorrer a combinações elaboradas, mas encontrar opções que funcionem para o próprio organismo e respeitar o tempo de digestão antes de sair para correr.',
      },
      {
        tipo: 'p',
        texto:
          'Outra opção mais prática seria o pré-treino em pó, que combina diferentes ingredientes e estimula o seu corpo a se movimentar.',
      },
      {
        tipo: 'h2',
        texto: 'Depois: água, carboidrato e proteína',
      },
      {
        tipo: 'p',
        texto:
          'Enquanto se pratica exercícios físicos, principalmente os intensos, como a corrida, o corpo naturalmente perde muita água, então ela é essencial antes, durante e depois desse momento.',
      },
      {
        tipo: 'p',
        texto:
          'Durante esses períodos prolongados, o organismo utiliza o glicogênio muscular como fonte de energia. A importância dessa reserva também está relacionada à hidratação: segundo estudo publicado em 2024 na Revista Brasileira de Medicina do Esporte, cada grama de glicogênio pode ser armazenada junto a cerca de 3 a 4 gramas de água. A pesquisa investigou estratégias de carregamento de carboidratos em corredores de longa distância e observou aumento da água intracelular após a ingestão elevada de carboidratos.',
      },
      {
        tipo: 'p',
        texto:
          'A proteína também é essencial para recuperar a musculatura, o impacto e o esforço continuado causam microlesões nas fibras musculares. A ingestão de proteínas de rápida absorção (como o whey protein concentrado) fornece os aminoácidos essenciais para regenerar esses tecidos e apoiar a síntese proteica.',
      },
      {
        tipo: 'h2',
        texto: 'E os pré-treinos prontos?',
      },
      {
        tipo: 'p',
        texto:
          'Hoje em dia, com cada vez mais produtos nas prateleiras e nas publicidades em nossos celulares, o conceito de "pré-treino" virou sinônimo de pó, cápsula ou bebida que promete mais energia.',
      },
      {
        tipo: 'p',
        texto:
          'Esse tipo de produto traz praticidade para o dia a dia e muitos são eficientes, porém é necessário cuidado ao ingeri-los. Muitos deles funcionam à base de estimulantes, uma revisão sistemática publicada em 2022 na revista científica Sports Medicine - Open, que analisou os efeitos da suplementação de cafeína em atletas, identificou reações adversas como palpitações, aumento da frequência cardíaca e dificuldades para dormir.',
      },
      {
        tipo: 'p',
        texto:
          'Então, é necessário entender que você pode utilizar esse tipo de produto de maneira moderada e adequada ao seu corpo, sem deixar de lado a alimentação, que deve ser seu foco principal.',
      },
      {
        tipo: 'p',
        texto:
          'Mas, no fim, não existe uma fórmula única para se alimentar antes ou depois de correr. As necessidades variam de acordo com a intensidade do exercício, a duração do treino e as respostas de cada organismo. Suplementos podem fazer parte dessa rotina, mas não substituem uma alimentação equilibrada nem dispensam atenção aos próprios limites. Mais do que seguir tendências ou apostar em produtos que prometem resultados rápidos, conhecer o próprio corpo e manter uma rotina alimentar adequada são cuidados que fazem diferença dentro e fora da corrida.',
      },
      {
        tipo: 'p',
        texto: 'Por Isabelle Machado',
      },
    ],
  },
];
