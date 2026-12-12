import { officialLinks as official } from './sources.js';

// Publication guidance uses the source records reviewed November 30. These are
// editorial workflows, not new client tests or country-wide availability claims.
const pt = {
  'aniimo': {
    title: 'Pokédex de Aniimo: como escolher e comparar criaturas',
    intro: 'Use esta entrada para pesquisar uma criatura e entender o que os dados realmente dizem antes de investir recursos. Os nomes oficiais são preservados em inglês para facilitar a busca na Wiki e no cliente; isso não significa que todo o banco de dados esteja traduzido.',
    points: [
      ['Comece pela identidade e pela forma', 'A revisão de 30 de novembro relacionou 120 nomes únicos do índice inglês oficial às nossas fichas. O arquivo também mantém cinco nomes antigos sem identificação resolvida; eles não contam como espécies confirmadas. Procure pelo nome exato e abra a fonte da forma descrita. Uma imagem parecida ou um número regional não basta para identificar outra criatura.'],
      ['Elemento não substitui a função', 'Compare elementos e função da mesma forma. Uma criatura de suporte não precisa ocupar a mesma vaga de uma atacante, mesmo quando compartilham um elemento. Consulte o texto de cada habilidade: proteção, recuperação e dano podem depender de estados diferentes. Sem conhecer essas condições, uma classificação geral não explica qual escolha serve à sua equipe.'],
      ['Habitat é o início da procura', 'O habitat listado na Wiki indica onde começar, não uma coordenada garantida. Abra a região indicada e confira se a ficha se refere à forma desejada. Horário, clima, condição de desbloqueio e método de obtenção só devem orientar uma rota quando houver evidência específica; não trate uma localização ampla como promessa de encontro imediato.'],
      ['Compare antes de gastar', 'No comparador, selecione duas criaturas e verifique primeiro as diferenças documentadas. Não interprete campo desconhecido como valor zero. Para habilidades com redução de custo ou bônus por estado, confira como o estado é obtido e consumido. As notas de Nimbi, Helion e Lunara mostram por que a condição pode importar mais que um número isolado.'],
      ['O que permanece em aberto', 'Os 120 nomes não representam uma auditoria de todas as variantes, habilidades inatas ocultas ou condições de evolução. Abra a fonte vinculada quando um desses detalhes decidir seu investimento. Para sugerir uma correção, envie o nome, a forma, o campo e a página original; uma lista sem contexto não permite comparar registros com segurança.'],
    ],
    faq: [['Os 125 registros são 125 espécies confirmadas?', 'Não. São 120 nomes associados à Wiki oficial e cinco identidades antigas ainda não resolvidas. Variantes e total de espécies do jogo são questões distintas.'], ['Posso escolher só pelo elemento?', 'Compare também função, forma e condições das habilidades. O mesmo elemento não garante a mesma utilidade.']],
    related: [['Pesquisar o banco de dados (inglês)', '/aniimo/'], ['Entender habitats e regiões', '/pt-br/aniimo-mapa/'], ['Comparar criaturas (inglês)', '/compare/aniimo/']],
    sources: ['officialWiki'],
  },
  'aniimo-mapa': {
    title: 'Mapa de Aniimo: habitat, região e planejamento de rota',
    intro: 'Uma lista de regiões ajuda a organizar a exploração, mas não confirma um ponto de surgimento. Este guia explica como passar da ficha de uma criatura a uma busca útil sem confundir cenário promocional, mapa comunitário e localização documentada.',
    points: [
      ['Defina o objetivo da viagem', 'Escolha primeiro a criatura, material ou atividade que procura. Na ficha da criatura, anote o nome e a forma antes de abrir o habitat. Isso evita planejar uma viagem a partir de uma variante que não corresponde ao seu objetivo. Se a fonte só informa uma região, use essa informação como área inicial de busca, sem inventar uma coordenada.'],
      ['Leia a origem de cada marcador', 'A página de mapa reúne regiões e ligações para ferramentas comunitárias. Um marcador comunitário pode ser uma pista útil, mas sua origem e atualização precisam ser examinadas. Confira o nome da área no cliente e procure condições de horário, clima ou desbloqueio. Ausência de condição publicada não demonstra que a criatura aparece o tempo todo.'],
      ['Separe ilhas de acesso imediato', 'O guia de Whisperwake Isles trata de uma área ligada à expansão de outubro. Conteúdo publicado em uma atualização não significa que todo personagem tenha acesso imediato. Confira a missão ou condição descrita na fonte correspondente antes de seguir uma rota de outra pessoa. Não há aqui medição final da área total do mundo nem tempos de viagem testados.'],
      ['Monte uma rota com pontos de decisão', 'Agrupe objetivos na mesma região apenas quando o caminho estiver acessível ao seu personagem. Marque quais encontros têm condições documentadas e quais são apenas tentativas. Se não encontrar o alvo, registre área, horário, clima e forma procurada antes de repetir o trajeto. Esses dados ajudam a distinguir uma pista incompleta de uma identificação errada.'],
      ['Como enviar uma localização útil', 'Uma correção deve incluir o nome da criatura, a forma, a área visível, a versão e as condições do encontro. Uma captura isolada sem mapa ou contexto não comprova um surgimento recorrente. Use a página de contato para informação editorial; para falha de missão ou acesso, procure o suporte oficial com a mensagem de erro e o servidor.'],
    ],
    faq: [['A região da Wiki garante uma captura?', 'Não. Habitat é uma indicação ampla; coordenada, condições e disponibilidade da forma exigem evidência própria.'], ['O mapa está completo?', 'O site oferece guias de regiões e referências comunitárias. Não apresenta todos os pontos de surgimento ou uma área mundial medida como verificados.']],
    related: [['Mapa e regiões (inglês)', '/map/'], ['Whisperwake Isles (inglês)', '/guides/whisperwake-isles-unlock/'], ['Pesquisar criaturas', '/pt-br/aniimo/']],
    sources: ['officialWiki', 'octoberPartTwoLaunch'],
  },
  'aniimo-recompensas': {
    title: 'Recompensas de Aniimo: elegibilidade, conta e itens ausentes',
    intro: 'Antes de procurar um código, identifique a campanha do item. Pré-registro, reserva de temporada, evento e compra de console têm regras diferentes. Um anúncio antigo comprova a oferta daquela campanha, mas não garante que um jogador novo ainda possa participar ou receber o item.',
    points: [
      ['Identifique a campanha e os prazos', 'Guarde o anúncio original e confira participação, entrega e prazo de retirada separadamente. Registre o fuso horário: uma data de servidor não é automaticamente o horário de Brasília. Confira também se era necessário reservar, cumprir uma missão ou escolher um personagem. Uma lista de itens sem essas regras não basta para demonstrar que sua conta é elegível.'],
      ['Confira personagem e servidor', 'A FAQ oficial de 14 de setembro informa que servidores diferentes mantêm progresso independente. Verifique a conta Aniimo Pass, a conta da plataforma e o servidor do personagem participante. Trocar de aparelho não transfere automaticamente uma participação feita em outro servidor. Consulte o correio e o método de entrega descrito pela campanha, sem presumir que todo prêmio usa um código.'],
      ['Compras antigas de console têm uma etapa extra', 'Segundo a mesma FAQ, os itens de pré-venda de console são enviados ao primeiro personagem da conta de console compradora. É preciso entrar primeiro naquele console para recebê-los; depois, a conta vinculada pode usá-los em outras plataformas no mesmo servidor. Essa regra histórica não confirma que o pacote continue à venda ou que uma compra atual seja elegível.'],
      ['Não crie outra conta para tentar corrigir', 'No console, a FAQ limita a vinculação de um Aniimo Pass existente à janela da primeira entrada. Ignorá-la cria um novo Pass que, pela regra publicada, não pode ser ligado depois ao anterior. O caso de conta beta Steam tem uma opção posterior de Email Link e não deve ser aplicado ao console. Preserve os dados antes de alterar vínculos.'],
      ['Prepare um pedido de suporte', 'Se o prazo de entrega informado terminou, reúna URL da campanha, plataforma, servidor, personagem, horário e mensagem exibida. Para uma compra, use o canal oficial e os comprovantes solicitados ali; não publique recibos ou dados de pagamento em comentários. O endereço publicado na FAQ é support_en@aniimo.com. A equipe deste guia não pode enviar recompensas para sua conta.'],
    ],
    faq: [['Pré-registro é um código ativo?', 'Não necessariamente. Campanhas podem entregar por correio ou outra etapa própria, sem uma sequência digitável.'], ['Vincular contas basta para receber um pacote de console?', 'A FAQ exige primeiro entrar no console da compra para retirar os itens históricos de pré-venda. A vinculação, sozinha, não realiza essa etapa.']],
    related: [['Reserva de temporada e regras', '/pt-br/aniimo-pre-registro/'], ['Verificar códigos', '/pt-br/aniimo-codigos/'], ['Escolher o download', '/pt-br/aniimo-download/']],
    sources: ['pcConsoleSupport'],
  },
  'aniimo-mobile': {
    title: 'Aniimo no Android e iPhone: loja, instalação e conta',
    intro: 'O lançamento mobile foi anunciado para 23 de setembro de 2026. Para instalar hoje, a informação decisiva é a ficha oficial exibida para seu aparelho e sua conta de loja. A data global não garante que todo país, modelo ou versão de sistema seja aceito.',
    points: [
      ['Android: confira a ficha correta', 'Use o link de Google Play fornecido pelo site oficial e confira a conta de loja e o aparelho selecionados. Se a ficha não aparecer, registre a mensagem exata em vez de concluir que o jogo está fora do ar. Região da conta e compatibilidade podem afetar a oferta; um resultado de busca em outro país não confirma instalação no Brasil.'],
      ['iPhone e iPad: leia os requisitos atuais', 'Abra a App Store no próprio dispositivo e confira sistema, compatibilidade e espaço indicado na versão atual. O tamanho inicial do aplicativo não demonstra quanto espaço será necessário depois de recursos adicionais. O guia não promete um valor universal de armazenamento. Para atualização recusada, guarde a mensagem da loja e confira o espaço disponível antes de repetir.'],
      ['Proteja o progresso ao trocar de aparelho', 'Antes de sair do aparelho antigo, anote o Aniimo Pass e o servidor do personagem. A FAQ oficial informa que a mesma conta no mesmo servidor compartilha progresso entre plataformas; servidores diferentes são independentes. Não trate um personagem vazio em outro servidor como perda confirmada. O primeiro vínculo em console tem uma restrição própria que deve ser lida antes de entrar.'],
      ['Separe três tipos de falha', 'Ficha ausente na loja é um problema de disponibilidade ou compatibilidade; instalação interrompida é outro; falha de login acontece depois que o cliente abre. Para instalação, registre sistema e espaço livre. Para login, registre servidor, versão e erro. Consulte avisos oficiais antes de reinstalar; uma publicação antiga sobre manutenção não prova uma interrupção atual.'],
      ['Evite atalhos que não resolvem a causa', 'Não use APK modificado, conta emprestada ou instalador de um teste encerrado para contornar um erro da loja. Este site não hospeda clientes nem verificou todas as combinações de controle Bluetooth. Se precisar de suporte, envie plataforma, modelo, sistema, servidor e erro pelo canal oficial, sem senha ou código de recuperação.'],
    ],
    faq: [['Está disponível para todo aparelho brasileiro?', 'Não fazemos essa afirmação. Verifique Google Play ou App Store com a conta e o dispositivo que você realmente usa.'], ['Trocar de celular apaga o progresso?', 'A regra publicada associa o progresso à mesma conta e ao mesmo servidor. Confira ambos antes de interpretar uma tela de personagem novo como perda.']],
    related: [['Guia de download', '/pt-br/aniimo-download/'], ['Controle no mobile', '/pt-br/aniimo-controle/'], ['Fontes oficiais', '/pt-br/aniimo-site-oficial/']],
    sources: ['googlePlay', 'appStore', 'pcConsoleSupport', 'liveLaunch'],
  },
  'aniimo-launch-tracker': {
    title: 'Aniimo: atualizações, servidores e próximos passos',
    intro: 'Aniimo já foi lançado. Este acompanhamento serve para distinguir uma data histórica, um aviso de atualização, uma prévia futura e um problema de acesso na sua conta. Não é um monitor de disponibilidade em tempo real e não executa testes automáticos de login.',
    points: [
      ['O lançamento não é uma contagem regressiva', 'PC e consoles tiveram lançamento anunciado para 16 de setembro de 2026, e mobile para 23 de setembro. Use essas datas como histórico. Para começar agora, confira a ficha da sua plataforma e as condições do aparelho. Um anúncio de lançamento global não determina sozinho a disponibilidade de cada loja regional nem o estado de um servidor neste momento.'],
      ['Leia o que mudou, com a data correta', 'O conjunto de fontes revisto inclui o aviso de atualização de 26 de novembro e o anúncio da segunda temporada. Ao consultar uma correção, compare plataforma, versão e sintoma com seu caso. Uma nota dizendo que um problema foi corrigido registra uma declaração do desenvolvedor; não comprova que todos os aparelhos deixaram de apresentar o sintoma.'],
      ['Prévia de temporada não é conteúdo já acessível', 'O anúncio da segunda temporada apresenta 10 de dezembro como data futura. Separadamente, a reserva tem condições de participação, entrega e correio que devem ser lidas na campanha. Não use o início de distribuição de um prêmio como horário de abertura dos servidores. Confira o fuso da regra antes de converter um prazo para Brasília.'],
      ['Diagnostique o acesso antes de reinstalar', 'Registre plataforma, servidor, versão, horário e erro. Procure aviso oficial que corresponda ao servidor e à janela atual. Um relato de Reddit ou X ajuda a formular uma hipótese, mas não estabelece uma queda global. Se a loja não oferece o aplicativo, comece pela disponibilidade regional; se o cliente abre e recusa login, investigue a etapa de acesso.'],
      ['Escolha a próxima ação pelo problema', 'Use o download para obter o cliente correto, o guia de recompensas para identificar elegibilidade e a Wiki para pesquisar criaturas. Para conta e entrega, preserve mensagens e procure suporte oficial. Não publicamos um indicador verde de servidor sem medição nem transformamos ausência de aviso em garantia de funcionamento.'],
    ],
    faq: [['Aniimo ainda está para ser lançado?', 'Não. As datas de setembro são históricas; anúncios de temporadas futuras não alteram o lançamento do jogo.'], ['Esta página confirma servidor online?', 'Não. Ela organiza avisos e passos de diagnóstico; o estado atual exige evidência do servidor e do horário relevantes.']],
    related: [['Data e disponibilidade', '/pt-br/aniimo-data-de-lancamento/'], ['Reserva da temporada', '/pt-br/aniimo-pre-registro/'], ['Notas da segunda temporada (inglês)', '/guides/aniimo-season-2/']],
    sources: ['liveLaunch', 'novemberTwentySixUpdate', 'seasonTwoAnnouncement'],
  },
  'aniimo-data-de-lancamento': {
    title: 'Data de lançamento de Aniimo e disponibilidade por plataforma',
    intro: 'Aniimo teve lançamento anunciado para PC e consoles em 16 de setembro de 2026 e para iOS e Android em 23 de setembro de 2026. Essas datas respondem quando o jogo foi lançado; para saber se você pode jogar hoje, confira a loja, o aparelho, a conta e o servidor.',
    points: [
      ['PC: data e cliente são perguntas diferentes', 'Steam e Epic Games Store são as rotas oficiais de PC reunidas neste guia. Abra a ficha correta e confira os requisitos publicados para a versão atual. Não use arquivos de uma beta encerrada como substituto do cliente lançado. A data de setembro não demonstra que um computador específico atende aos requisitos nem que um instalador republicado é legítimo.'],
      ['Consoles: confira o modelo e a conta', 'A FAQ oficial lista PS5 e PS5 Pro, não PS4. Antes da primeira entrada no console, confira se pretende vincular um Aniimo Pass existente: a FAQ limita essa operação à janela inicial. Ignorar essa etapa não é equivalente à exceção de vinculação posterior descrita para a beta Steam. Não teste um vínculo criando contas aleatórias.'],
      ['Mobile: a loja regional decide a oferta', 'A data de 23 de setembro não garante instalação em qualquer Android, iPhone ou país. Consulte Google Play ou App Store com a conta habitual e o dispositivo real. Guarde a mensagem quando a ficha estiver indisponível. Uma falha de compatibilidade, falta de espaço e erro de login pedem investigações diferentes, mesmo que apareçam depois do lançamento.'],
      ['Progresso compartilhado exige o mesmo servidor', 'Segundo a FAQ, a mesma conta no mesmo servidor compartilha progresso entre plataformas. Servidores diferentes têm progresso independente; no PlayStation, a região da PSN determina o servidor. Confira essa associação antes de migrar. Uma lista de plataformas confirmadas não significa que todos os personagens possam ser movidos livremente entre regiões.'],
      ['Não confunda expansão com novo lançamento', 'Anúncios de atualização ou temporada têm calendário próprio. O anúncio da segunda temporada aponta 10 de dezembro como conteúdo futuro em relação à revisão de 30 de novembro. Reserva, distribuição de recompensa e acesso ao conteúdo são etapas diferentes. Para qualquer horário, volte ao anúncio original e confira o fuso em vez de assumir meia-noite no Brasil.'],
    ],
    faq: [['Quando Aniimo foi lançado?', 'PC e consoles: 16 de setembro de 2026. iOS e Android: 23 de setembro de 2026, segundo o anúncio oficial de lançamento.'], ['A data global garante acesso no meu país?', 'Não. Disponibilidade da loja, compatibilidade do aparelho e servidor devem ser conferidos separadamente.']],
    related: [['Download oficial', '/pt-br/aniimo-download/'], ['Instalação mobile', '/pt-br/aniimo-mobile/'], ['Atualizações após o lançamento', '/pt-br/aniimo-launch-tracker/']],
    sources: ['liveLaunch', 'pcConsoleSupport', 'seasonTwoAnnouncement'],
  },
  'aniimo-site-oficial': {
    title: 'Site oficial de Aniimo: qual fonte usar para cada dúvida',
    intro: 'O site oficial do jogo é aniimo.com. Aniimo.games é um guia independente, sem acesso à sua conta e sem poder para distribuir itens. Use esta página para escolher entre notícia, Wiki, loja e suporte, em vez de tratar todos os links como provas da mesma coisa.',
    points: [
      ['Notícias para campanhas e mudanças', 'Comece pelo site oficial para localizar o anúncio de uma campanha, manutenção ou atualização. Abra o texto original e anote publicação, plataforma, servidor e fuso horário. Um título compartilhado em rede social pode omitir uma condição importante. Um anúncio antigo continua sendo histórico útil, mas não comprova que a participação ou retirada de prêmio esteja aberta hoje.'],
      ['Wiki para a forma exata da criatura', 'Use a Wiki oficial para nomes, elementos, funções, habilidades e habitats publicados. Confira a forma da ficha antes de transportar um número para outra variante. O índice observado em 30 de novembro corresponde a 120 nomes únicos relacionados neste site, mas isso não resolve automaticamente todas as evoluções ou habilidades ocultas. Campo não publicado deve continuar desconhecido.'],
      ['Loja para instalar no seu aparelho', 'Siga os destinos Steam, Epic Games Store, PlayStation, Xbox, Google Play ou App Store vinculados pelo site oficial. Confira a conta regional e a compatibilidade na própria ficha. Não use o primeiro resultado de busca como prova de autenticidade. Um espelho de APK, venda de chave antiga ou arquivo de beta não substitui o caminho oficial do cliente atual.'],
      ['FAQ para conta, vínculo e entrega', 'A FAQ de PC e consoles, publicada em 14 de setembro, explica a janela inicial de vínculo no console, a exceção Steam beta, progresso por servidor e compras históricas. Leia a seção aplicável à sua plataforma; não misture essas regras. O suporte em inglês publicado ali é support_en@aniimo.com. Para envio de dados de conta, use apenas o canal oficial.'],
      ['Como reconhecer um pedido suspeito', 'Este guia não pede senha, código de recuperação, pagamento ou instalação de arquivo para liberar um presente. Se uma mensagem prometer itens, procure a campanha original e compare o domínio antes de inserir qualquer dado. Para corrigir nosso conteúdo, envie a URL original e o trecho divergente pela página de contato; não publique informações privadas de sua conta.'],
    ],
    faq: [['Aniimo.games é o site oficial?', 'Não. É um guia independente. O site oficial do jogo é aniimo.com e a Wiki oficial usa wiki.aniimo.com.'], ['Onde resolvo uma recompensa ausente?', 'Verifique as regras originais e a conta participante; depois use o suporte oficial. Este guia não tem acesso ao seu inventário.']],
    related: [['Como baixar', '/pt-br/aniimo-download/'], ['Recompensas e suporte', '/pt-br/aniimo-recompensas/'], ['Fontes e política editorial (inglês)', '/sources/']],
    sources: ['website', 'officialWiki', 'pcConsoleSupport'],
  },
  'aniimo-download': {
    title: 'Baixar Aniimo: escolha a loja e preserve sua conta',
    intro: 'Escolha o dispositivo antes de baixar. No PC, use Steam ou Epic Games Store; nos consoles, as fichas oficiais PlayStation e Xbox; em celulares, Google Play ou App Store. Este guia não fornece instalador próprio nem usa um arquivo de beta como alternativa ao cliente lançado.',
    points: [
      ['PC: obtenha e repare pelo caminho oficial', 'Abra a loja oficial e confira os requisitos atuais antes de instalar. Se o cliente já estiver presente, prefira as ferramentas de verificação ou reparo fornecidas para ele. A FAQ oficial observa que a verificação de recursos em 94% não significa, sozinha, travamento. Registre a mensagem e a atividade do processo antes de repetir operações ou apagar arquivos.'],
      ['Console: resolva o vínculo antes da primeira entrada', 'A FAQ informa que um Aniimo Pass existente só pode ser vinculado pela janela inicial do console. Ignorar a janela cria um novo Pass que não pode depois ser ligado ao anterior pela regra publicada. No PlayStation, confira também a região da PSN, que determina o servidor. Não avance apenas para testar se pretende preservar um personagem existente.'],
      ['Steam beta tem uma regra distinta', 'Para a conta usada na beta Steam, a FAQ descreve a opção posterior Email Link caso o convite inicial tenha sido ignorado. Isso não transforma o console em um vínculo reversível. Antes de começar em outra plataforma, confirme conta e servidor; somente a mesma conta no mesmo servidor compartilha progresso segundo a documentação.'],
      ['Mobile: use a ficha do seu dispositivo', 'Consulte a loja com sua conta habitual e leia os requisitos de sistema e espaço. O tamanho da transferência inicial não é necessariamente o espaço total após recursos adicionais. Se a ficha não aparecer, guarde país da conta, modelo e mensagem. Uma oferta vista em outro país não comprova que o aplicativo será instalado no seu aparelho.'],
      ['Escolha a correção pela etapa que falhou', 'Loja indisponível, download interrompido, instalação recusada e erro de login são problemas diferentes. Anote plataforma, sistema, versão, servidor e erro antes de procurar suporte. Não use APK modificado nem instalador de terceiros para contornar uma falha desconhecida. O suporte publicado na FAQ é support_en@aniimo.com; não envie senhas nem códigos de recuperação.'],
    ],
    faq: [['Preciso de um instalador de terceiros?', 'Não recomendamos esse caminho. Use as lojas oficiais ligadas pelo site do jogo e as ferramentas de reparo do cliente correspondente.'], ['O download garante que meu personagem apareça?', 'Não. Para recuperar o progresso, confirme a mesma conta e o mesmo servidor, além das regras de vínculo da plataforma.']],
    related: [['Android e iPhone', '/pt-br/aniimo-mobile/'], ['Entender a disponibilidade', '/pt-br/aniimo-data-de-lancamento/'], ['Fontes oficiais', '/pt-br/aniimo-site-oficial/']],
    sources: ['steam', 'epic', 'googlePlay', 'appStore', 'pcConsoleSupport'],
  },
  'aniimo-codigos': {
    title: 'Códigos de Aniimo: verificação, resgate e erros',
    intro: 'Nenhuma sequência de resgate está verificada para publicação nos registros que examinamos até 30 de novembro de 2026. Isso descreve a evidência deste guia, não prova que não existam códigos em outros lugares. Não preenchemos listas de ativos ou expirados com exemplos inventados.',
    points: [
      ['Verifique a origem antes de tentar', 'Localize o anúncio original no site oficial ou em um perfil vinculado por ele. Copie a sequência exata e confira validade, fuso, servidor, plataforma e restrições da conta. Uma chave de beta não é automaticamente um código de recompensa do jogo lançado. Um comentário ou título de vídeo sem anúncio original não basta para demonstrar que a oferta é real.'],
      ['Siga as instruções da campanha', 'Não verificamos um caminho universal de menu de resgate. Use a orientação publicada para aquela campanha e a opção exibida na sua versão do cliente. Se houver entrega por correio, confira o personagem e servidor informados. Não entre com sua conta em um formulário de terceiros nem instale arquivos para ativar uma sequência prometida.'],
      ['Código inválido, expirado ou já usado', 'Para erro de sequência, compare espaços e caracteres parecidos com o texto original. Para prazo encerrado, compare o fuso da regra. Para restrição de conta, confira participação anterior e servidor. Se o erro disser já utilizado, verifique a conta original; mudar de dispositivo não comprova direito a uma segunda retirada de um item limitado.'],
      ['Aceitou, mas o item não chegou', 'Guarde a confirmação de resgate, o anúncio e o horário. Confira o prazo de distribuição e o correio do personagem correto antes de insistir. Caso o prazo tenha passado, envie plataforma, servidor e mensagem pelo suporte oficial publicado na FAQ, support_en@aniimo.com. Não inclua senha, recuperação de conta ou dados de cartão em um pedido editorial.'],
      ['Recompensa de campanha não é uma sequência', 'Reserva de temporada, pré-registro, marcos e compras de console seguem regras próprias. Um item listado em notícia antiga não prova que ainda possa ser obtido. Confira primeiro elegibilidade e método de entrega no guia de recompensas. Só publicaríamos uma sequência com origem, recompensa e restrições identificáveis; anúncio e resgate individual não garantem elegibilidade universal.'],
    ],
    faq: [['Há um código ativo confirmado nesta página?', 'Não há sequência verificada para publicação nos nossos registros. Isso não equivale a afirmar que nenhum código existe.'], ['Onde fica o menu de resgate?', 'Não confirmamos um caminho universal. Siga o anúncio original da campanha e a opção disponível no cliente atual.']],
    related: [['Recompensas sem código', '/pt-br/aniimo-recompensas/'], ['Encontrar a fonte original', '/pt-br/aniimo-site-oficial/'], ['Reserva de temporada', '/pt-br/aniimo-pre-registro/']],
    sources: ['website', 'pcConsoleSupport'],
  },
  'aniimo-controle': {
    title: 'Controle em Aniimo: o que testar no PC, console e mobile',
    intro: 'Uma plataforma oficial não comprova todas as funções de um controle. Reconhecer um gamepad, navegar menus, mirar, digitar texto e reconectar durante uma sessão são testes diferentes. Este guia organiza esses testes; não certifica um modelo, layout ou desempenho que não medimos.',
    points: [
      ['PC: registre a configuração de entrada', 'Anote se usa Steam ou Epic, modelo do controle, conexão por cabo ou Bluetooth e configurações de entrada ativas. Se houver comandos duplicados ou ícones trocando, altere uma configuração por vez e compare o mesmo menu. Não apresente a existência de Steam Input como prova de integração nativa completa nem recomende arquivos de configuração desconhecidos como solução garantida.'],
      ['Teste além do movimento', 'Confira câmera, combate, seleção de alvo, interação, mapa, inventário e confirmação de diálogos. Depois verifique campos de texto e telas que exigem cursor. Uma criatura se mover com o analógico demonstra apenas aquela ação. Antes de depender exclusivamente do gamepad, identifique se alguma etapa ainda pede teclado, mouse ou toque e registre onde isso ocorre.'],
      ['Consoles: disponibilidade não é mapa de botões', 'PlayStation e Xbox têm caminhos oficiais, mas os prompts e opções de remapeamento devem ser conferidos no cliente da plataforma. A FAQ de PC e consoles é útil para conta e servidor, não substitui documentação de cada botão. Antes de testar com um personagem existente, respeite a janela inicial de vínculo do Aniimo Pass descrita para console.'],
      ['Celular e Steam Deck exigem avaliação própria', 'Emparelhar um controle Bluetooth ao celular não prova que todos os menus do jogo aceitem entrada por ele. No Steam Deck, observe leitura dos textos, teclado virtual e necessidade de toque, além dos comandos. Não declaramos selo Verified, taxa de quadros ou compatibilidade universal. Uma experiência no PC não resolve automaticamente essas diferenças de dispositivo.'],
      ['Faça um relato reproduzível', 'Informe plataforma, versão do sistema e jogo, controle, conexão e ação que falhou. Descreva resultado esperado e observado, incluindo se o problema aparece após reconectar. Guarde a mensagem e use o suporte oficial quando necessário. Essas informações permitem comparar um caso concreto, enquanto frases como controle não funciona escondem a etapa que precisa ser corrigida.'],
    ],
    faq: [['Controle detectado significa suporte completo?', 'Não. Teste também menus, mapa, texto, combate e reconexão; cada etapa pode ter comportamento diferente.'], ['O guia certifica Steam Deck ou controles Bluetooth?', 'Não. Não publicamos selo, desempenho ou compatibilidade universal sem fonte específica ou teste reproduzível.']],
    related: [['Escolher cliente oficial', '/pt-br/aniimo-download/'], ['Android e iPhone', '/pt-br/aniimo-mobile/'], ['Steam Deck: limites conhecidos (inglês)', '/topics/aniimo-steam-deck/']],
    sources: ['steam', 'pcConsoleSupport'],
  },
};

