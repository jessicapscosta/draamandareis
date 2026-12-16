/**
 * =============================================================
 *  ARQUIVO DE ARTIGOS - Amanda Reis Advocacia
 * =============================================================
 *
 *  COMO ADICIONAR UM NOVO ARTIGO:
 *  --------------------------------
 *  1. Copie um bloco { id:... } e cole ANTES do ultimo ];
 *     Coloque uma virgula apos o } do artigo anterior.
 *
 *  2. Preencha os campos:
 *     id        -> numero unico sequencial (1, 2, 3...)
 *     titulo    -> titulo do artigo
 *     categoria -> "Previdenciario", "Trabalhista", "Familia" ou "Eleitoral"
 *     data      -> "DD/MM/AAAA"
 *     resumo    -> texto curto para o card (1-2 frases)
 *     foto      -> caminho da imagem: "blog/imagens/nome.jpg"
 *                  deixe "" se nao tiver foto
 *     conteudo  -> HTML do artigo entre aspas duplas,
 *                  cada trecho separado por + (concatenacao)
 *
 *  COMO ADICIONAR A FOTO:
 *  --------------------------------
 *  - Coloque a imagem na pasta blog/imagens/
 *  - Tamanho recomendado: 1200 x 675 px
 *  - Escreva o caminho no campo foto: "blog/imagens/arquivo.jpg"
 *
 * =============================================================
 */