const es = {
  'aniimo-fecha-de-lanzamiento': {
    title: 'Fecha de lanzamiento de Aniimo y disponibilidad actual',
    intro: 'El lanzamiento anunciado fue el 16 de septiembre de 2026 para PC y consolas y el 23 de septiembre para iOS y Android. Son fechas históricas. Para saber si puedes jugar ahora, comprueba la tienda de tu región, el dispositivo, la cuenta y el servidor.',
    points: [
      ['PC: empieza por el cliente publicado', 'Steam y Epic Games Store son las rutas oficiales de PC recogidas en esta guía. Consulta los requisitos actuales de la ficha antes de instalar. Un cliente de una beta terminada no sustituye la versión publicada. La fecha global de lanzamiento tampoco confirma que un ordenador concreto cumpla los requisitos ni que un instalador compartido por terceros sea auténtico.'],
      ['Consolas: modelo y primera vinculación', 'La FAQ oficial menciona PS5 y PS5 Pro, no PS4. Si ya tienes un Aniimo Pass, revisa la vinculación antes de iniciar por primera vez en consola: la regla publicada la limita a la ventana inicial. Saltarla crea otro Pass que no puede vincularse después al anterior según esa FAQ. No confundas este caso con la excepción de la beta de Steam.'],
      ['Móvil: consulta tu propia tienda', 'El 23 de septiembre no garantiza disponibilidad para cualquier país, versión de Android, iPhone o iPad. Abre Google Play o App Store con tu cuenta habitual y revisa compatibilidad y espacio. Una ficha visible en otro país no confirma que puedas instalarla. Guarda el mensaje exacto si falta el juego o la instalación es rechazada.'],
      ['El progreso depende también del servidor', 'La FAQ de PC y consolas indica que la misma cuenta en el mismo servidor comparte progreso entre plataformas. Los servidores diferentes mantienen progreso independiente. En PlayStation, la región de PSN determina el servidor. Comprueba estos datos antes de cambiar de dispositivo; una pantalla sin tu personaje no demuestra por sí sola que el progreso se haya borrado.'],
      ['Temporada futura y lanzamiento son calendarios distintos', 'El anuncio de la segunda temporada señala el 10 de diciembre como fecha futura respecto a esta revisión del 30 de noviembre. La reserva, el reparto de una recompensa y el acceso al contenido no son el mismo evento. Para horarios y elegibilidad vuelve a las reglas originales; no asumas medianoche local ni conviertas una fecha de entrega en apertura de servidores.'],
    ],
    faq: [['¿Cuándo se lanzó Aniimo?', 'PC y consolas: 16 de septiembre de 2026. iOS y Android: 23 de septiembre, según el anuncio oficial.'], ['¿El lanzamiento global garantiza acceso en mi país?', 'No. Comprueba la tienda regional, la compatibilidad y el servidor por separado.']],
    related: [['Descarga y cuenta', '/es/aniimo-descargar/'], ['Localizar fuentes oficiales', '/es/aniimo-sitio-oficial/'], ['Códigos y recompensas', '/es/aniimo-codigos/']],
    sources: ['liveLaunch', 'pcConsoleSupport', 'seasonTwoAnnouncement'],
  },
  'aniimo-descargar': {
    title: 'Descargar Aniimo: tiendas oficiales, cuenta e instalación',
    intro: 'Elige primero el dispositivo. En PC, utiliza Steam o Epic Games Store; en consolas, las fichas oficiales de PlayStation y Xbox; en móvil, Google Play o App Store. Esta web es una guía independiente: no distribuye instaladores ni necesita tu contraseña para facilitar una descarga.',
    points: [
      ['PC: comprueba requisitos y reparación', 'Abre la ficha oficial y consulta los requisitos de la versión actual antes de instalar. Si ya tienes el cliente, utiliza las herramientas de reparación o verificación correspondientes. La FAQ oficial advierte que una verificación de recursos en el 94 % no significa por sí sola que el proceso esté bloqueado. Conserva el error antes de borrar archivos o repetir operaciones.'],
      ['Consola: revisa la cuenta antes de entrar', 'Si quieres usar un Aniimo Pass existente, la FAQ limita la vinculación en consola a la ventana del primer inicio. Saltarla crea un Pass nuevo que no puede enlazarse después al anterior bajo la regla publicada. En PlayStation, revisa también la región de PSN, que determina el servidor. No avances solo para probar si necesitas conservar un personaje existente.'],
      ['La beta Steam tiene una excepción específica', 'Para la cuenta utilizada en la beta Steam, la FAQ describe una opción posterior Email Link si se ignoró el aviso inicial. Esa excepción no se aplica automáticamente a consola. La misma cuenta en el mismo servidor comparte progreso entre plataformas; distintos servidores mantienen progreso independiente. Comprueba ambos antes de interpretar un personaje nuevo como pérdida de datos.'],
      ['Móvil: consulta la ficha de tu dispositivo', 'Abre Google Play o App Store con tu cuenta habitual. Revisa sistema, compatibilidad y espacio indicados actualmente; el tamaño inicial de descarga no equivale necesariamente al espacio total tras recursos adicionales. Si la ficha no aparece, registra país de la cuenta, modelo y mensaje. No uses un APK modificado ni un cliente de una prueba cerrada como solución.'],
      ['Clasifica el fallo para pedir ayuda', 'Una tienda sin ficha, una descarga interrumpida, una instalación rechazada y un error de acceso requieren comprobaciones distintas. Anota plataforma, sistema, versión del cliente, servidor y mensaje. Consulta avisos oficiales que correspondan a tu caso. La FAQ publica support_en@aniimo.com para soporte; no envíes contraseñas, códigos de recuperación ni datos de tarjeta a esta guía.'],
    ],
    faq: [['¿Necesito descargar un APK externo?', 'No recomendamos ese camino. Usa las tiendas enlazadas desde el sitio oficial y verifica la compatibilidad de tu dispositivo.'], ['¿Instalar en otra plataforma recupera mi personaje?', 'Debes comprobar la misma cuenta y el mismo servidor, además de las condiciones de vinculación de esa plataforma.']],
    related: [['Fecha y disponibilidad', '/es/aniimo-fecha-de-lanzamiento/'], ['Fuentes oficiales', '/es/aniimo-sitio-oficial/'], ['Resolver dudas sobre códigos', '/es/aniimo-codigos/']],
    sources: ['steam', 'epic', 'googlePlay', 'appStore', 'pcConsoleSupport'],
  },
  'aniimo-codigos': {
    title: 'Códigos de Aniimo: verificación, canje y errores',
    intro: 'No hay ninguna cadena de canje verificada para publicar en los registros revisados hasta el 30 de noviembre de 2026. Esto describe la evidencia de esta guía; no demuestra que no existan códigos en otros lugares. No inventamos listas de códigos activos o caducados para completar la página.',
    points: [
      ['Localiza el anuncio original', 'Busca la oferta en el sitio oficial o en una cuenta enlazada por ese sitio. Comprueba la cadena exacta, caducidad y zona horaria, servidor, plataforma y restricciones de cuenta. Una clave para una beta antigua no es automáticamente un código de recompensa del juego publicado. Un comentario o título de vídeo sin condiciones originales no demuestra que el regalo sea válido.'],
      ['Sigue las instrucciones de esa campaña', 'No hemos verificado una ruta universal de menú de canje. Sigue el procedimiento publicado y la opción que aparece en tu versión actual del cliente. Si se indica entrega por correo, revisa el personaje y servidor correspondientes. No introduzcas la contraseña en una página de terceros ni instales archivos para activar un código prometido.'],
      ['Distingue los mensajes de rechazo', 'Ante una cadena inválida, comprueba espacios y caracteres similares con el texto original. Ante caducidad, revisa la zona horaria de las reglas. Ante falta de elegibilidad, comprueba historial de participación, plataforma y servidor. Si ya fue utilizado, revisa la cuenta original; cambiar de dispositivo no prueba que tengas derecho a repetir una recompensa limitada.'],
      ['Si fue aceptado pero falta el objeto', 'Guarda el mensaje de aceptación, la URL de la campaña y la hora. Revisa el periodo de distribución y el correo del personaje antes de repetir intentos. Si ya terminó el plazo publicado, prepara plataforma, servidor y mensaje para support_en@aniimo.com, el soporte indicado en la FAQ oficial. No publiques contraseñas ni información de recuperación de cuenta.'],
      ['Una recompensa no siempre utiliza código', 'Reservas de temporada, prerregistro, hitos y compras de consola siguen reglas propias. Una noticia histórica no garantiza que todavía puedas participar. La FAQ explica, por ejemplo, que los artículos históricos de preventa de consola requieren entrar primero en la consola compradora. Vincular cuentas no realiza esa recogida; tampoco convierte el artículo en una cadena canjeable.'],
    ],
    faq: [['¿Hay un código activo confirmado aquí?', 'No tenemos una cadena verificada para publicar. Esto no equivale a afirmar que no exista ningún código.'], ['¿Dónde está el menú de canje?', 'No confirmamos una ruta universal. Consulta las instrucciones originales de la campaña y la opción de tu cliente actual.']],
    related: [['Encontrar el anuncio original', '/es/aniimo-sitio-oficial/'], ['Descarga y cuenta', '/es/aniimo-descargar/'], ['Reglas de recompensas (inglés)', '/rewards/']],
    sources: ['website', 'pcConsoleSupport'],
  },
  'aniimo-sitio-oficial': {
    title: 'Sitio oficial de Aniimo: noticias, Wiki, tiendas y soporte',
    intro: 'El sitio oficial del juego es aniimo.com. Aniimo.games es una guía independiente, sin acceso a tu cuenta ni capacidad para repartir objetos. Elegir la fuente adecuada permite resolver una duda de instalación o recompensa sin confundir una publicación comunitaria con una regla oficial.',
    points: [
      ['Noticias para campañas y actualizaciones', 'Empieza por el sitio oficial y abre el anuncio completo. Anota fecha de publicación, plataforma, servidor y zona horaria antes de seguir una instrucción. Una captura compartida puede omitir una condición de participación. Una noticia antigua confirma una oferta histórica, pero no que el plazo siga abierto. Las reservas y el reparto de premios pueden tener calendarios distintos.'],
      ['Wiki para identificar una criatura y su forma', 'La Wiki oficial permite consultar nombres, elementos, funciones, habilidades y hábitats publicados. Compara la forma exacta antes de copiar una cifra a otra variante. Nuestra revisión del índice inglés del 30 de noviembre relaciona 120 nombres únicos; no certifica todas las evoluciones o habilidades ocultas. Si un dato no está publicado, no lo conviertas en cero ni en requisito confirmado.'],
      ['Tiendas para instalar y comprobar compatibilidad', 'Sigue los destinos oficiales Steam, Epic Games Store, PlayStation, Xbox, Google Play o App Store. En la ficha correspondiente revisa región de la cuenta, dispositivo y requisitos actuales. El primer resultado de un buscador no es una garantía de autenticidad. Un archivo beta republicado o una venta de claves no demuestra que tengas el cliente o acceso correctos.'],
      ['FAQ para cuenta, servidor y entrega', 'La FAQ de PC y consolas del 14 de septiembre distingue el vínculo inicial de consola de la opción posterior para cuentas de la beta Steam. También explica progreso por servidor y entrega histórica de compras de consola. Lee el caso aplicable a tu plataforma en vez de combinar las reglas. El soporte en inglés publicado allí es support_en@aniimo.com.'],
      ['No confundas soporte con un formulario de premios', 'Esta guía no pide contraseña, recuperación de cuenta ni pago para activar regalos. Ante una promesa, localiza primero sus reglas originales y comprueba el dominio antes de introducir datos. Para corregir nuestro contenido, utiliza la página de contacto con la URL y el campo equivocado. Para acceso a tu personaje o entrega de objetos, utiliza el canal oficial.'],
    ],
    faq: [['¿Aniimo.games es una web oficial?', 'No. Es una guía independiente. El juego utiliza aniimo.com y su Wiki oficial está en wiki.aniimo.com.'], ['¿Todas las fuentes resuelven la misma pregunta?', 'No. Noticias explican campañas, Wiki describe formas, tiendas indican compatibilidad y la FAQ documenta cuenta, servidor y soporte.']],
    related: [['Descarga oficial', '/es/aniimo-descargar/'], ['Comprobar códigos', '/es/aniimo-codigos/'], ['Fecha de lanzamiento', '/es/aniimo-fecha-de-lanzamiento/']],
    sources: ['website', 'officialWiki', 'pcConsoleSupport'],
  },
};