window.ARTIGOS = [

  {
    id: 1,
    titulo: "Como solicitar aposentadoria por tempo de contribuicao ao INSS",
    categoria: "Previdenciario",
    data: "10/01/2025",
    resumo: "Entenda os requisitos, documentos necessarios e os principais erros que levam ao indeferimento do beneficio.",
    foto: "blog/imagens/aposentadoria-inss.jpg",
    conteudo: "<p>A aposentadoria por tempo de contribuicao e um dos beneficios mais solicitados junto ao INSS, mas tambem um dos que mais sofrem indeferimentos por falta de documentacao adequada. Entender o processo pode evitar anos de espera desnecessaria.</p>" +
      "<h3>Quem tem direito?</h3>" +
      "<p>Para trabalhadores urbanos filiados ao RGPS ate a data da Reforma da Previdencia (13/11/2019), e possivel se aposentar com as regras de transicao previstas na EC 103/2019.</p>" +
      "<h3>Documentos necessarios</h3>" +
      "<ul>" +
      "<li>Documento de identidade com foto (RG ou CNH)</li>" +
      "<li>CPF</li>" +
      "<li>Carteira de Trabalho (todas as vias)</li>" +
      "<li>Carnes do INSS para autonomos</li>" +
      "<li>Comprovante de residencia atualizado</li>" +
      "<li>CNIS atualizado (extrato de contribuicoes)</li>" +
      "</ul>" +
      "<h3>Principais erros que levam ao indeferimento</h3>" +
      "<p>O INSS frequentemente nega beneficios por periodos de trabalho nao constantes no CNIS ou documentacao incompleta. Uma analise previa com advogada especializada pode identificar e corrigir essas falhas antes do requerimento.</p>" +
      "<h3>Quando acionar a Justica?</h3>" +
      "<p>Se o beneficio for indeferido administrativamente, e possivel recorrer judicialmente. A Dra. Amanda Reis possui experiencia em acoes previdenciarias e pode orientar o melhor caminho para seu caso.</p>"
  },

  {
    id: 2,
    titulo: "Assedio moral no trabalho: o que e, como provar e quais sao seus direitos",
    categoria: "Trabalhista",
    data: "18/01/2025",
    resumo: "Saiba identificar o assedio moral no ambiente de trabalho, como documentar e quais medidas juridicas estao disponiveis.",
    foto: "blog/imagens/assedio-moral.jpg",
    conteudo: "<p>O assedio moral no ambiente de trabalho e uma realidade enfrentada por muitos trabalhadores brasileiros. Caracterizado por condutas abusivas e repetitivas, ele pode causar serios danos a saude da vitima e gera direito a indenizacao.</p>" +
      "<h3>O que configura assedio moral?</h3>" +
      "<p>Para ser configurado, o assedio moral precisa ser repetitivo, intencional e lesivo a dignidade do trabalhador. Exemplos comuns:</p>" +
      "<ul>" +
      "<li>Humilhacoes publicas e criticas constantes sem fundamento</li>" +
      "<li>Exclusao deliberada de reunioes ou projetos</li>" +
      "<li>Sobrecarga de trabalho desproporcional</li>" +
      "<li>Ameacas veladas de demissao</li>" +
      "<li>Isolamento do colaborador pela equipe a pedido do gestor</li>" +
      "</ul>" +
      "<h3>Como documentar e provar</h3>" +
      "<p>A prova pode ser feita por mensagens, e-mails, testemunhas e laudos medicos. Quanto mais registros com data e descricao dos episodios, mais solida sera a acao judicial.</p>" +
      "<h3>Quais sao seus direitos?</h3>" +
      "<p>A vitima pode buscar indenizacao por dano moral e, dependendo do caso, rescisao indireta do contrato de trabalho com todas as verbas rescisorias.</p>"
  },

  {
    id: 3,
    titulo: "Guarda compartilhada: entenda como funciona na pratica",
    categoria: "Familia",
    data: "05/02/2025",
    resumo: "A guarda compartilhada e a regra no Brasil desde 2014, mas ainda gera muitas duvidas. Veja como ela funciona no dia a dia.",
    foto: "blog/imagens/guarda-compartilhada.jpg",
    conteudo: "<p>Desde a Lei 13.058/2014, a guarda compartilhada e a regra no Brasil, aplicada sempre que ambos os pais estiverem aptos a exercer o poder familiar.</p>" +
      "<h3>Guarda compartilhada nao e moradia alternada</h3>" +
      "<p>Na guarda compartilhada, as decisoes sobre a vida da crianca sao tomadas em conjunto pelos dois pais: escola, saude, religiao e viagens. A residencia principal costuma ser fixada em um dos lares.</p>" +
      "<h3>Quando pode ser afastada?</h3>" +
      "<p>O juiz pode afastar a guarda compartilhada em casos de violencia domestica, dependencia quimica grave ou situacao em que o compartilhamento seja prejudicial a crianca.</p>" +
      "<h3>Pensao alimenticia</h3>" +
      "<p>A guarda compartilhada nao elimina automaticamente a pensao alimenticia. Se houver diferenca de renda significativa entre os pais, o alimentante continuara pagando alimentos.</p>" +
      "<h3>Como formalizar?</h3>" +
      "<p>Com acordo entre os pais, a guarda pode ser formalizada em cartorio ou em juizo. Sem consenso, o juiz decide com base no melhor interesse da crianca.</p>"
  },

  {
    id: 4,
    titulo: "Crimes eleitorais: o que sao, quais as penalidades e como se defender",
    categoria: "Eleitoral",
    data: "09/04/2025",
    resumo: "Com as eleicoes municipais cada vez mais proximas, entender o que configura crime eleitoral e essencial para candidatos, cabos eleitorais e eleitores.",
    foto: "blog/imagens/crime-eleitoral-candidatura.jpg",
    conteudo: "<p>O direito eleitoral brasileiro e repleto de regras especificas que, quando violadas, podem gerar desde multas ate a cassacao do mandato ou registro de candidatura. Conhecer essas normas e fundamental para quem atua ou pretende atuar na politica.</p>" +
      "<h3>O que e considerado crime eleitoral?</h3>" +
      "<p>Os crimes eleitorais estao previstos principalmente no Codigo Eleitoral (Lei 4.737/1965) e legislacoes complementares. Os mais comuns sao:</p>" +
      "<ul>" +
      "<li>Compra de votos (captacao ilicita de sufragio) — art. 41-A da Lei 9.504/97</li>" +
      "<li>Propaganda eleitoral antecipada ou irregular</li>" +
      "<li>Uso da maquina publica em beneficio de candidato</li>" +
      "<li>Abuso de poder economico ou politico</li>" +
      "<li>Transporte ilegal de eleitores no dia da eleicao</li>" +
      "<li>Falsidade ideologica eleitoral</li>" +
      "</ul>" +
      "<h3>Quais as penalidades?</h3>" +
      "<p>As sancoes variam conforme a gravidade da conduta. Podem incluir multa, detenção ou reclusa, inelegibilidade por ate 8 anos e cassacao do registro ou diploma do candidato. Nos casos de abuso de poder, a acao pode tramitar na Justica Eleitoral mesmo apos a posse.</p>" +
      "<h3>Como o acusado pode se defender?</h3>" +
      "<p>A defesa em processos eleitorais exige agilidade: os prazos sao muito mais curtos do que na Justica comum. E essencial contar com advogada especializada em direito eleitoral desde o primeiro momento da notificacao ou investigacao. A Dra. Amanda Reis atua na defesa de candidatos, partidos e filiados em todas as fases do processo eleitoral.</p>"
  },

  {
    id: 5,
    titulo: "Divorcio e partilha de bens: tudo o que voce precisa saber antes de decidir",
    categoria: "Familia",
    data: "23/04/2025",
    resumo: "O fim de um casamento envolve decisoes que impactam o futuro financeiro e familiar de toda a familia. Entenda seus direitos antes de assinar qualquer documento.",
    foto: "blog/imagens/divorcio-partilha-bens.jpg",
    conteudo: "<p>O divorcio e um momento delicado que envolve muito mais do que a dissolucao do vinculo conjugal. A partilha de bens, a guarda dos filhos, os alimentos e a questao do nome sao temas que precisam ser tratados com cuidado juridico e emocional.</p>" +
      "<h3>Divorcio consensual x litigioso</h3>" +
      "<p>No divorcio consensual, ambos os conjuges concordam com os termos da separacao. Sem filhos menores ou incapazes, e possivel fazer diretamente em cartorio, com mais rapidez e menos custo. Ja o divorcio litigioso ocorre quando ha conflito sobre guarda, alimentos ou partilha e precisa ser resolvido pela Justica.</p>" +
      "<h3>Como funciona a partilha de bens?</h3>" +
      "<p>O regime de bens escolhido no casamento define o que sera partilhado:</p>" +
      "<ul>" +
      "<li><strong>Comunhao parcial</strong> (regime padrao): dividem-se os bens adquiridos durante o casamento</li>" +
      "<li><strong>Comunhao universal</strong>: divide-se praticamente tudo, inclusive bens anteriores ao casamento</li>" +
      "<li><strong>Separacao de bens</strong>: cada conjuge fica com o que e seu, mas pode haver excecoes</li>" +
      "<li><strong>Participacao final nos aquestos</strong>: regime intermediario, menos comum</li>" +
      "</ul>" +
      "<h3>E os bens que estao no nome de apenas um dos conjuges?</h3>" +
      "<p>No regime de comunhao parcial, bens adquiridos durante o casamento sao de ambos, mesmo que estejam registrados apenas em um nome. Por isso, e importante fazer um levantamento completo antes de qualquer acordo.</p>" +
      "<h3>Por que ter acompanhamento juridico?</h3>" +
      "<p>Acordos feitos sem orientacao profissional frequentemente prejudicam uma das partes — especialmente quando ha imoveis, investimentos, dividas ou participacao em empresas envolvidos. A Dra. Amanda Reis orienta e representa clientes em todas as etapas do divorcio, garantindo que seus direitos sejam respeitados.</p>"
  },

  {
    id: 6,
    titulo: "Rescisao indireta: quando e possivel pedir demissao e receber como se fosse demitido",
    categoria: "Trabalhista",
    data: "30/04/2025",
    resumo: "Poucas pessoas conhecem esse direito, mas ele existe: o trabalhador pode romper o contrato por culpa do empregador e ainda receber todas as verbas rescisorias.",
    foto: "blog/imagens/rescisao-contrato-trabalho.jpg",
    conteudo: "<p>A rescisao indireta, prevista no art. 483 da CLT, e o direito do empregado de encerrar o contrato de trabalho quando o empregador descumpre suas obrigacoes legais ou contratuais — e ainda receber como se tivesse sido demitido sem justa causa.</p>" +
      "<h3>O que pode gerar rescisao indireta?</h3>" +
      "<ul>" +
      "<li>Nao pagamento de salarios ou beneficios</li>" +
      "<li>Assedio moral ou tratamento degradante</li>" +
      "<li>Exigencia de servicos superiores as forcas do empregado</li>" +
      "<li>Perigo manifesto de mal consideravel (risco a saude ou seguranca)</li>" +
      "<li>Descumprimento das obrigacoes do contrato pelo empregador</li>" +
      "<li>Reducao unilateral do salario ou mudanca das condicoes de trabalho</li>" +
      "</ul>" +
      "<h3>O que o trabalhador recebe?</h3>" +
      "<p>Na rescisao indireta, o empregado tem direito a todas as verbas rescisorias de uma demissao sem justa causa: saldo de salario, aviso previo indenizado, 13o proporcional, ferias proporcionais + 1/3, multa de 40% sobre o FGTS e saque do FGTS, alem do seguro-desemprego.</p>" +
      "<h3>Como acionar esse direito?</h3>" +
      "<p>A rescisao indireta deve ser pleiteada na Justica do Trabalho. E fundamental nao pedir demissao antes de ajuizar a acao — a ordem dos atos importa juridicamente. A orientacao de uma advogada trabalhista antes de qualquer movimento e indispensavel para nao perder direitos. Entre em contato com o escritorio da Dra. Amanda Reis para uma avaliacao do seu caso.</p>"
  },

  {
    id: 7,
    titulo: "Aposentadoria por invalidez: quem tem direito e como requerer ao INSS",
    categoria: "Previdenciario",
    data: "07/05/2025",
    resumo: "A aposentadoria por invalidez garante renda ao trabalhador que fica permanentemente incapaz de exercer qualquer atividade. Saiba como solicitar e evitar indeferimentos.",
    foto: "blog/imagens/aposentadoria-invalidez.png",
    conteudo: "<p>A aposentadoria por invalidez, atualmente denominada <strong>aposentadoria por incapacidade permanente</strong> apos a Reforma da Previdencia (EC 103/2019), e concedida ao segurado que se torna total e definitivamente incapaz para o trabalho.</p>" +
      "<h3>Quem tem direito?</h3>" +
      "<p>O trabalhador precisa estar em dia com as contribuicoes ao INSS e comprovar, por pericia medica federal, que a incapacidade e permanente e insuscetivel de reabilitacao para qualquer atividade laborativa. Em geral, exige-se 12 meses de carencia — exceto nos casos de acidente de trabalho ou doencas listadas em portaria especifica, que dispensam carencia.</p>" +
      "<h3>Qual o valor do beneficio?</h3>" +
      "<p>Pela regra atual, o beneficio corresponde a <strong>60% da media dos salarios de contribuicao</strong>, acrescido de 2% por ano de contribuicao que exceder 20 anos para homens e 15 anos para mulheres. Segurados que necessitam de assistencia permanente de terceiros recebem adicional de 25%.</p>" +
      "<h3>Documentos essenciais</h3>" +
      "<ul>" +
      "<li>Laudos, exames e historico medico atualizados</li>" +
      "<li>Carteira de Trabalho e CNIS</li>" +
      "<li>Documento de identidade e CPF</li>" +
      "<li>Relatorio do medico assistente detalhando o diagnostico e o prognostico</li>" +
      "</ul>" +
      "<h3>O que fazer em caso de indeferimento?</h3>" +
      "<p>O INSS pode negar o beneficio alegando capacidade residual ou carencia insuficiente. Nesses casos, e possivel recorrer administrativamente ou ajuizar acao na Justica Federal. A Dra. Amanda Reis atua em casos previdenciarios e pode avaliar se o indeferimento foi correto ou se ha fundamento para recurso ou acao judicial.</p>"
  },

  {
    id: 8,
    titulo: "Alienacao parental: como identificar, provar e proteger seu filho",
    categoria: "Familia",
    data: "14/05/2025",
    resumo: "A alienacao parental e uma forma de violencia psicologica contra a crianca e contra o genitor afastado. Entenda o que diz a lei e como agir juridicamente.",
    foto: "blog/imagens/alienacao-parental.png",
    conteudo: "<p>A alienacao parental ocorre quando um dos genitores — ou qualquer pessoa que tenha a guarda da crianca — interfere na relacao da crianca com o outro genitor, prejudicando o vinculo afetivo de forma deliberada. No Brasil, o tema e regulado pela <strong>Lei 12.318/2010</strong>.</p>" +
      "<h3>O que caracteriza alienacao parental?</h3>" +
      "<p>A lei lista exemplos de condutas que configuram alienacao parental:</p>" +
      "<ul>" +
      "<li>Dificultar o contato da crianca com o outro genitor sem justificativa</li>" +
      "<li>Apresentar falsa denuncia de abuso para obstar a convivencia</li>" +
      "<li>Mudar de domicilio sem comunicacao previa para dificultar o regime de visitas</li>" +
      "<li>Monitorar a comunicacao da crianca com o outro genitor</li>" +
      "<li>Fazer a crianca se sentir culpada por gostar do outro genitor</li>" +
      "</ul>" +
      "<h3>Quais as consequencias juridicas?</h3>" +
      "<p>O juiz pode, a qualquer tempo, determinar medidas como advertencia ao alienador, ampliacao do regime de convivencia do genitor prejudicado, fixacao de multa, acompanhamento psicologico obrigatorio e, em casos graves, alteracao da guarda ou suspensao da autoridade parental.</p>" +
      "<h3>Como provar?</h3>" +
      "<p>A prova pode ser feita por laudos psicologicos, depoimentos de testemunhas, prints de mensagens, registros de descumprimento de visitas e relatos da propria crianca colhidos por profissional habilitado. Quanto antes se documentar as situacoes, melhor para a defesa dos direitos da crianca e do genitor prejudicado.</p>" +
      "<h3>Como agir?</h3>" +
      "<p>Se voce suspeita de alienacao parental, procure orientacao juridica imediatamente. A Dra. Amanda Reis atua em casos de guarda, visitas e alienacao parental, oferecendo suporte tecnico e humanizado para proteger o melhor interesse da crianca.</p>"
  },

  {
    id: 9,
    titulo: "Candidatura laranja: o que e, quais os riscos e como o TSE fiscaliza",
    categoria: "Eleitoral",
    data: "21/05/2025",
    resumo: "A candidatura laranja e considerada fraude eleitoral e pode gerar cassacao, multa e inelegibilidade. Entenda como o tema e tratado pela Justica Eleitoral.",
    foto: "blog/imagens/candidatura-laranja.png",
    conteudo: "<p>A chamada <strong>candidatura laranja</strong> e uma pratica fraudulenta em que partidos lancam candidatos — geralmente mulheres — sem real intencao de campanha, apenas para cumprir a cota de genero exigida pela legislacao eleitoral. O tema ganhou destaque apos o TSE endurecer a fiscalizacao nos ultimos ciclos eleitorais.</p>" +
      "<h3>O que diz a lei?</h3>" +
      "<p>A Lei 9.504/97 determina que cada partido reserve no <strong>minimo 30% das candidaturas para mulheres</strong>. A candidatura laranja surge quando esse percentual e preenchido de forma ficticia, sem que a candidata participe efetivamente da campanha ou receba recursos do fundo partidario.</p>" +
      "<h3>Quais as consequencias?</h3>" +
      "<p>O TSE e os TREs podem:</p>" +
      "<ul>" +
      "<li>Cassar o registro de todos os candidatos do partido na circunscricao</li>" +
      "<li>Determinar a devolucao do fundo eleitoral recebido</li>" +
      "<li>Responsabilizar dirigentes partidarios por abuso de poder</li>" +
      "<li>Aplicar multas e gerar inelegibilidade futura</li>" +
      "</ul>" +
      "<h3>Como o TSE identifica?</h3>" +
      "<p>A Justica Eleitoral cruza dados de prestacao de contas, movimentacao financeira das candidatas, tempo de propaganda e presenca em eventos. Candidatas que nao receberam recursos, nao fizeram campanha e tiveram votacao zerada ou insignificante entram no radar da fiscalizacao automaticamente.</p>" +
      "<h3>E quem foi candidata sem saber que era laranja?</h3>" +
      "<p>Casos existem em que pessoas sao incluidas em chapas sem pleno conhecimento das implicacoes. Mesmo assim, o risco juridico existe. Se voce se encontra nessa situacao ou foi notificada pela Justica Eleitoral, e essencial buscar orientacao especializada com urgencia. A Dra. Amanda Reis atua na defesa em processos eleitorais em todas as instancias.</p>"
  },

  {
    id: 10,
    titulo: "Auxilio-doenca: quando o INSS e obrigado a pagar e como evitar o indeferimento",
    categoria: "Previdenciario",
    data: "28/05/2025",
    resumo: "O auxilio-doenca e um dos beneficios mais negados pelo INSS. Entenda os requisitos, como se preparar para a pericia e o que fazer se for indeferido.",
    foto: "blog/imagens/auxilio-doenca.png",
    conteudo: "<p>O auxilio-doenca — atualmente chamado de <strong>beneficio por incapacidade temporaria</strong> apos a Reforma da Previdencia — e devido ao segurado que fica temporariamente incapaz de trabalhar por motivo de doenca ou acidente. Apesar de ser um direito claro, o indeferimento e um dos mais frequentes na pratica do INSS.</p>" +
      "<h3>Quem tem direito?</h3>" +
      "<p>Para receber o beneficio, o segurado precisa cumprir tres requisitos basicos: estar em dia com as contribuicoes ao INSS, ter cumprido a carencia de 12 meses (exceto nos casos de acidente ou doencas listadas em portaria que dispensam carencia) e comprovar a incapacidade por pericia medica federal.</p>" +
      "<h3>Como e feita a pericia?</h3>" +
      "<p>A pericia e realizada por medico do proprio INSS. O segurado deve levar todos os laudos, exames e relatorios medicos atualizados, com descricao clara do diagnostico (CID), evolucao da doenca e estimativa de afastamento. Documentacao incompleta e a principal causa de indeferimento.</p>" +
      "<h3>E se o beneficio for indeferido ou cortado?</h3>" +
      "<p>E possivel recorrer administrativamente pelo portal Meu INSS ou ajuizar acao na Justica Federal. Em muitos casos, a pericia judicial reverte o resultado da pericia administrativa. A Dra. Amanda Reis atua em recursos e acoes previdenciarias para garantir o beneficio a quem tem direito.</p>"
  },

  {
    id: 11,
    titulo: "Horas extras nao pagas: como calcular, provar e cobrar na Justica do Trabalho",
    categoria: "Trabalhista",
    data: "04/06/2025",
    resumo: "Muitos trabalhadores fazem horas extras sem receber o adicional correto. Saiba como calcular o valor devido, quais provas reunir e como acionar a Justica.",
    foto: "blog/imagens/horas-extras.png",
    conteudo: "<p>A nao remuneracao de horas extras e uma das irregularidades trabalhistas mais comuns no Brasil — e tambem uma das mais cobradas na Justica do Trabalho. O trabalhador que ficou sem receber pode buscar esses valores retroativamente por ate dois anos apos o fim do contrato.</p>" +
      "<h3>O que sao horas extras?</h3>" +
      "<p>E toda hora trabalhada alem da jornada contratual ou do limite legal de 8 horas diarias e 44 horas semanais. O adicional minimo e de <strong>50% sobre o valor da hora normal</strong>, podendo ser maior se o contrato ou a convencao coletiva prever.</p>" +
      "<h3>Como calcular?</h3>" +
      "<p>Divida o salario mensal por 220 (horas mensais padrao) para obter o valor da hora normal. Multiplique por 1,5 (ou pelo percentual cabivel) para obter o valor da hora extra. Multiplique pelo numero de horas nao pagas e chegara ao total devido — acrescido de reflexos em ferias, 13o, FGTS e descanso semanal remunerado.</p>" +
      "<h3>Como provar?</h3>" +
      "<p>Cartoes de ponto, e-mails fora do horario, mensagens de WhatsApp, registros de acesso ao sistema e testemunhas sao as principais formas de prova. Se o empregador nao tiver controle de jornada (obrigatorio para empresas com mais de 20 empregados), a jornada alegada pelo trabalhador pode ser presumida verdadeira.</p>" +
      "<h3>Como cobrar?</h3>" +
      "<p>A acao deve ser ajuizada na Vara do Trabalho da cidade onde o empregado prestou servicos. O prazo e de ate 2 anos apos o fim do contrato, com direito de cobrar os ultimos 5 anos do periodo trabalhado. A Dra. Amanda Reis pode avaliar seu caso e estimar os valores a receber antes mesmo de ajuizar a acao.</p>"
  },

  {
    id: 12,
    titulo: "Uniao estavel: direitos, reconhecimento e diferencas em relacao ao casamento",
    categoria: "Familia",
    data: "11/06/2025",
    resumo: "A uniao estavel garante direitos semelhantes ao casamento, mas existem diferencas importantes. Entenda como reconhecer, comprovar e proteger essa relacao juridicamente.",
    foto: "blog/imagens/uniao-estavel.png",
    conteudo: "<p>A uniao estavel e reconhecida pela Constituicao Federal como entidade familiar e garante uma serie de direitos ao casal — mas ainda existem diferencas relevantes em relacao ao casamento civil que todo companheiro precisa conhecer.</p>" +
      "<h3>O que caracteriza uniao estavel?</h3>" +
      "<p>Segundo o Codigo Civil, a uniao estavel e a convivencia publica, continua e duradoura entre duas pessoas, com o objetivo de constituir familia. Nao ha prazo minimo definido em lei — o que importa e a intencao do casal e as circunstancias da relacao.</p>" +
      "<h3>Quais os principais direitos?</h3>" +
      "<ul>" +
      "<li>Direito a heranca (com algumas diferencas em relacao ao casamento, dependendo do regime de bens)</li>" +
      "<li>Direito a partilha dos bens adquiridos durante a uniao (regime padrao: comunhao parcial)</li>" +
      "<li>Direito a alimentos em caso de dissolucao</li>" +
      "<li>Inclusao como dependente em plano de saude e previdencia</li>" +
      "<li>Direito a pensao por morte junto ao INSS</li>" +
      "</ul>" +
      "<h3>Como comprovar a uniao estavel?</h3>" +
      "<p>A prova pode ser feita por contrato de uniao estavel lavrado em cartorio, declaracao de imposto de renda com dependente, contas conjuntas, correspondencias no mesmo endereco e testemunhas. O contrato em cartorio e a forma mais segura de formalizar a relacao e definir o regime de bens.</p>" +
      "<h3>Por que formalizar?</h3>" +
      "<p>Sem formalizacao, eventuais conflitos sobre heranca, partilha e alimentos precisam ser resolvidos na Justica, com mais custo e incerteza. A Dra. Amanda Reis orienta casais na elaboracao de contratos de uniao estavel e na defesa de direitos em caso de dissolucao.</p>"
  },

  {
    id: 13,
    titulo: "Propaganda eleitoral antecipada: o que e permitido e o que pode gerar multa ou cassacao",
    categoria: "Eleitoral",
    data: "18/06/2025",
    resumo: "Com as eleicoes de 2026 no radar, candidatos e partidos ja precisam estar atentos: propaganda antecipada e uma das infrações eleitorais mais comuns e pode custar caro.",
    foto: "blog/imagens/propaganda-eleitoral-antecipada.png",
    conteudo: "<p>A propaganda eleitoral no Brasil so pode ser feita a partir de <strong>15 de agosto do ano eleitoral</strong>, conforme o art. 36 da Lei 9.504/97. Antes disso, qualquer ato que configure pedido explicito de voto ou promova candidatura de forma vedada pode ser enquadrado como propaganda eleitoral antecipada.</p>" +
      "<h3>O que e permitido antes do periodo eleitoral?</h3>" +
      "<p>A lei permite manifestacoes de filiacao partidaria, mencao a possiveis candidaturas de forma nao ostensiva, participacao em eventos publicos com finalidade nao eleitoral e publicacao de realizacoes de mandatos em exercicio — desde que sem pedido de voto.</p>" +
      "<h3>O que e vedado?</h3>" +
      "<ul>" +
      "<li>Pedido explicito de voto antes do periodo permitido</li>" +
      "<li>Distribuicao de brindes, camisetas ou material com nome e foto do candidato</li>" +
      "<li>Uso de outdoors, carros de som ou panfletagem com fins eleitorais</li>" +
      "<li>Impulsionamento pago de publicacoes em redes sociais com cunho eleitoral</li>" +
      "<li>Eventos patrocinados por candidatos com distribuicao de beneficios</li>" +
      "</ul>" +
      "<h3>Quais as consequencias?</h3>" +
      "<p>A propaganda antecipada pode gerar multa de R$ 5.000 a R$ 25.000 por irregularidade, alem de representacao perante a Justica Eleitoral. Em casos graves envolvendo abuso de poder economico, pode resultar em inelegibilidade ou cassacao do registro de candidatura.</p>" +
      "<h3>Como se proteger?</h3>" +
      "<p>Candidatos e pre-candidatos devem submeter suas acoes de comunicacao a analise juridica antes de publicar ou distribuir qualquer material. A Dra. Amanda Reis assessora candidatos e partidos em compliance eleitoral, evitando infrações que possam comprometer a candidatura.</p>"
  },

  {
    id: 14,
    titulo: "Pensao por morte do INSS: quem tem direito e como solicitar o beneficio",
    categoria: "Previdenciario",
    data: "29/06/2026",
    resumo: "A pensao por morte garante renda aos dependentes do segurado falecido, mas as regras de calculo e duracao mudaram apos a Reforma da Previdencia. Saiba quem tem direito e como evitar o indeferimento.",
    foto: "blog/imagens/pensao-por-morte-inss.jpg",
    conteudo: "<p>A pensao por morte e o beneficio pago aos dependentes do segurado do INSS que falece, esteja ele aposentado ou em atividade. Apos a Reforma da Previdencia (EC 103/2019), o calculo do valor e o tempo de duracao do beneficio mudaram, o que ainda gera muitas duvidas entre as familias.</p>" +
      "<h3>Quem sao os dependentes?</h3>" +
      "<p>A lei divide os dependentes em classes, sendo que a existencia de dependentes de uma classe exclui as demais:</p>" +
      "<ul>" +
      "<li>Conjuge ou companheiro(a), inclusive em uniao estavel</li>" +
      "<li>Filhos menores de 21 anos ou invalidos</li>" +
      "<li>Pais, quando comprovada a dependencia economica</li>" +
      "<li>Irmaos menores de 21 anos ou invalidos, na ausencia dos anteriores</li>" +
      "</ul>" +
      "<h3>Como e calculado o valor?</h3>" +
      "<p>Desde a reforma, a pensao corresponde a <strong>50% do valor da aposentadoria do segurado, acrescido de 10% por dependente habilitado</strong>, ate o limite de 100% para cinco ou mais dependentes. Para conjuges e companheiros, a duracao do beneficio varia conforme a idade na data do obito e o tempo de uniao ou casamento.</p>" +
      "<h3>Documentos necessarios</h3>" +
      "<ul>" +
      "<li>Certidao de obito</li>" +
      "<li>Documentos pessoais do segurado e dos dependentes</li>" +
      "<li>Certidao de casamento ou comprovantes de uniao estavel</li>" +
      "<li>CNIS do segurado falecido</li>" +
      "</ul>" +
      "<h3>O que fazer em caso de indeferimento?</h3>" +
      "<p>O INSS costuma negar o beneficio quando a uniao estavel nao esta formalizada ou quando faltam provas da dependencia economica. Nesses casos, e possivel recorrer administrativamente ou ajuizar acao na Justica Federal. A Dra. Amanda Reis orienta familias na solicitacao e na defesa judicial da pensao por morte.</p>"
  },

  {
    id: 15,
    titulo: "Demissao por justa causa: quando e valida e como o trabalhador pode se defender",
    categoria: "Trabalhista",
    data: "06/07/2026",
    resumo: "A demissao por justa causa retira diversos direitos do trabalhador e so pode ser aplicada em hipoteses previstas em lei. Entenda os motivos validos e como contestar uma justa causa aplicada de forma indevida.",
    foto: "blog/imagens/justa-causa-trabalho.jpg",
    conteudo: "<p>A demissao por justa causa e a penalidade mais grave prevista na CLT para o empregado e so pode ser aplicada em hipoteses taxativamente listadas em lei. Aplicada de forma indevida, ela pode e deve ser contestada na Justica do Trabalho.</p>" +
      "<h3>Quais sao os motivos previstos em lei?</h3>" +
      "<p>O art. 482 da CLT lista as hipoteses de justa causa, entre elas:</p>" +
      "<ul>" +
      "<li>Improbidade (desonestidade, furto, fraude)</li>" +
      "<li>Incontinencia de conduta ou mau procedimento</li>" +
      "<li>Desidia no desempenho das funcoes</li>" +
      "<li>Embriaguez habitual ou em servico</li>" +
      "<li>Indisciplina ou insubordinacao</li>" +
      "<li>Abandono de emprego</li>" +
      "<li>Ato lesivo a honra ou a boa fama praticado contra o empregador ou colegas</li>" +
      "</ul>" +
      "<h3>O que o trabalhador perde com a justa causa?</h3>" +
      "<p>Ao contrario da demissao sem justa causa, o empregado demitido por justa causa nao recebe aviso previo, 13o proporcional, ferias proporcionais, multa de 40% do FGTS, nem tem acesso ao saque do FGTS ou ao seguro-desemprego. Mantem apenas o saldo de salario e as ferias vencidas, se houver.</p>" +
      "<h3>Como contestar uma justa causa indevida?</h3>" +
      "<p>Cabe ao empregador provar a falta grave cometida pelo empregado, com testemunhas e documentos que comprovem a conduta e sua gravidade. Quando a justa causa e aplicada sem provas solidas ou de forma desproporcional, e possivel ajuizar acao trabalhista para reverte-la em demissao sem justa causa, com direito a todas as verbas rescisorias.</p>" +
      "<h3>Como agir?</h3>" +
      "<p>Se voce foi demitido por justa causa e acredita que a penalidade foi aplicada de forma injusta, procure orientacao juridica o quanto antes. A Dra. Amanda Reis avalia o caso e atua na reversao judicial de justas causas aplicadas indevidamente.</p>"
  },

  {
    id: 16,
    titulo: "Pensao alimenticia: como e definido o valor e o que fazer em caso de atraso",
    categoria: "Familia",
    data: "13/07/2026",
    resumo: "A pensao alimenticia e um direito da crianca e um dever legal dos pais. Entenda como o valor e calculado e quais medidas podem ser tomadas quando o pagamento atrasa.",
    foto: "blog/imagens/pensao-alimenticia.jpg",
    conteudo: "<p>A pensao alimenticia e o valor destinado a garantir as necessidades basicas de quem nao pode prove-las sozinho, geralmente filhos menores, mas tambem pode ser devida entre ex-conjuges ou companheiros em determinadas situacoes.</p>" +
      "<h3>Como e definido o valor?</h3>" +
      "<p>Nao ha um percentual fixo em lei. O juiz considera o chamado <strong>trinomio necessidade-possibilidade-proporcionalidade</strong>: as necessidades de quem recebe, a capacidade financeira de quem paga e a proporcionalidade entre os dois. Na pratica, os valores costumam variar entre 20% e 30% dos rendimentos do alimentante quando ha vinculo empregaticio formal.</p>" +
      "<h3>O que fazer em caso de atraso no pagamento?</h3>" +
      "<p>O nao pagamento da pensao alimenticia pode ser cobrado por meio de execucao de alimentos. Duas vias sao possiveis:</p>" +
      "<ul>" +
      "<li>Execucao com possibilidade de prisao civil do devedor, para as tres ultimas parcelas vencidas</li>" +
      "<li>Execucao por penhora de bens e valores, para debitos mais antigos</li>" +
      "</ul>" +
      "<p>Tambem e possivel solicitar o protesto do devedor e a inclusao do nome em cadastros de inadimplentes.</p>" +
      "<h3>Ate quando dura a obrigacao?</h3>" +
      "<p>Em regra, a pensao alimenticia e devida ate os 18 anos do filho, podendo se estender ate os 24 anos se ele estiver cursando ensino superior e comprovar a necessidade de continuar recebendo o auxilio.</p>" +
      "<h3>Como agir?</h3>" +
      "<p>Seja para fixar, revisar ou cobrar uma pensao alimenticia em atraso, o acompanhamento juridico evita perda de prazos e garante que o valor seja compativel com as necessidades reais da crianca. A Dra. Amanda Reis atua na fixacao, revisao e execucao de pensao alimenticia.</p>"
  },

  {
    id: 17,
    titulo: "Registro de candidatura nas Eleicoes 2026: prazos, documentos e motivos de indeferimento",
    categoria: "Eleitoral",
    data: "29/07/2026",
    resumo: "Com as convencoes partidarias em andamento e o registro de candidaturas se encerrando em 15 de agosto, veja os documentos exigidos, os prazos oficiais e os erros que mais levam ao indeferimento.",
    foto: "blog/imagens/registro-candidatura.png",
    conteudo: "<p>Com as Eleicoes Gerais de 2026 marcadas para 4 de outubro, o calendario eleitoral ja esta em andamento e o prazo para o registro de candidaturas se aproxima. Entender os documentos exigidos e os prazos evita que uma candidatura seja barrada antes mesmo do inicio da campanha.</p>" +
      "<h3>Quem precisa se registrar</h3>" +
      "<p>Todo cidadao escolhido em convencao partidaria para concorrer a presidente, governador, senador, deputado federal ou deputado estadual/distrital precisa ter sua candidatura formalmente registrada na Justica Eleitoral, ainda que ja tenha disputado eleicoes anteriores.</p>" +
      "<h3>Documentos necessarios</h3>" +
      "<ul>" +
      "<li>Copia da ata da convencao partidaria</li>" +
      "<li>Certidao de quitacao eleitoral</li>" +
      "<li>Certidoes criminais (estadual e federal)</li>" +
      "<li>Declaracao de bens</li>" +
      "<li>Comprovante de filiacao partidaria e de domicilio eleitoral</li>" +
      "<li>Fotografia recente no padrao exigido pelo TSE</li>" +
      "<li>Proposta de governo ou plano de trabalho, quando exigida pelo cargo</li>" +
      "</ul>" +
      "<h3>Prazos do calendario eleitoral 2026</h3>" +
      "<ul>" +
      "<li><strong>20/07 a 05/08:</strong> periodo de convencoes partidarias para escolha de candidatos e coligacoes</li>" +
      "<li><strong>15/08:</strong> ultimo dia para o registro das candidaturas na Justica Eleitoral</li>" +
      "<li><strong>16/08:</strong> inicio oficial da propaganda eleitoral</li>" +
      "<li><strong>04/10:</strong> primeiro turno das eleicoes (segundo turno em 25/10, se necessario)</li>" +
      "</ul>" +
      "<h3>Motivos mais comuns de indeferimento</h3>" +
      "<p>A Justica Eleitoral pode negar o registro por documentacao incompleta, pendencias na prestacao de contas de campanhas anteriores, condenacoes que geram inelegibilidade (Lei da Ficha Limpa) ou divergencias entre os dados declarados e os registros oficiais. Muitos casos poderiam ser evitados com uma analise juridica previa.</p>" +
      "<h3>Como recorrer em caso de indeferimento</h3>" +
      "<p>Se o registro for indeferido, o candidato pode recorrer ao Tribunal Regional Eleitoral e, em ultima instancia, ao Tribunal Superior Eleitoral. Os prazos recursais sao curtos, por isso a atuacao rapida de uma advogada especializada e essencial para nao perder o direito de concorrer.</p>" +
      "<p>A Dra. Amanda Reis assessora candidatos, partidos e coligacoes durante todo o processo de registro de candidatura, da conferencia documental ate a eventual defesa em recursos, reduzindo o risco de indeferimento nas Eleicoes 2026.</p>"
  },

  {
    id: 18,
    titulo: "Revisão da vida toda: o que é e quem ainda pode pedir",
    categoria: "Previdenciario",
    data: "12/08/2026",
    resumo: "Entenda o que é a revisão da vida toda, quem tem direito e como solicitar o recálculo do benefício previdenciário de forma segura.",
    foto: "blog/imagens/revisao-da-vida-toda-o-que-e-e-quem-ainda-pode-pedir.jpg",
    conteudo: "<p>A “revisão da vida toda” tem sido pauta frequente nos tribunais e na mídia, pois permite recalcular o benefício previdenciário considerando todas as contribuições do segurado, inclusive as anteriores a 1994. Essa possibilidade surge da interpretação do Supremo Tribunal Federal sobre a Constituição, que garante o direito ao cálculo mais favorável ao segurado.</p><h3>O que é a revisão da vida toda?</h3><p>Trata‑se da revisão do cálculo do benefício de aposentadoria ou de pensão por morte, de modo que o INSS inclua no salário de benefício (SB) as remunerações recebidas antes da Lei Complementar n.º 109/2001, quando estas eram mais altas que as posteriores. O objetivo é aplicar a média salarial mais vantajosa, respeitando o teto máximo do regime.</p><h3>Quem ainda pode pedir?</h3><p>A decisão do STF não tem prazo de validade determinado, mas o prazo prescricional para entrar com a ação continua sendo de 10 anos a partir da data em que o benefício foi concedido ou revisado. Assim, ainda podem requerer a revisão:</p><ul><li>Segurados que se aposentaram antes da reforma da previdência (EC 103/2019) e que tiveram salários superiores antes de 1994;</li><li>Aposentados que já tiveram a “revisão de cálculo” negada pelo INSS, mas que ainda estejam dentro do prazo de 10 anos;</li><li>Beneficiários de pensão por morte que receberam o benefício calculado apenas com base nas contribuições posteriores a 1994.</li></ul><h3>Como solicitar a revisão?</h3><p>O pedido pode ser iniciado diretamente no INSS, por meio do Meu INSS, ou por meio de ação judicial. É recomendável reunir documentos que comprovem as remunerações anteriores, como contracheques, extratos bancários, declarações de imposto de renda e o CNIS completo. Caso o INSS negue o pedido, a via judicial pode ser utilizada.</p><h3>Principais documentos necessários</h3><ul><li>Identidade com foto (RG ou CNH) e CPF;</li><li>Carteira de Trabalho com todas as anotações de salário;</li><li>Extratos de contribuições (CNIS) atualizados;</li><li>Comprovantes de renda anteriores a 1994 (holerites, recibos, declarações de IR);</li><li>Comprovante de residência.</li></ul><h3>Riscos de indeferimento</h3><p>O INSS costuma negar a revisão quando não há prova documental suficiente das remunerações antigas ou quando o cálculo já considerou a média mais alta possível. A falta de atualização do CNIS também pode gerar divergências.</p><p>Para avaliar a viabilidade da revisão, analisar a documentação e calcular o possível ganho, a orientação de um advogado especializado é essencial.</p><p>A Dra. Amanda Reis está à disposição para esclarecer dúvidas, analisar seu caso e conduzir a revisão da vida toda de forma segura e eficiente.</p>"
  },

  {
    id: 19,
    titulo: "Acidente de trabalho: direitos, estabilidade e responsabilidade da empresa",
    categoria: "Trabalhista",
    data: "19/08/2026",
    resumo: "Entenda os direitos do trabalhador acidentado, a estabilidade no emprego e as obrigações da empresa em caso de acidente de trabalho.",
    foto: "blog/imagens/acidente-de-trabalho-direitos-estabilidade-e.jpg",
    conteudo: "<p>Acidente de trabalho é situação inesperada que ocorre no exercício das atividades laborais, provocando lesão corporal ou perturbação funcional ao trabalhador. Quando isso acontece, o empregado passa a ter direitos específicos, a empresa assume responsabilidades e a legislação garante estabilidade provisória para a manutenção do vínculo.</p><h3>Direitos básicos do trabalhador acidentado</h3><p>O trabalhador tem direito ao auxílio‑acidente ou à aposentadoria por invalidez, conforme a gravidade da lesão, além de assistência médica integral e reabilitação. Os gastos com tratamento, medicamentos, exames e órteses são de responsabilidade do empregador ou do INSS, dependendo da situação. Também é assegurado o pagamento do salário‑maternidade ou do salário‑integral durante o afastamento, conforme a CLT e a legislação previdenciária.</p><h3>Estabilidade no emprego</h3><p>Após o acidente, o empregado que recebeu o auxílio‑doença por motivo de acidente de trabalho tem garantia de manutenção do contrato por, no mínimo, 12 meses após a cessação do benefício. Essa estabilidade impede a demissão sem justa causa durante esse período, exceto em caso de falta grave comprovada ou acordo entre as partes.</p><h3>Responsabilidade da empresa</h3><p>A empresa deve comunicar o acidente à Previdência Social em até 24 horas, por meio da Comunicação de Acidente de Trabalho (CAT). O não cumprimento pode gerar multa administrativa e responsabilização civil. Além disso, o empregador deve garantir as condições de segurança previstas nas normas regulamentadoras (NRs) e providenciar equipamentos de proteção individual (EPIs). Caso haja culpa da empresa na ocorrência, o trabalhador pode pleitear indenização por danos morais e materiais.</p><h3>Procedimentos recomendados ao trabalhador</h3><p>Ao sofrer um acidente, o empregado deve:</p><ul><li>Buscar atendimento médico imediato e solicitar a emissão da CAT;</li><li>Comunicar o empregador por escrito, guardando cópias;</li><li>Manter todos os documentos médicos, exames e receitas;</li><li>Acompanhar o andamento do benefício junto ao INSS.</li></ul><h3>Quando a orientação de um advogado é essencial</h3><p>Mesmo com a legislação clara, a análise de cada caso pode revelar particularidades que influenciam a concessão de benefícios ou a necessidade de ação judicial. A Dra. Amanda Reis, especializada em Direito do Trabalho, está pronta para orientar e atuar em situações de acidente de trabalho, garantindo que seus direitos sejam plenamente respeitados.</p>"
  },

  {
    id: 20,
    titulo: "Inventário e partilha de bens: como funciona após o falecimento",
    categoria: "Familia",
    data: "26/08/2026",
    resumo: "Entenda as etapas, documentos e cuidados essenciais para realizar o inventário e a partilha de bens de forma segura e eficiente.",
    foto: "blog/imagens/inventario-e-partilha-de-bens-como-funciona-apos-o.jpg",
    conteudo: "<p>O falecimento de um ente querido gera diversas questões práticas, entre elas a necessidade de fazer o inventário e a partilha dos bens deixados. Esse procedimento legal tem o objetivo de regularizar a transmissão patrimonial aos herdeiros, observando as regras previstas no direito de família e evitando futuros litígios.</p><h3>Quando se inicia o inventário?</h3><p>O prazo para dar início ao inventário começa a contar a partir da data do óbito. Embora a lei não estabeleça um prazo rígido, recomenda‑se que o procedimento seja iniciado dentro de 60 dias, evitando multas e complicações com a Receita Federal.</p><h3>Quem pode requerer o inventário?</h3><p>Podem requerer o inventário o cônjuge, o companheiro, os filhos, os pais, ou qualquer pessoa que tenha interesse na herança, como credores do falecido. Caso não haja consenso entre os interessados, o Ministério Público pode intervir para garantir a proteção dos direitos dos herdeiros menores ou incapazes.</p><h3>Procedimentos: judicial x extrajudicial</h3><p>Existem duas formas de conduzir o inventário: </p><ul><li><strong>Inventário judicial:</strong> obrigatório quando há testamento, herdeiros incapazes, ou quando os bens incluem imóveis que não podem ser transferidos por escritura pública. O processo tramita no fórum competente e pode durar meses ou anos, dependendo da complexidade.</li><li><strong>Inventário extrajudicial:</strong> realizado em cartório, mediante escritura pública, quando todos os herdeiros são capazes, concordam com a partilha e não há testamento. É mais ágil e costuma ter custos menores.</li></ul><h3>Documentação necessária</h3><p>Independentemente da via escolhida, a documentação básica inclui:</p><ul><li>Certidão de óbito do falecido;</li><li>Documentos pessoais (RG, CPF) dos herdeiros;</li><li>Escritura ou matrícula dos imóveis;</li><li>Extratos bancários, documentos de veículos, ações e demais bens;</li><li>Comprovante de endereço atualizado;</li><li>Declaração de Imposto de Renda e eventual Certidão Negativa de Débitos.</li></ul><h3>Principais pontos de atenção</h3><p>Alguns cuidados são essenciais para que o inventário transcorra sem contratempos: </p><ul><li>Verificar a existência de dívidas ou ônus sobre os bens, pois elas devem ser quitadas antes da partilha.</li><li>Observar a partilha igualitária entre os herdeiros, respeitando a legítima, que corresponde a 50% da herança reservada aos descendentes, ascendentes e cônjuge.</li><li>Ficar atento aos prazos para pagamento do ITCMD (Imposto de Transmissão Causa Mortis e Doação), cuja alíquota varia de acordo com o estado.</li><li>Em caso de desacordo, considerar a mediação ou a ação judicial de adjudicação de bens.</li></ul><p>Para garantir que todos os trâmites sejam cumpridos corretamente e evitar surpresas desagradáveis, a Dra. Amanda Reis está à disposição para orientar e atuar em todas as fases do inventário e da partilha, oferecendo assessoria personalizada e segura.</p>"
  },

  {
    id: 21,
    titulo: "Prestação de contas de campanha: regras e riscos de irregularidade",
    categoria: "Eleitoral",
    data: "02/09/2026",
    resumo: "Entenda as exigências legais, principais falhas e sanções na prestação de contas eleitoral e saiba como se prevenir com orientação especializada.",
    foto: "blog/imagens/prestacao-de-contas-de-campanha-regras-e-riscos-de.jpg",
    conteudo: "<p>A prestação de contas de campanha eleitoral é obrigação legal que visa garantir a transparência dos gastos e receitas dos candidatos. O descumprimento das normas pode gerar sanções graves, como multas, suspensão da candidatura ou até a cassação do mandato. Conhecer as regras e os principais riscos ajuda a evitar irregularidades.</p><h3>Prazo e forma de entrega</h3><p>Os partidos e candidatos devem apresentar a prestação de contas ao Tribunal Superior Eleitoral (TSE) dentro do prazo estabelecido no calendário eleitoral. O documento deve ser enviado eletronicamente, por meio do Sistema de Prestação de Contas (SPC), contendo todas as receitas e despesas discriminadas.</p><h3>Documentação exigida</h3><p>É imprescindível reunir comprovantes que atestem cada movimentação financeira, como notas fiscais, recibos, extratos bancários e contratos. Também devem constar informações sobre doadores, limites de doação e a origem dos recursos.</p><ul><li>Recibos ou notas fiscais de despesas;</li><li>Extratos bancários e comprovantes de transferências;</li><li>Relatórios de arrecadação de doações, com identificação do doador;</li><li>Contratos de prestação de serviços e aluguel de bens;</li><li>Comprovantes de despesas com propaganda eleitoral.</li></ul><h3>Principais irregularidades</h3><p>Entre as falhas mais recorrentes estão a omissão de receitas, a classificação equivocada de despesas, o uso de recursos de origem proibida e a realização de gastos fora do período permitido. Tais práticas podem ser interpretadas como fraude e acarretar penalidades.</p><h3>Sanções previstas</h3><p>O TSE dispõe de um conjunto de punições que varia de advertência e multa até a inelegibilidade por até oito anos. Em casos de fraude comprovada, pode haver a anulação da candidatura ou a perda do mandato, além de responsabilização criminal.</p><h3>Como se prevenir</h3><p>Adotar um controle interno rígido, contar com contadores experientes e registrar todas as movimentações em tempo real são medidas eficazes. A revisão periódica das contas por profissionais especializados reduz o risco de erros e omissões.</p><h3>Importância da transparência</h3><p>Além de cumprir a lei, a transparência fortalece a confiança do eleitorado e evita questionamentos judiciais que podem comprometer a imagem do candidato.</p><h3>Dicas práticas para uma prestação de contas segura</h3><ul><li>Organize os documentos diariamente, evitando acúmulo;</li><li>Utilize planilhas ou softwares de gestão de campanha;</li><li>Verifique os limites de doação antes de aceitar recursos;</li><li>Consulte um advogado especializado antes de fechar despesas de grande valor;</li><li>Faça auditoria interna antes de enviar a conta ao TSE.</li></ul><p>Para garantir que a prestação de contas da sua campanha esteja em conformidade com a legislação eleitoral, a Dra. Amanda Reis pode orientar e atuar no seu caso, oferecendo assessoria jurídica personalizada.</p>"
  },

  {
    id: 22,
    titulo: "BPC/LOAS: quem tem direito ao benefício assistencial e como solicitar",
    categoria: "Previdenciario",
    data: "09/09/2026",
    resumo: "Entenda quem pode receber o BPC, os requisitos de renda e a documentação necessária, além do passo a passo para solicitar o benefício.",
    foto: "blog/imagens/bpc-loas-quem-tem-direito-ao-beneficio-assistencial-e-como.jpg",
    conteudo: "<p>O Benefício de Prestação Continuada (BPC), previsto na Lei Orgânica da Assistência Social (LOAS), garante um salário‑mínimo mensal a pessoa com deficiência ou idosa que comprove não possuir meios de prover a própria subsistência nem de ser sustentada por sua família. Conhecer quem tem direito e como solicitar o benefício evita atrasos e indeferimentos.</p><h3>Quem pode receber o BPC?</h3><p>São elegíveis duas categorias: (i) pessoa com deficiência de qualquer idade que apresente impedimento de longo prazo, de natureza física, mental ou sensorial, que dificulte a sua participação plena e efetiva na sociedade em igualdade de condições com os demais; (ii) pessoa idosa com 65 anos ou mais. Em ambos os casos, a renda per capita familiar não pode ultrapassar ¼ do salário‑mínimo.</p><h3>Critérios de renda e composição familiar</h3><p>O cálculo da renda familiar considera todos os membros que vivem na mesma residência e que recebem algum tipo de benefício ou salário. É imprescindível apresentar comprovantes de renda, como contracheques, extratos bancários, declaração de Imposto de Renda ou recibos de pensão. Caso a família possua renda acima do limite, o benefício será negado.</p><h3>Documentação necessária</h3><ul><li>Documento de identidade com foto (RG ou CNH) e CPF;</li><li>Comprovante de residência atualizado;</li><li>Laudo médico que ateste a deficiência, emitido por serviço de saúde oficial;</li><li>Cadastro Único para Programas Sociais do Governo Federal (CU);</li><li>Declaração de renda familiar ou documentos que comprovem a situação de vulnerabilidade econômica.</li></ul><h3>Como solicitar o BPC</h3><p>A solicitação pode ser feita presencialmente em um Centro de Referência da Assistência Social (CRAS) ou pelo portal do Governo Federal (Meu INSS). O requerente deve apresentar toda a documentação listada e preencher o formulário de requerimento. Após a entrega, o INSS tem até 45 dias para analisar o pedido; caso haja necessidade de complementação, o órgão notificará o interessado.</p><h3>Principais motivos de indeferimento</h3><p>Os indeferimentos mais frequentes ocorrem por: (i) ausência ou insuficiência do laudo médico; (ii) renda familiar acima do limite permitido; (iii) falta de inscrição ou atualização no Cadastro Único; (iv) documentação incompleta ou ilegível. Por isso, é recomendável revisar cuidadosamente os documentos antes de protocolar o pedido.</p><p>Se o benefício for negado, é possível interpor recurso administrativo ou ajuizar ação judicial. A Dra. Amanda Reis está à disposição para orientar sobre a documentação, analisar o caso concreto e representar o interessado em todas as fases do processo.</p>"
  },

  {
    id: 23,
    titulo: "Banco de horas: regras, compensação e riscos para o trabalhador",
    categoria: "Trabalhista",
    data: "16/09/2026",
    resumo: "Entenda como funciona o banco de horas, as exigências legais para a compensação e os principais riscos que o trabalhador pode enfrentar.",
    foto: "blog/imagens/banco-de-horas-regras-compensacao-e-riscos-para-o.jpg",
    conteudo: "<p>O banco de horas é um mecanismo de compensação de jornada que permite ao empregador acumular horas extras trabalhadas para serem usufruídas em folgas ou redução de horário, respeitando limites legais. Conhecer as regras, a forma de compensação e os riscos envolvidos ajuda o trabalhador a evitar prejuízos e a garantir seus direitos.</p><h3>Como funciona o banco de horas?</h3><p>O acordo deve ser formalizado por escrito, seja por meio de convenção coletiva, acordo coletivo ou acordo individual, desde que respeite a Constituição e a CLT. As horas acumuladas podem ser compensadas em até seis meses, salvo disposição mais favorável prevista em instrumento coletivo.</p><h3>Regras essenciais para a compensação</h3><p>Para que a compensação seja válida, é preciso observar:</p><ul><li>Limite máximo de duas horas diárias de jornada suplementar, salvo acordo específico.</li><li>Controle rigoroso de registro de horas, preferencialmente por meio de sistemas eletrônicos ou cartões de ponto.</li><li>Compensação dentro do prazo estabelecido, sob pena de pagamento como hora extra, com os adicionais devidos.</li></ul><h3>Riscos para o trabalhador</h3><p>Quando o banco de horas não é corretamente implementado, o empregado pode enfrentar:</p><ul><li>Perda de remuneração, caso as horas não sejam compensadas no prazo.</li><li>Jornada excessiva sem o devido pagamento de adicional, configurando fraude.</li><li>Dificuldade de comprovar a existência do banco, sobretudo se não houver registro escrito.</li></ul><h3>Como se proteger</h3><p>O trabalhador deve exigir a formalização do acordo, guardar cópias dos documentos e acompanhar o extrato de horas. Em caso de descumprimento, é recomendável buscar orientação jurídica para avaliar a possibilidade de ação trabalhista, requerindo o pagamento das horas extras não compensadas e eventuais danos morais.</p><p>A Dra. Amanda Reis, especialista em direito trabalhista em Brasília-DF, está à disposição para analisar o seu caso e orientar sobre a melhor estratégia para garantir seus direitos.</p>"
  },

  {
    id: 24,
    titulo: "Adoção no Brasil: etapas do processo e requisitos legais",
    categoria: "Familia",
    data: "22/09/2026",
    resumo: "Entenda as fases, requisitos e cuidados essenciais para adotar no Brasil, com orientação da Dra. Amanda Reis.",
    foto: "blog/imagens/adocao-no-brasil-etapas-do-processo-e-requisitos-legais.jpg",
    conteudo: "<p>A adoção é o ato jurídico que cria vínculo de filiação entre o adotante e a pessoa adotada, garantindo direitos e deveres como os da filiação natural. No Brasil, o procedimento é regulamentado pelo Estatuto da Criança e do Adolescente e pela Lei de Adoção, exigindo observância de requisitos específicos e etapas bem definidas para assegurar o melhor interesse da criança ou adolescente.</p><h3>Quem pode adotar?</h3><p>Podem adotar pessoas maiores de 18 anos que comprovem capacidade civil plena, possuam estabilidade econômica e moral, e que atendam aos critérios de idade em relação ao adotado (geralmente, diferença mínima de 16 anos). Não há exigência de estado civil, mas casais, solteiros e até pessoas solteiras podem requerer a adoção, respeitando as normas do órgão competente.</p><h3>Requisitos documentais</h3><ul><li>Documento de identidade com foto (RG ou CNH);</li><li>CPF;</li><li>Comprovante de residência atualizado;</li><li>Certidão de casamento ou de união estável, se houver;</li><li>Comprovantes de renda (contracheques, declaração de Imposto de Renda);</li><li>Atestado de antecedentes criminais;</li><li>Laudos médicos que atestem aptidão física e mental.</li></ul><h3>Etapas do processo de adoção</h3><p>O procedimento costuma seguir as seguintes fases: 1) Habilitação: o interessado apresenta a documentação e passa por avaliação psicossocial; 2) Estudo social: equipe técnica realiza visitas domiciliares e elabora relatório sobre as condições de vida; 3) Parecer do Ministério Público: análise da conveniência da adoção; 4) Sentença judicial: o juiz profere a decisão, tornando a adoção oficial; 5) Registro civil: a nova filiação é anotada na certidão de nascimento.</p><h3>Tipos de adoção reconhecidos</h3><p>Existem duas modalidades principais: adoção plena, que rompe todos os vínculos com a família biológica e confere todos os direitos de filiação; e adoção simples, que mantém alguns laços, como direito a alimentos de parentes biológicos. Também há a adoção de maiores de idade, que segue procedimento simplificado, porém requer avaliação de capacidade e consentimento do adotado.</p><h3>Principais cuidados e erros comuns</h3><p>Entre os obstáculos mais frequentes estão a falta de documentação completa, a demora na avaliação psicossocial e a ausência de acompanhamento jurídico especializado, o que pode acarretar indeferimentos ou atrasos significativos. É fundamental manter a transparência nas informações prestadas e contar com apoio de profissionais que conheçam as exigências do Poder Judiciário.</p><p>A Dra. Amanda Reis pode orientar e atuar em todas as fases da adoção, garantindo que o procedimento seja conduzido de forma segura e eficiente. Entre em contato para uma avaliação personalizada.</p>"
  },

  {
    id: 25,
    titulo: "Propaganda eleitoral irregular nas redes sociais: o que pode dar multa",
    categoria: "Eleitoral",
    data: "28/09/2026",
    resumo: "Entenda as principais práticas que configuram propaganda irregular nas redes, as possíveis multas e como se proteger com orientação jurídica especializada.",
    foto: "blog/imagens/propaganda-eleitoral-irregular-nas-redes-sociais-o-que-pode.jpg",
    conteudo: "<p>A divulgação de conteúdo político nas redes sociais tem se tornado cada vez mais estratégica nas campanhas eleitorais, mas nem toda postagem está em conformidade com a legislação. Quando a propaganda ultrapassa os limites estabelecidos pelo Tribunal Superior Eleitoral (TSE), pode gerar multas e outras sanções que impactam candidatos, partidos e até usuários comuns.</p><h3>O que configura propaganda eleitoral irregular nas redes sociais?</h3><p>Em linhas gerais, considera‑se irregular qualquer ato de divulgação que viole as regras de financiamento, de horário, de conteúdo ou de identificação do responsável pela mensagem. A lei eleitoral exige clareza sobre quem está promovendo a mensagem, proíbe a oferta de bens ou serviços em troca de apoio e estabelece limites de gastos e de veiculação em períodos específicos.</p><h3>Principais condutas que podem gerar multa</h3><p>Algumas práticas são recorrentes e costumam ser alvo de fiscalização:</p><ul><li>Uso de perfis pessoais ou de terceiros sem a devida identificação da origem da mensagem (falta de “patrocinado por” ou “apoio de”).</li><li>Distribuição de conteúdo pago ou impulsionado sem comprovar a origem dos recursos, caracterizando financiamento ilícito.</li><li>Divulgação de propaganda antes do início da campanha oficial ou fora do horário permitido, como nas vésperas da eleição.</li><li>Promoção de bens, serviços ou vantagens em troca de voto, configurando compra de voto.</li><li>Desinformação deliberada (fake news) que vise influenciar o eleitorado, ainda que não haja benefício financeiro direto.</li></ul><h3>Como a Justiça Eleitoral fiscaliza e aplica as penalidades</h3><p>O TSE e os Tribunais Regionais Eleitorais utilizam ferramentas de monitoramento digital para identificar postagens suspeitas. Quando detectada uma infração, o órgão notifica o responsável para que apresente justificativa ou regularize a conduta. Caso não haja adequação, a multa pode variar de acordo com a gravidade, podendo chegar a dezenas de milhares de reais, além da possibilidade de cassação de registro de candidatura.</p><h3>Defesa e medidas corretivas</h3><p>Ao ser notificado, é essencial apresentar a defesa dentro do prazo legal, demonstrando boa‑fé, eventual erro de interpretação ou a inexistência de intenção de violar a lei. A regularização de postagens, a remoção de conteúdo irregular e a comprovação da origem dos recursos são estratégias que podem atenuar a penalidade. Em situações mais complexas, a assessoria de um advogado especializado em direito eleitoral é fundamental para elaborar a defesa e negociar com a Justiça.</p><p>Para mais informações, a Dra. Amanda Reis pode orientar e atuar no seu caso, oferecendo a segurança jurídica necessária para conduzir sua campanha dentro da lei.</p>"
  },

  {
    id: 26,
    titulo: "Aposentadoria rural: requisitos e documentos para trabalhadores do campo",
    categoria: "Previdenciario",
    data: "07/10/2026",
    resumo: "Entenda os requisitos e a documentação necessária para solicitar a aposentadoria rural e evite indeferimentos.",
    foto: "blog/imagens/aposentadoria-rural-requisitos-e-documentos-para.jpg",
    conteudo: "<p>A aposentadoria rural é um direito garantido pela Constituição a quem exerce atividade agrícola ou pecuária em regime de economia familiar, mas o acesso ao benefício depende do cumprimento de requisitos específicos e da apresentação de documentação que comprove a condição de trabalhador do campo.</p><h3>Quem tem direito?</h3><p>Podem requerer a aposentadoria rural o trabalhador rural que contribuiu como segurado especial, bem como o segurado individual ou facultativo que exerça atividade agrícola ou pecuária em regime de economia familiar. A regra geral exige idade mínima de 60 anos para mulheres e 65 anos para homens, ou, alternativamente, 15 anos de atividade rural comprovada, independentemente da idade.</p><h3>Requisitos de idade e tempo de contribuição</h3><p>O benefício pode ser concedido de duas formas: (i) por idade, quando o segurado atinge a idade mínima exigida e comprova, no mínimo, 15 anos de trabalho rural; (ii) por tempo de contribuição, quando o trabalhador reúne 15 anos de atividade rural, ainda que ainda não tenha alcançado a idade mínima. O tempo de contribuição deve ser comprovado por meio de documentos que demonstrem a efetiva prestação de serviços no campo.</p><h3>Documentos indispensáveis</h3><p>Para evitar indeferimentos, é fundamental reunir a documentação abaixo, preferencialmente em duas vias e com autenticidade reconhecida quando necessário:</p><ul><li>Documento de identidade com foto (RG ou CNH) e CPF;</li><li>Comprovante de residência atualizado;</li><li>Carteira de Trabalho e Previdência Social (CTPS) – todas as páginas;</li><li>Documentos que comprovem a atividade rural, como notas fiscais de venda de produtos, declarações de sindicatos rurais, contratos de arrendamento ou parceria, recibos de pagamento de compra de insumos, comprovantes de pagamento de contribuição ao INSS (se houver);</li><li>Certidão de casamento ou nascimento dos dependentes, quando houver;</li><li>Extrato do CNIS (Cadastro Nacional de Informações Sociais) atualizado, ainda que o trabalhador rural não possua contribuições formais;</li><li>Declaração de atividade rural assinada por autoridade competente (ex.: Junta Comercial, Conselho Regional de Engenharia e Agronomia ou sindicato da categoria).</li></ul><h3>Principais causas de indeferimento</h3><p>Os indeferimentos mais frequentes ocorrem por: (i) ausência de prova suficiente da atividade rural no período exigido; (ii) documentos ilegíveis ou sem reconhecimento de firma; (iii) inconsistências entre as informações prestadas e o CNIS; (iv) falta de comprovação de tempo de contribuição quando a aposentadoria é solicitada apenas por idade. Por isso, a organização prévia dos documentos e a conferência minuciosa são essenciais.</p><h3>Como a Dra. Amanda Reis pode ajudar</h3><p>A Dra. Amanda Reis, especialista em Direito Previdenciário, acompanha cada etapa do processo, orienta sobre a documentação necessária, elabora a petição inicial e acompanha o andamento junto ao INSS, aumentando as chances de aprovação e reduzindo prazos. Entre em contato para uma análise personalizada do seu caso.</p>"
  },

  {
    id: 27,
    titulo: "Acordo de rescisão (demissão consensual): o que muda nos seus direitos",
    categoria: "Trabalhista",
    data: "19/10/2026",
    resumo: "Entenda as principais mudanças nos direitos trabalhistas ao optar pelo acordo de rescisão, incluindo verbas preservadas, reduzidas e cuidados essenciais.",
    foto: "blog/imagens/acordo-de-rescisao-demissao-consensual-o-que-muda-nos-seus.jpg",
    conteudo: "<p>Acordo de rescisão, também conhecido como demissão consensual, foi introduzido pela reforma trabalhista de 2017 e permite que empregado e empregador ponham fim ao contrato de trabalho de forma amigável, com direitos reduzidos em relação à demissão sem justa causa.</p><h3>Como funciona o acordo de rescisão</h3><p>Ambas as partes negociam os termos da saída e formalizam a decisão por meio de um termo de rescisão, que deve ser assinado na presença de testemunhas ou do sindicato da categoria. O documento deve conter a data de desligamento, o valor das verbas pagas e a concordância de ambas as partes.</p><h3>Direitos preservados</h3><p>Mesmo no acordo, alguns direitos são mantidos, como:</p><ul><li>Saldo de salário referente aos dias trabalhados;</li><li>Férias vencidas acrescidas de 1/3 constitucional;</li><li>Proporcional de 13º salário;</li><li>Liberação do FGTS, porém sem a multa de 40%;</li><li>Guia para saque do FGTS e para habilitação no seguro‑desemprego, quando houver direito.</li></ul><h3>Direitos reduzidos ou extintos</h3><p>Algumas verbas deixam de ser devidas ou são reduzidas:</p><ul><li>Multa de 40% sobre o saldo do FGTS;</li><li>Indenização por aviso prévio, salvo se houver acordo específico;</li><li>Estabilidade provisória (gestante, acidente de trabalho, etc.) não se aplica, a menos que a lei disponha de forma diversa;</li><li>Possibilidade de receber o seguro‑desemprego pode ser limitada, dependendo do cumprimento das exigências do programa.</li></ul><h3>Procedimento e documentação necessária</h3><p>Para formalizar o acordo, é preciso apresentar:</p><ul><li>Termo de rescisão assinado pelas partes;</li><li>Comprovante de pagamento das verbas acordadas;</li><li>Extrato do FGTS atualizado;</li><li>Guia de recolhimento do seguro‑desemprego (quando aplicável);</li><li>Documentos de identificação (RG, CPF, CTPS).</li></ul><h3>Cuidados ao assinar o acordo</h3><p>Antes de fechar o termo, o trabalhador deve analisar se o valor oferecido cobre todas as verbas a que tem direito, solicitar cálculo detalhado e, se possível, contar com a assessoria de um advogado especializado. A falta de clareza pode gerar prejuízos financeiros e inviabilizar a revisão posterior.</p><p>A Dra. Amanda Reis está à disposição para orientar e atuar em casos de acordo de rescisão, garantindo que seus direitos sejam respeitados.</p>"
  },

  {
    id: 28,
    titulo: "Tutela e curatela: entenda as diferenças e quando são necessárias",
    categoria: "Familia",
    data: "21/10/2026",
    resumo: "Saiba o que são tutela e curatela, quais as principais distinções e em que situações cada medida protege o incapaz, com orientação da Dra. Amanda Reis.",
    foto: "blog/imagens/tutela-e-curatela-entenda-as-diferencas-e-quando-sao.jpg",
    conteudo: "<p>A tutela e a curatela são institutos do direito de família que visam proteger pessoas que, por motivos diversos, não podem exercer plenamente seus atos da vida civil. Embora ambos tenham finalidade protetiva, apresentam requisitos, abrangência e procedimentos diferentes, o que pode gerar dúvidas para quem precisa solicitar ou compreender tais medidas.</p><h3>Quem pode precisar de tutela?</h3><p>A tutela é destinada a menores de 18 anos que não estejam sob a guarda de seus pais ou que estes não possam exercer a responsabilidade parental, bem como a pessoas que, apesar de maiores, estejam absolutamente incapazes por enfermidade ou deficiência mental grave.</p><h3>O que é tutela?</h3><p>Trata‑se de um encargo jurídico conferido a um tutor, que passa a representar o tutelado em todos os atos da vida civil, salvo aqueles que a lei permite que o próprio incapaz pratique. O tutor tem o dever de administrar bens, cuidar da saúde e garantir a educação, sempre sob supervisão do juiz.</p><h3>O que é curatela?</h3><p>A curatela, por sua vez, protege o chamado semi‑incapaz – pessoa que tem capacidade limitada para certos atos, como maiores de idade com deficiência intelectual leve ou doença que comprometa temporariamente a autonomia. O curador auxilia apenas nas situações específicas em que o curatelado não pode agir, sem substituir totalmente sua vontade.</p><h3>Diferenças principais</h3><ul><li><strong>Âmbito de atuação:</strong> a tutela abrange todos os atos civis; a curatela é restrita a atos específicos.</li><li><strong>Capacidade do protegido:</strong> tutela para absolutamente incapazes; curatela para semi‑incapazes.</li><li><strong>Nomeação:</strong> o tutor costuma ser um parente próximo ou pessoa de confiança, enquanto o curador pode ser escolhido entre familiares ou terceiros habilitados.</li><li><strong>Supervisão judicial:</strong> ambas são fiscalizadas, mas a tutela costuma exigir relatórios mais detalhados ao juiz.</li></ul><h3>Quando cada medida é necessária?</h3><p>A escolha entre tutela e curatela depende da extensão da incapacidade. Se a pessoa não possui discernimento para praticar qualquer ato civil, a tutela será a medida adequada. Quando a limitação é parcial – por exemplo, incapacidade de gerir patrimônio ou assinar contratos – a curatela será suficiente, permitindo que o indivíduo mantenha a maioria dos direitos.</p><h3>Como solicitar?</h3><p>O procedimento inicia‑se com a petição ao juízo da família, acompanhada de documentos médicos, laudos psicológicos e certidões que comprovem a situação de incapacidade. O Ministério Público também participa, garantindo a proteção dos interesses do incapaz. Após a análise, o juiz nomeia o tutor ou curador e define o alcance da curatela.</p><p>É fundamental contar com orientação jurídica especializada para reunir a documentação correta, evitar atrasos e assegurar que a medida adotada reflita a real necessidade do protegido. A Dra. Amanda Reis, especializada em direito de família, pode orientar e atuar no seu caso, proporcionando segurança jurídica e proteção efetiva ao seu ente querido.</p>"
  },

  {
    id: 29,
    titulo: "Inelegibilidade e Lei da Ficha Limpa: o que impede uma candidatura",
    categoria: "Eleitoral",
    data: "28/10/2026",
    resumo: "Entenda as hipóteses de inelegibilidade previstas na Lei da Ficha Limpa e como elas podem barrar a sua candidatura.",
    foto: "blog/imagens/inelegibilidade-e-lei-da-ficha-limpa-o-que-impede-uma.jpg",
    conteudo: "<p>A Lei da Ficha Limpa, sancionada em 2010, tem como objetivo impedir que pessoas condenadas ou com condutas incompatíveis com a moralidade ocupem cargos públicos. Conhecer as situações que acarretam inelegibilidade é essencial para quem pretende concorrer a qualquer mandato eletivo, evitando surpresas no momento da inscrição da candidatura.</p><h3>O que é a Lei da Ficha Limpa?</h3><p>Trata‑se de um conjunto de normas que ampliam as restrições de elegibilidade previstas na Constituição e na Lei dos Partidos, estabelecendo critérios objetivos de inelegibilidade vinculados a condenações judiciais, rejeição de contas públicas e improbidade administrativa.</p><h3>Principais hipóteses de inelegibilidade previstas</h3><p>As causas mais recorrentes são:</p><ul><li>Condenação criminal transitada em julgado ou proferida por órgão colegiado, ainda que ainda caiba recurso, desde que a decisão tenha reconhecido a prática de crime contra a administração pública, improbidade ou corrupção.</li><li>Rejeição das contas públicas pelo Tribunal de Contas da União ou dos Estados, quando houver indícios de improbidade.</li><li>Renúncia ao cargo, mandato ou função pública para evitar processo de impeachment ou cassação, nos cinco anos anteriores ao pleito.</li><li>Desempenho de mandato eletivo em situação irregular, como a perda de mandato por decisão judicial.</li></ul><h3>Como a inelegibilidade se manifesta na prática eleitoral</h3><p>O Tribunal Superior Eleitoral (TSE) verifica a situação dos candidatos por meio da análise dos processos judiciais e das informações disponibilizadas nos sistemas de consulta pública. Caso conste alguma das hipóteses acima, a candidatura é indeferida automaticamente, sem necessidade de recurso adicional.</p><h3>Exceções e possibilidades de reversão</h3><p>Em alguns casos, a inelegibilidade pode ser afastada por medida judicial, como a concessão de efeito suspensivo ou a anulação de condenação por nulidade. Também é possível recorrer à justiça eleitoral para contestar o indeferimento, apresentando provas de que a decisão não se aplica ao caso concreto.</p><h3>Procedimentos para verificar a situação do candidato</h3><p>Antes de registrar a candidatura, recomenda‑se:</p><ul><li>Consultar o site do TSE e dos Tribunais de Justiça estaduais quanto a eventuais processos em andamento.</li><li>Verificar a existência de condenações criminais, processos de improbidade ou rejeição de contas.</li><li>Reunir documentos que comprovem a regularidade da vida pública, como certidões negativas e comprovantes de quitação de multas.</li></ul><p>Essas medidas ajudam a prevenir a rejeição da candidatura e a planejar eventuais estratégias de defesa.</p><p>A Dra. Amanda Reis está à disposição para analisar o seu caso, esclarecer dúvidas específicas e orientar sobre os procedimentos necessários para garantir a elegibilidade da sua candidatura.</p>"
  },

  {
    id: 30,
    titulo: "Aposentadoria especial: direito de quem trabalha exposto a agentes nocivos",
    categoria: "Previdenciario",
    data: "04/11/2026",
    resumo: "Entenda quem tem direito, a documentação necessária e como evitar indeferimentos na aposentadoria especial para trabalhadores expostos a riscos.",
    foto: "blog/imagens/aposentadoria-especial-direito-de-quem-trabalha-exposto-a.jpg",
    conteudo: "<p>A aposentadoria especial garante ao trabalhador que exerce suas atividades em condições prejudiciais à saúde ou à integridade física a possibilidade de se aposentar com tempo de contribuição reduzido. Essa modalidade, prevista na legislação previdenciária, tem como objetivo compensar o desgaste antecipado causado pela exposição a agentes nocivos, como químicos, radiações, ruído excessivo ou esforço físico intenso.</p><h3>Quem tem direito à aposentadoria especial?</h3><p>Tem direito ao benefício o segurado que comprovar, ao longo da vida laboral, o exercício de atividade em ambientes ou com agentes considerados prejudiciais à saúde, conforme lista elaborada pelo Ministério da Saúde e reconhecida pelo INSS. O requisito básico é a comprovação de que o trabalhador esteve exposto a esses fatores por, no mínimo, 15, 20 ou 25 anos, dependendo da gravidade do agente.</p><h3>Como funciona a contagem do tempo de contribuição?</h3><p>Para a aposentadoria especial, o tempo de contribuição exigido pode ser reduzido em relação à aposentadoria comum. Em geral, são reconhecidos 15 anos de contribuição para agentes de risco máximo, 20 anos para risco médio e 25 anos para risco mínimo. Essa contagem não inclui períodos de contribuição em atividades sem risco, que são desconsiderados para o cálculo do benefício.</p><h3>Documentação necessária</h3><ul><li>Documento de identidade com foto (RG ou CNH);</li><li>CPF;</li><li>Carteira de Trabalho (todas as vias);</li><li>Laudos técnicos ou PPP (Perfil Profissiográfico Previdenciário) que atestem a exposição ao agente nocivo;</li><li>Exames médicos ocupacionais que comprovem a condição de saúde relacionada ao risco;</li><li>CNIS atualizado (extrato de contribuições);</li><li>Comprovante de residência recente.</li></ul><h3>Principais causas de indeferimento</h3><p>O INSS costuma negar o pedido quando a documentação não demonstra de forma clara e contínua a exposição ao agente nocivo, quando há lacunas no histórico de contribuição ou quando o laudo técnico não está devidamente preenchido. Também pode ocorrer indeferimento por falta de atualização do PPP ou por divergência entre as informações do CNIS e os documentos apresentados.</p><h3>O que fazer em caso de negativa?</h3><p>Ao receber o indeferimento, o segurado pode interpor recurso administrativo no próprio INSS, apresentando novos documentos ou complementando o laudo técnico. Caso a decisão seja mantida, é possível ingressar com ação judicial para garantir o direito à aposentadoria especial, sobretudo quando houver prova robusta da exposição ao risco.</p><p>Para analisar seu caso de forma detalhada, esclarecer dúvidas e conduzir o processo junto ao INSS ou ao Poder Judiciário, a Dra. Amanda Reis está à disposição para orientar e atuar com a segurança que você merece.</p>"
  },

  {
    id: 31,
    titulo: "Trabalho remoto: quais direitos trabalhistas continuam valendo",
    categoria: "Trabalhista",
    data: "14/11/2026",
    resumo: "Entenda quais garantias permanecem vigentes para quem exerce atividade profissional em home office e como a legislação protege o trabalhador remoto.",
    foto: "blog/imagens/trabalho-remoto-quais-direitos-trabalhistas-continuam.jpg",
    conteudo: "<p>O trabalho remoto, também conhecido como home office, deixou de ser exceção para se tornar prática consolidada no mercado brasileiro. Apesar da mudança de local, a relação de emprego permanece submetida à CLT e demais normas trabalhistas, o que garante ao trabalhador remoto a manutenção de direitos essenciais.</p><h3>Jornada de trabalho e controle de horário</h3><p>A jornada padrão de 44 horas semanais, com limites diários de 8 horas, continua valendo. O empregador deve observar os intervalos para repouso e alimentação, bem como registrar o horário de início e término das atividades, ainda que o controle seja realizado por meios digitais. Eventuais horas extras devem ser remuneradas ou compensadas, respeitando os limites legais.</p><h3>Descanso semanal remunerado e férias</h3><p>O direito ao descanso semanal de, no mínimo, 24 horas consecutivas e às férias anuais remuneradas com acréscimo de 1/3 do salário não se altera pelo fato de o trabalhador exercer suas funções fora do estabelecimento. O cálculo e a concessão seguem as mesmas regras aplicáveis ao regime presencial.</p><h3>Equipamentos, ergonomia e despesas</h3><p>Quando a atividade exige recursos específicos, como computador, telefone ou mobiliário adequado, o empregador tem a obrigação de fornecer ou ressarcir tais itens, salvo acordo em contrário que estabeleça a responsabilidade do empregado. É recomendável que o contrato ou aditivo contenha cláusulas detalhando:</p><ul><li>Tipos de equipamentos fornecidos;</li><li>Critérios de reposição ou manutenção;</li><li>Reembolso de despesas com internet, energia elétrica ou materiais de escritório.</li></ul><p>Além disso, a empresa deve observar normas de ergonomia para prevenir doenças ocupacionais, mesmo à distância.</p><h3>Benefícios, adicional de periculosidade e insalubridade</h3><p>Planos de saúde, vale‑refeição, vale‑transporte (quando aplicável) e demais benefícios coletivos permanecem vigentes. Caso a atividade remota implique risco à saúde ou à integridade física, o adicional de periculosidade ou insalubridade deve ser concedido nos mesmos termos da legislação, salvo comprovação de inexistência do risco no ambiente domiciliar.</p><h3>Rescisão, aviso prévio e estabilidade</h3><p>Na hipótese de término do contrato, todas as verbas rescisórias – aviso prévio, saldo de salário, férias proporcionais, 13º salário e multa do FGTS – são devidas nas mesmas condições do trabalho presencial. Eventuais estabilidade (gestante, acidente de trabalho, etc.) também se aplica ao trabalhador remoto, devendo ser observada integralmente.</p><p>Para garantir que todos esses direitos sejam efetivamente cumpridos e evitar conflitos futuros, é recomendável que o empregador formalize as regras do home office em documento escrito, com assinatura de ambas as partes.</p><p>A Dra. Amanda Reis está à disposição para orientar empresas e trabalhadores sobre a adequação do regime remoto à legislação vigente e para atuar na defesa de seus direitos.</p>"
  },

  {
    id: 32,
    titulo: "Reconhecimento de paternidade e exame de DNA: como funciona o processo",
    categoria: "Familia",
    data: "18/11/2026",
    resumo: "Entenda as etapas, documentos e cuidados necessários para o reconhecimento de paternidade por meio de exame de DNA, e saiba como a Dra. Amanda Reis pode ajudar.",
    foto: "blog/imagens/reconhecimento-de-paternidade-e-exame-de-dna-como-funciona.jpg",
    conteudo: "<p>O reconhecimento de paternidade é um instituto jurídico que visa estabelecer a filiação biológica entre pai e filho, garantindo direitos como alimentos, herança e identidade. Quando há dúvidas ou negações, o exame de DNA costuma ser o meio mais seguro e aceito pelos tribunais.</p><h3>O que é reconhecimento de paternidade?</h3><p>Trata‑se de um ato jurídico voluntário ou forçado que tem por objetivo registrar a paternidade no registro civil. Pode ser realizado de forma amigável, com assinatura de termo, ou mediante ação judicial, quando há contestação ou ausência de consenso.</p><h3>Quando o exame de DNA é necessário?</h3><p>O exame de DNA torna‑se indispensável quando a paternidade é contestada, quando o suposto pai nega ser o genitor, ou quando há falta de documentos que comprovem a relação. O juiz pode determinar a realização do teste como prova pericial, assegurando que o resultado seja conclusivo e imparcial.</p><h3>Como se dá o procedimento judicial?</h3><p>Inicia‑se com a propositura da ação de reconhecimento de paternidade, que pode ser ajuizada pelo filho, pela mãe ou pelo próprio suposto pai. O juiz analisa a petição inicial e, se necessário, designa a realização do exame de DNA em laboratório credenciado. As partes são intimadas a comparecer e apresentar amostras (geralmente saliva ou sangue). O perito elabora um laudo que, salvo impugnação, passa a integrar o processo como prova decisiva.</p><h3>Documentos e provas que podem ser exigidos</h3><ul><li>Documento de identidade com foto (RG ou CNH) de todas as partes;</li><li>CPF;</li><li>Certidão de nascimento do filho;</li><li>Comprovante de residência atualizado;</li><li>Eventuais documentos que demonstrem a convivência (fotos, mensagens, declarações de testemunhas);</li><li>Laudo pericial de DNA emitido por laboratório oficial.</li></ul><h3>Principais cuidados e erros comuns</h3><p>É fundamental observar os prazos processuais, pois a demora pode gerar prescrição ou perda de direitos. Outro ponto crítico é garantir que a coleta das amostras seja feita de forma correta, evitando contaminação que comprometa o resultado. Muitas vezes, as partes tentam contestar o laudo sem fundamentos técnicos, o que pode acarretar custos desnecessários e prolongar a disputa.</p><p>Para evitar transtornos e assegurar que todos os requisitos legais sejam cumpridos, a orientação de um advogado especializado é essencial. A Dra. Amanda Reis, com experiência em direito de família, está pronta para orientar e atuar em todas as fases do reconhecimento de paternidade, desde a coleta de documentos até a defesa dos seus direitos em juízo.</p>"
  },

  {
    id: 33,
    titulo: "Condutas vedadas a agentes públicos em ano eleitoral",
    categoria: "Eleitoral",
    data: "25/11/2026",
    resumo: "Entenda as restrições legais para agentes públicos durante o período eleitoral e evite sanções que podem comprometer a carreira ou a elegibilidade.",
    foto: "blog/imagens/condutas-vedadas-a-agentes-publicos-em-ano-eleitoral.jpg",
    conteudo: "<p>Em período eleitoral, agentes públicos estão sujeitos a restrições específicas previstas na legislação eleitoral, que visam garantir a igualdade de oportunidades entre candidatos e evitar o uso da máquina pública para fins de campanha. Conhecer as condutas vedadas é essencial para prevenir sanções que podem chegar à perda do mandato ou à inelegibilidade.</p><h3>Proibição de propaganda institucional</h3><p>Durante o ano eleitoral, a divulgação de atos, programas, projetos ou serviços realizados por órgãos públicos deve se limitar ao estritamente necessário para a prestação do serviço. Qualquer divulgação que tenha objetivo de promoção pessoal ou partidária é considerada ilícita.</p><h3>Uso de bens e recursos públicos</h3><p>É vedado ao agente público utilizar veículos, equipamentos, materiais de escritório, recursos financeiros ou qualquer bem da administração pública para promover candidatura própria ou de terceiros. Essa restrição inclui a realização de eventos, distribuição de brindes ou convites que impliquem vantagem eleitoral.</p><ul><li>Veículos oficiais</li><li>Materiais de propaganda</li><li>Recursos financeiros</li></ul><h3>Participação em atos de campanha</h3><p>Agentes públicos não podem participar de comícios, reuniões ou qualquer ato de campanha em horário de serviço, nem podem exercer funções de apoio logístico ou organizacional a partidos ou candidatos. A presença em eventos eleitorais deve ocorrer em horário livre e sem o uso de estrutura oficial.</p><h3>Distribuição de bens, alimentos ou serviços</h3><p>A entrega de bens, alimentos, medicamentos ou a prestação de serviços gratuitos a eleitores, ainda que motivada por necessidade social, pode ser considerada compra de votos se ocorrer próximo ao pleito. A lei estabelece que tais atos devem ser realizados de forma regular, sem finalidade eleitoral.</p><ul><li>Alimentos</li><li>Medicamentos</li><li>Serviços de saúde</li></ul><h3>Sanções e consequências</h3><p>O descumprimento das normas pode acarretar multas, suspensão de direitos políticos, perda do cargo ou até a inelegibilidade por até oito anos, conforme a gravidade da infração. Cada caso deve ser analisado à luz da jurisprudência e das circunstâncias específicas.</p><p>Para garantir que sua conduta esteja em conformidade com a legislação eleitoral, a Dra. Amanda Reis está à disposição para orientar e atuar na defesa dos seus direitos.</p>"
  },

  {
    id: 34,
    titulo: "Acúmulo de benefícios previdenciários: quando é permitido pelo INSS",
    categoria: "Previdenciario",
    data: "03/12/2026",
    resumo: "Entenda as situações em que o INSS permite a cumulação de benefícios, as restrições e como garantir a documentação correta para evitar indeferimento.",
    foto: "blog/imagens/acumulo-de-beneficios-previdenciarios-quando-e-permitido.jpg",
    conteudo: "<p>O acúmulo de benefícios previdenciários é um tema que gera dúvidas frequentes entre os segurados, pois envolve a possibilidade de receber mais de um pagamento do INSS ao mesmo tempo. Neste artigo, a Dra. Amanda Reis explica quando o Instituto permite a cumulação, quais são as restrições e quais documentos são essenciais para comprovar o direito.</p><h3>Conceito de acúmulo de benefícios</h3><p>Acúmulo significa a percepção simultânea de dois ou mais benefícios previdenciários, como aposentadoria, pensão por morte, auxílio‑doença ou salário‑maternidade. A regra geral é que o INSS proíbe a percepção de valores incompatíveis, mas há exceções previstas na legislação.</p><h3>Quando o acúmulo é permitido</h3><p>Existem situações em que a lei autoriza a cumulação, dentre as quais destacam‑se:</p><ul><li>Aposentadoria por idade ou tempo de contribuição acumulada com pensão por morte do cônjuge ou companheiro, desde que não haja vínculo de dependência econômica entre os benefícios;</li><li>Auxílio‑doença ou aposentadoria por invalidez acumulada com salário‑maternidade, quando a incapacidade temporária não impede o exercício da maternidade;</li><li>Benefícios de natureza assistencial, como o Benefício de Prestação Continuada (BPC), que não se confundem com benefícios contributivos e, portanto, podem ser percebidos simultaneamente.</li></ul><p>Em todos esses casos, o INSS verifica a compatibilidade dos pagamentos e a existência de eventual sobreposição de valores que possa caracterizar pagamento indevido.</p><h3>Quando o acúmulo é vedado</h3><p>O instituto não permite a cumulação nas seguintes hipóteses:</p><ul><li>Aposentadoria por invalidez acumulada com auxílio‑doença, pois ambos têm a mesma natureza de substituição de renda por incapacidade;</li><li>Pensão por morte acumulada com aposentadoria por invalidez do mesmo segurado, já que o benefício de invalidez já supre a necessidade de sustento;</li><li>Qualquer benefício que já inclua a remuneração de outro, como o salário‑maternidade pago a quem já recebe auxílio‑doença por motivo de parto.</li></ul><p>Essas restrições visam evitar o recebimento de valores duplicados que poderiam onerar o regime previdenciário.</p><h3>Procedimento para requerer o acúmulo</h3><p>Para solicitar a cumulação, o segurado deve apresentar ao INSS a documentação que comprove cada direito, como laudos médicos, certidões de óbito, comprovantes de dependência econômica e extratos de contribuições. É fundamental que as informações estejam atualizadas no CNIS, pois inconsistências podem gerar indeferimento.</p><h3>Principais causas de indeferimento</h3><p>Os motivos mais recorrentes de negativa são:</p><ul><li>Ausência de comprovação de incompatibilidade entre os benefícios;</li><li>Documentação incompleta ou desatualizada;</li><li>Erro de cálculo no valor total, que ultrapassa o teto permitido.</li></ul><p>Em caso de indeferimento, o segurado tem direito a recurso administrativo e, se necessário, à via judicial.</p><p>Para analisar o seu caso concreto, identificar a possibilidade de cumulação e evitar erros que possam levar ao indeferimento, a Dra. Amanda Reis está à disposição para orientar e atuar na defesa dos seus direitos.</p>"
  },

  {
    id: 35,
    titulo: "Adicional de insalubridade e periculosidade: quem tem direito e como calcular",
    categoria: "Trabalhista",
    data: "09/12/2026",
    resumo: "Entenda quem tem direito aos adicionais de insalubridade e periculosidade e aprenda a forma de cálculo para garantir a remuneração correta.",
    foto: "blog/imagens/adicional-de-insalubridade-e-periculosidade-quem-tem.jpg",
    conteudo: "<p>O adicional de insalubridade e de periculosidade são verbas previstas na CLT para proteger o trabalhador que exerce atividades em condições especiais de risco à saúde ou à integridade física. Conhecer quem tem direito e a forma de cálculo evita prejuízos e garante a remuneração adequada.</p><h3>Quem tem direito ao adicional de insalubridade?</h3><p>São abrangidos os empregados que trabalham em ambientes ou com agentes que, por sua natureza, intensidade ou forma de contato, podem causar danos à saúde. A caracterização depende de perícia técnica que ateste a exposição a agentes químicos, físicos ou biológicos acima dos limites de tolerância.</p><h3>Quem tem direito ao adicional de periculosidade?</h3><p>É devido ao trabalhador que exerce atividades consideradas perigosas, como operação de explosivos, energia elétrica, inflamáveis ou radiações ionizantes. Também se aplica a quem trabalha em locais com risco iminente de acidente, desde que haja avaliação de risco reconhecida.</p><h3>Como é calculado o adicional de insalubridade?</h3><p>O cálculo parte do salário‑mínimo vigente, aplicando‑se o percentual correspondente ao grau de insalubridade (mínimo, médio ou máximo). O percentual varia de acordo com a gravidade da exposição, sendo que o grau máximo corresponde ao maior percentual. O valor resultante integra a remuneração para fins de férias, 13º salário e FGTS.</p><h3>Como é calculado o adicional de periculosidade?</h3><p>O adicional de periculosidade corresponde a um percentual fixo sobre o salário‑base do empregado, independentemente de gratificações, comissões ou horas extras. O percentual é definido pela legislação e costuma ser de 30 % do salário‑base. Esse valor também integra as parcelas de natureza salarial.</p><h3>Documentação e procedimentos</h3><p>Para pleitear o direito, o trabalhador deve solicitar ao empregador a realização de perícia ou avaliação de risco. Caso a empresa se recuse, é possível ingressar com reclamação trabalhista, apresentando documentos como contrato de trabalho, holerites, laudos técnicos e fotos do ambiente.</p><ul><li>Contrato de trabalho e aditivos</li><li>Holerites que evidenciem o pagamento ou a ausência do adicional</li><li>Laudos periciais ou relatórios de segurança do trabalho</li><li>Comprovantes de exposição ao agente nocivo</li></ul><h3>Principais cuidados</h3><p>É importante observar que o adicional não pode ser acumulado com outro de natureza semelhante; por exemplo, insalubridade e periculosidade não são cumulativos. Além disso, o pagamento deve ser regular, sob pena de obrigação de pagamento retroativo.</p><p>A Dra. Amanda Reis está à disposição para analisar o caso concreto, orientar sobre a documentação necessária e representar o trabalhador na busca dos direitos de forma segura e eficaz.</p>"
  },

  {
    id: 36,
    titulo: "Multiparentalidade: quando a lei reconhece mais de dois pais ou mães",
    categoria: "Familia",
    data: "16/12/2026",
    resumo: "Entenda como a legislação brasileira permite o reconhecimento de mais de dois pais ou mães e quais os passos para garantir esse direito.",
    foto: "blog/imagens/multiparentalidade-quando-a-lei-reconhece-mais-de-dois-pais.jpg",
    conteudo: "<p>A multiparentalidade é o reconhecimento jurídico de mais de duas pessoas como pais ou mães de um mesmo filho, refletindo as novas configurações familiares e garantindo direitos e deveres a todos os envolvidos.</p><h3>O que é multiparentalidade?</h3><p>Trata‑se da possibilidade de que, além dos genitores biológicos, outras pessoas que exercem efetivamente o papel parental sejam reconhecidas legalmente, seja por vínculo afetivo, social ou contratual.</p><h3>Fundamentação legal</h3><p>A Constituição Federal assegura o direito à convivência familiar e o Estatuto da Criança e do Adolescente reconhece a pluralidade de arranjos familiares. A jurisprudência do Superior Tribunal de Justiça tem admitido a inclusão de terceiros como pais ou mães, desde que comprovada a efetiva participação na criação e sustento da criança.</p><h3>Situações mais comuns</h3><p>Os casos que mais chegam aos tribunais incluem:</p><ul><li>Casais homoafetivos que adotam filhos e desejam registrar ambos como pais.</li><li>Famílias reconstituidas, onde padrastos ou madrastas exercem papel parental.</li><li>Casais que utilizam reprodução assistida e registram os dois parceiros como pais.</li><li>Casais que formalizam união estável e desejam constar ambos no registro civil.</li></ul><h3>Procedimento para reconhecimento</h3><p>O reconhecimento da multiparentalidade geralmente segue os seguintes passos:</p><ul><li>Reunir documentos que comprovem a convivência e a responsabilidade parental (certidão de nascimento, comprovantes de residência conjunta, declaração de renda, fotos, etc.).</li><li>Elaborar uma petição inicial fundamentada na Constituição, no ECA e em precedentes jurisprudenciais.</li><li>Apresentar a ação no fórum da comarca de residência da criança.</li><li>Aguardar a decisão judicial, que pode requerer perícia social ou oitiva de testemunhas.</li></ul><h3>Principais cuidados e erros a evitar</h3><p>Para aumentar as chances de sucesso, é fundamental:</p><ul><li>Não deixar de comprovar a efetiva participação no cotidiano da criança.</li><li>Manter toda a documentação atualizada e organizada.</li><li>Evitar a omissão de informações relevantes, como acordos anteriores ou decisões judiciais.</li><li>Buscar orientação jurídica especializada antes de iniciar o processo.</li></ul><p>A Dra. Amanda Reis pode orientar e atuar no seu caso, oferecendo acompanhamento personalizado para garantir o reconhecimento dos direitos de todos os pais e mães envolvidos. Entre em contato e agende uma consulta.</p>"
  },
];