export const iberianReviewRecords = { pt, es };
const sourceLabels = {
  pt: { website: 'Site oficial', officialWiki: 'Wiki oficial', pcConsoleSupport: 'FAQ oficial de PC e consoles — 14 de setembro', liveLaunch: 'Anúncio oficial do lançamento', seasonTwoAnnouncement: 'Anúncio da segunda temporada', novemberTwentySixUpdate: 'Atualização de 26 de novembro', octoberPartTwoLaunch: 'Expansão de outubro', steam: 'Steam oficial', epic: 'Epic Games Store oficial', googlePlay: 'Google Play oficial', appStore: 'App Store oficial' },
  es: { website: 'Sitio oficial', officialWiki: 'Wiki oficial', pcConsoleSupport: 'FAQ oficial de PC y consolas — 14 de septiembre', liveLaunch: 'Anuncio oficial del lanzamiento', seasonTwoAnnouncement: 'Anuncio de la segunda temporada', steam: 'Steam oficial', epic: 'Epic Games Store oficial', googlePlay: 'Google Play oficial', appStore: 'App Store oficial' },
};

const decemberLocaleUpdates = {
 pt: {'aniimo-launch-tracker': [
  ['Segunda temporada: calendário confirmado em 3 de dezembro', 'A atualização de Echoes of the Singing Sea está prevista para 10 de dezembro, após manutenção, sem horário exato de conclusão confirmado. A prévia de 3 de dezembro lista Prismana Frostwingel pelo Companion Handbook e Prismana Malevsera por Season Achievement de 10 de dezembro a 20 de janeiro. Conchkid aparece em Starfrost Wishes de 18 de dezembro a 20 de janeiro; Tempestra em Legendary Journey de 18 de dezembro a 3 de março. São janelas futuras, não provas de acesso em 3 de dezembro.'],
  ['Antes da troca: reivindique a recompensa certa', 'O encerramento da primeira temporada ocorre em 9 de dezembro às 23:00 UTC+0 / 19:00 UTC−4, equivalente a 10 de dezembro às 07:00 UTC+8. Egg Heist fecha 30 minutos antes. Resgate manualmente Holo-Battle Sim e anexos de correio com prazo; Interlink tem uma regra separada de envio por correio. Não converta esses horários em um horário brasileiro sem conferir seu servidor e fuso.'],
  ['Não confunda obtenção com evolução', 'Handbook, Season Achievement, Starfrost Wishes e Legendary Journey são canais distintos. A prévia não informa nível exato da trilha, receita de evolução, probabilidade ou coordenada de captura para cada criatura. Abra a atividade correspondente quando começar; uma imagem promocional não torna todos os alvos capturáveis na natureza.']
 ]},
 es: {'aniimo-fecha-de-lanzamiento': [
  ['Segunda temporada: actualización prevista para el 10 de diciembre', 'La vista previa oficial del 3 de diciembre presenta Echoes of the Singing Sea. La apertura será después del mantenimiento del 10 de diciembre; no se confirma aquí una hora exacta de finalización. Prismana Frostwingel usa Companion Handbook y Prismana Malevsera Season Achievement del 10 de diciembre al 20 de enero. Son ventanas futuras respecto a esta revisión, sin niveles de recompensa ni probabilidades publicados.'],
  ['Conchkid y Tempestra empiezan más tarde', 'Conchkid figura en Starfrost Wishes del 18 de diciembre al 20 de enero; Tempestra en Legendary Journey del 18 de diciembre al 3 de marzo. La fecha de actualización no abre automáticamente todos los premios. Estos canales no establecen una evolución entre criaturas ni una ruta de captura salvaje.'],
  ['Qué reclamar antes del cambio', 'La primera temporada termina el 9 de diciembre a las 23:00 UTC+0 / 19:00 UTC−4, o el 10 a las 07:00 UTC+8: el mismo instante. Egg Heist cierra 30 minutos antes. Reclama Holo-Battle Sim y revisa los adjuntos de correo que caducan; la regla de envío de Interlink es distinta. Comprueba tu servidor antes de convertir los horarios a tu zona local.']
 ]}
};
export function applyIberianPlayerReview(topic) {
  const record = iberianReviewRecords[topic.locale]?.[topic.slug];
  if (!record) return;
  const { sources, related, ...body } = record;
  Object.assign(topic, body, {
    description: record.intro,
    updated: '2026-11-30', checked: '2026-11-30', playerWorkflow: true,
    source: official[sources[0]],
    sourceType: topic.locale === 'pt' ? 'Fontes oficiais e orientação editorial' : 'Fuentes oficiales y orientación editorial',
    links: sources.map(key => [sourceLabels[topic.locale][key], official[key], '']),
    relatedGuides: related,
  });
 const additions = decemberLocaleUpdates[topic.locale]?.[topic.slug];
 if (additions) {
  topic.points = [...additions, ...topic.points];
  topic.updated = '2026-12-03';
  topic.links.unshift([topic.locale === 'pt' ? 'Prévia oficial · 3 de dezembro' : 'Vista previa oficial · 3 de diciembre', 'https://www.aniimo.com/newslist/detail/100372'], [topic.locale === 'pt' ? 'Encerramento da temporada · atualizado em 3 de dezembro' : 'Cierre de temporada · actualizado el 3 de diciembre', 'https://www.aniimo.com/newslist/detail/100359']);
 }

}
