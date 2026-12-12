import { gameInfo, officialLinks, releaseInfo } from "./sources.js";
import { sourceLastChecked } from "./site-meta.js";

export const searchPriorityAniimoIds = ["coraliz", "bubbeep", "piopiota", "geoclaw", "cheekie", "somniwing", "glameep", "glacy"];

export const localizedTopics = [
  {
    locale: "pt",
    slug: "aniimo",
    title: "Aniimo Wiki e Pokédex",
    description: "Consulte a Pokédex de Aniimo em português: criaturas, elementos, regiões, evoluções, habilidades e fontes oficiais.",
    intro: "Use esta entrada em português para encontrar a Pokédex de Aniimo, guias de regiões e informações confirmadas. Nomes oficiais e dados ainda não verificados permanecem identificados separadamente.",
    points: [["Pokédex completa", "Navegue pelas entradas públicas de Aniimo por nome, número, elemento, função, região e estágio."], ["Dados confiáveis", "A Aniimo.games prioriza a Wiki oficial, lojas oficiais e verificações claramente marcadas após o lançamento."], ["Próximos guias", "Consulte o mapa, evolução, download, recompensas e acompanhamento do lançamento em um só lugar."]],
    faq: [["Onde encontrar a Pokédex de Aniimo?", "Abra a base de dados Aniimo.games para pesquisar nomes, elementos, funções, regiões e estágios."], ["Os dados estão confirmados?", "Cada informação segue o status da fonte e dados não verificados continuam marcados como acompanhamento."]],
  },
  {
    locale: "pt",
    slug: "aniimo-mapa",
    title: "Mapa de Aniimo e Regiões",
    description: "Veja o mapa de Aniimo em português com regiões, cenários oficiais, rotas e notas de verificação pós-lançamento.",
    intro: "Este guia reúne as regiões públicas de Aniimo e separa arte oficial de rotas de captura que ainda precisam de confirmação dentro do jogo.",
    points: [["Regiões", "Explore Mistwoods, Echoback Landing, Sea of Flowers e outras regiões acompanhadas pela Wiki."], ["Rotas", "Coordenadas e condições de encontro só entram como confirmadas após evidência oficial ou teste no jogo."], ["Atualizações", "Volte ao mapa depois do lançamento para consultar eventos, condições e notas de rota verificadas."]],
    faq: [["O mapa de Aniimo já está completo?", "As regiões públicas estão indexadas, mas rotas detalhadas e pontos de surgimento dependem de verificação no jogo."], ["Onde ver as regiões?", "Use a página de mapa e os guias individuais de cada região em Aniimo.games."]],
  },
  {
    locale: "pt",
    slug: "aniimo-recompensas",
    title: "Recompensas de Aniimo e Pré-registro",
    description: "Acompanhe recompensas de pré-registro, marcos de campanha, ovo de Susuta e status de resgate de Aniimo no Brasil.",
    intro: "Recompensas confirmadas, códigos digitáveis e itens ainda em acompanhamento são categorias diferentes. Este guia mantém cada uma com sua fonte e status.",
    points: [["Pré-registro", "Confira as recompensas de pré-registro e os marcos da campanha nas lojas oficiais."], ["Códigos", "Um código só é listado como ativo quando uma fonte oficial ou o jogo publica e confirma a sequência."], ["Brasil", "A disponibilidade regional deve ser conferida no Google Play, App Store e site oficial perto do lançamento mobile."]],
    faq: [["As recompensas de pré-registro são códigos?", "Não necessariamente. Recompensas de campanha e códigos resgatáveis são acompanhados separadamente."], ["Onde conferir as recompensas?", "Use o site oficial de Aniimo e as páginas oficiais das lojas disponíveis na sua região."]],
  },
  {
    locale: "pt",
    slug: "aniimo-mobile",
    title: "Aniimo Mobile: Android e iOS",
    description: "Guia brasileiro para baixar Aniimo no Android e iOS, verificar as lojas oficiais, a conta e problemas de disponibilidade regional.",
    intro: "Aniimo já tem caminhos oficiais para iOS e Android. Use esta página para verificar a loja do seu país, a conta correta, o espaço do dispositivo e os próximos passos quando o download não aparece.",
    points: [["Android", "Use o Google Play oficial e confirme o país e o dispositivo da conta; não instale APKs republicados ou modificados."], ["iOS", "Confira a App Store e o site oficial para disponibilidade, requisitos e atualizações da versão instalada."], ["Problemas regionais", "Se a página não aparecer, registre país, aparelho, conta, mensagem de erro e horário antes de procurar suporte oficial."]],
    faq: [["Aniimo está disponível no Android no Brasil?", "Verifique diretamente o Google Play com a conta e o dispositivo corretos; a disponibilidade pode variar por país e aparelho."], ["É seguro baixar Aniimo APK?", "A Aniimo.games recomenda usar apenas Google Play, App Store ou links oficiais, nunca APKs modificados."]],
  },
  {
    locale: "pt",
    slug: "aniimo-launch-tracker",
    title: "Aniimo Launch Tracker em Português",
    description: "Acompanhe o status atual de Aniimo, servidores, plataformas, recompensas, códigos e verificações em português do Brasil.",
    intro: "Este acompanhamento reúne datas oficiais, verificações de servidor e tarefas pós-lançamento para PC, consoles e mobile, sem transformar rumores de comunidade em fatos.",
    points: [["Datas", `PC e consoles são acompanhados para ${releaseInfo.pcConsole}; mobile iOS e Android para ${releaseInfo.mobile}.`], ["Servidores", "Status de login, carregamento e incidentes deve ser ligado a um anúncio oficial ou evidência com horário."], ["Depois do lançamento", "Rotas, códigos, conta compartilhada e modos multiplayer serão atualizados quando houver confirmação reproduzível."]],
    faq: [["Qual é a data de lançamento de Aniimo?", `Acompanhe ${releaseInfo.pcConsole} para PC e consoles e ${releaseInfo.mobile} para mobile.`], ["Onde ver problemas no lançamento?", "Use o painel de lançamento e as páginas de problemas conhecidos com fonte e horário da verificação."]],
  },
  {
    locale: "pt",
    slug: "aniimo-pre-registro",
    title: "Aniimo Pre Registro e Recompensas",
    description: "Guia em português sobre as antigas recompensas de pré-registro de Aniimo, lojas oficiais, conta e status de entrega no Brasil.",
    intro: "O pré-registro é uma campanha anterior. Esta página explica como verificar a entrega de recompensas, a conta e a loja oficial sem confundir uma recompensa de campanha com um código ativo.",
    points: [
      ["Onde verificar", "Use o site oficial de Aniimo, o Google Play e a App Store quando a página estiver visível na sua região."],
      ["Entrega", "Confirme a mesma conta, a elegibilidade da campanha e o correio dentro do jogo antes de considerar uma recompensa ausente."],
      ["Códigos", "Pré-registro não é automaticamente um código resgatável. Um código só deve ser listado quando uma fonte oficial publicar a sequência."],
    ],
    faq: [
      ["Onde verificar as recompensas de pré-registro de Aniimo?", "Use a conta e as lojas oficiais associadas à campanha e confira o correio dentro do jogo."],
      ["Pré-registro e código são a mesma coisa?", "Não. Recompensas de campanha e códigos ativos são acompanhados separadamente até existir confirmação oficial."],
      ["O que fazer se a recompensa não aparecer?", "Confirme a conta, a região, a versão atual do jogo e o status da campanha antes de abrir um chamado de suporte."],
    ],
  },
  {
    locale: "fr",
    slug: "aniimo-date-de-sortie",
    title: "Aniimo Date de Sortie",
    description: "Suivez la date de sortie d'Aniimo, les plateformes confirmees, Steam, PS5, Xbox, iOS, Android et les liens officiels.",
    intro: "Cette page repond aux recherches francaises autour de la date de sortie d'Aniimo. Elle garde les dates officielles separees des heures de lancement, qui peuvent varier selon les plateformes et les regions.",
    points: [
      ["Date PC et consoles", `Aniimo.games suit le lancement PC et consoles pour le ${releaseInfo.pcConsole}.`],
      ["Date mobile", `Le lancement mobile iOS et Android est suivi pour le ${releaseInfo.mobile}.`],
      ["Sources officielles", "Utilisez le site officiel, Steam, Epic Games Store, PlayStation, Xbox, App Store et Google Play pour verifier la disponibilite."],
    ],
    faq: [
      ["Quelle est la date de sortie d'Aniimo ?", `La date suivie est ${releaseInfo.pcConsole} pour PC et consoles, puis ${releaseInfo.mobile} pour mobile.`],
      ["Aniimo sort-il sur PS5 et Xbox ?", "Aniimo.games suit les pages officielles PlayStation 5 et Xbox, mais les horaires exacts doivent etre verifies sur les boutiques."],
    ],
  },
  {
    locale: "fr",
    slug: "aniimo-jeu",
    title: "Aniimo Jeu, Plateformes et Gameplay",
    description: "Decouvrez Aniimo en francais: jeu open-world free-to-play, creatures, Twine, plateformes, date de sortie et guides officiels.",
    intro: "Les recherches francaises comme Aniimo jeu, Aniimo jeux ou Aniimo jeu video demandent une vue simple du jeu. Cette page resume les informations confirmees sans transformer les rumeurs en faits.",
    points: [
      ["Genre confirme", "Aniimo est suivi comme un RPG open-world free-to-play centre sur la capture de creatures."],
      ["Systemes principaux", "Les systemes confirmes incluent les Aniipods, Twine, Homeland, RV, defis en temps reel et Egg Heist."],
      ["Ou commencer", "Commencez par la date de sortie, les plateformes, le guide de telechargement et la base de donnees Aniimo."],
    ],
    faq: [
      ["Quel type de jeu est Aniimo ?", "Aniimo est presente comme un RPG open-world free-to-play avec capture et collection de creatures."],
      ["Aniimo a-t-il une page en francais ?", "Cette page sert de point d'entree francais vers les guides Aniimo.games et les sources officielles."],
    ],
  },
  {
    locale: "de",
    slug: "wann-kommt-aniimo",
    title: "Wann Kommt Aniimo Raus?",
    description: "Pruefe den Aniimo Release, PC, Konsole, Steam, PS5, Xbox, Mobile und offizielle Download-Quellen.",
    intro: "Wann kommt Aniimo raus? Diese Seite zeigt die bestaetigten PC-, Konsolen- und Mobile-Termine und trennt offizielle Kalenderdaten von noch nicht bestaetigten Uhrzeiten.",
    points: [
      ["PC und Konsole", `Aniimo.games verfolgt den PC- und Konsolenstart fuer ${releaseInfo.pcConsole}.`],
      ["Mobile", `Der Mobile-Start fuer iOS und Android wird fuer ${releaseInfo.mobile} verfolgt.`],
      ["Offizielle Quellen", "Nutze die offizielle Website, Steam, Epic Games Store, PlayStation, Xbox, App Store und Google Play fuer die finalen Angaben."],
    ],
    faq: [
      ["Wann kommt Aniimo raus?", `Aniimo.games verfolgt ${releaseInfo.pcConsole} fuer PC und Konsole und ${releaseInfo.mobile} fuer Mobile.`],
      ["Ist Aniimo auf Steam?", "Ja. Aniimo.games verlinkt die offizielle Steam-Seite fuer PC-Wishlist und Launch-Tracking."],
    ],
  },
  {
    locale: "de",
    slug: "aniimo-spiel",
    title: "Aniimo Spiel, Download und Plattformen",
    description: "Deutschsprachiger Einstieg zu Aniimo Spiel, Download, Plattformen, Gameplay, Beta, Codes und offiziellen Quellen.",
    intro: "Deutsche Suchanfragen wie Aniimo Spiel, Aniimo spielen und wo kann man Aniimo spielen brauchen einen klaren Einstieg. Diese Seite fuehrt zu offiziellen Plattformen und source-safe Guides.",
    points: [
      ["Spielprofil", "Aniimo wird als free-to-play creature-catching open-world RPG verfolgt."],
      ["Plattformen", "Aniimo.games verfolgt PC, PlayStation 5, Xbox, iOS und Android als offizielle Plattformpfade."],
      ["Sicherer Download", "Vermeide APK-Mirrors, Torrents, Key-Verkaeufe und inoffizielle Installer vor dem offiziellen Launch."],
    ],
    faq: [
      ["Wo kann man Aniimo spielen?", "Nutze offizielle Plattformseiten wie Steam, Epic Games Store, PlayStation, Xbox, App Store, Google Play oder die offizielle Aniimo-Website."],
      ["Ist Aniimo kostenlos?", "Aniimo wird durch offizielle Storefront-Sprache als free-to-play verfolgt; optionale Economy-Details muessen nach Launch verifiziert werden."],
    ],
  },
  {
    locale: "pt",
    slug: "aniimo-data-de-lancamento",
    title: "Aniimo Data de Lancamento",
    description: "Acompanhe em portugues a data de lancamento de Aniimo, PC, consoles, mobile, Steam, PS5, Xbox, iOS, Android e fontes oficiais.",
    intro: "Esta pagina responde buscas em portugues sobre a data de lancamento de Aniimo. Ela separa datas oficiais de horarios exatos, que ainda podem variar por plataforma, loja e regiao.",
    points: [
      ["PC e consoles", `Aniimo.games acompanha o lancamento de PC e consoles para ${releaseInfo.pcConsole}.`],
      ["Mobile", `O lancamento mobile para iOS e Android e acompanhado para ${releaseInfo.mobile}.`],
      ["Fontes oficiais", "Use o site oficial, Steam, Epic Games Store, PlayStation, Xbox, App Store e Google Play para confirmar disponibilidade."],
    ],
    faq: [
      ["Qual e a data de lancamento de Aniimo?", `Aniimo.games acompanha ${releaseInfo.pcConsole} para PC e consoles e ${releaseInfo.mobile} para mobile.`],
      ["Aniimo tera download no Brasil?", "A disponibilidade regional deve ser confirmada nas lojas oficiais e no site oficial perto do lancamento."],
    ],
  },
  {
    locale: "es",
    slug: "aniimo-fecha-de-lanzamiento",
    title: "Aniimo Fecha de Lanzamiento",
    description: "Consulta en espanol la fecha de lanzamiento de Aniimo, plataformas, descarga oficial, Steam, PS5, Xbox, iOS y Android.",
    intro: "Esta pagina sirve como entrada en espanol para las busquedas sobre Aniimo, su fecha de lanzamiento, plataformas y descarga segura. Mantiene las fechas oficiales separadas de los horarios exactos pendientes.",
    points: [
      ["PC y consolas", `Aniimo.games sigue el lanzamiento de PC y consolas para ${releaseInfo.pcConsole}.`],
      ["Mobile", `El lanzamiento mobile para iOS y Android se sigue para ${releaseInfo.mobile}.`],
      ["Descarga segura", "Usa el sitio oficial y las tiendas oficiales; evita APKs, torrents e instaladores no oficiales."],
    ],
    faq: [
      ["Cuando sale Aniimo?", `Aniimo.games sigue ${releaseInfo.pcConsole} para PC y consolas y ${releaseInfo.mobile} para mobile.`],
      ["Donde descargar Aniimo?", "Usa Steam, Epic Games Store, PlayStation, Xbox, App Store, Google Play o el sitio oficial de Aniimo."],
    ],
  },
  {
    locale: "es",
    slug: "aniimo-descargar",
    title: "Aniimo Descargar y Fuentes Oficiales",
    description: "Guia en espanol para descargar Aniimo de forma segura usando Steam, Epic Games Store, PlayStation, Xbox, App Store, Google Play y fuentes oficiales.",
    intro: "Esta pagina responde busquedas en espanol como descargar Aniimo, Aniimo download y Aniimo APK. El objetivo es enviar a los jugadores hacia tiendas oficiales y separar la disponibilidad real de enlaces no verificados.",
    points: [
      ["Fuentes oficiales", "Usa Steam, Epic Games Store, PlayStation, Xbox, App Store, Google Play o el sitio oficial de Aniimo cuando el acceso este disponible."],
      ["Fechas por plataforma", `PC y consolas se siguen para ${releaseInfo.pcConsole}; mobile iOS y Android se sigue para ${releaseInfo.mobile}.`],
      ["Evita instaladores falsos", "No uses APKs, torrents, clientes beta republicados ni enlaces de descarga de terceros antes de verificar la fuente oficial."],
    ],
    faq: [
      ["Donde puedo descargar Aniimo?", "Usa el sitio oficial de Aniimo o las tiendas oficiales vinculadas desde Aniimo.games."],
      ["Es seguro descargar Aniimo APK?", "Aniimo.games no recomienda APKs de terceros. Usa Google Play o fuentes oficiales."],
    ],
  },
  {
    locale: "es",
    slug: "aniimo-codigos",
    title: "Aniimo Codigos y Recompensas",
    description: "Consulta en espanol el estado de codigos de Aniimo, recompensas de pre-registro, regalos de lanzamiento y reglas de verificacion.",
    intro: "Las busquedas de codigos necesitan una respuesta clara: recompensas confirmadas no son lo mismo que codigos activos. Esta pagina mantiene separados los codigos canjeables, recompensas y pruebas posteriores al lanzamiento.",
    points: [
      ["Estado actual", "Aniimo.games no marca un codigo como activo hasta que aparece en una fuente oficial o dentro del juego."],
      ["Recompensas confirmadas", "Las recompensas de pre-registro y hitos se siguen por separado de los codigos escritos."],
      ["Despues del lanzamiento", "Cada codigo debe tener recompensa, fecha, fuente, plataforma probada y ultima verificacion."],
    ],
    faq: [
      ["Hay codigos activos de Aniimo?", "Aniimo.games solo lista codigos activos cuando una fuente oficial o el juego los confirma."],
      ["Las recompensas de pre-registro son codigos?", "No necesariamente. Las recompensas y los codigos canjeables se siguen por separado."],
    ],
  },
  {
    locale: "es",
    slug: "aniimo-sitio-oficial",
    title: "Aniimo Sitio Oficial y Enlaces",
    description: "Encuentra en espanol el sitio oficial de Aniimo, Wiki oficial, tiendas verificadas y enlaces seguros para lanzamiento, descarga y codigos.",
    intro: "Las busquedas del sitio oficial son busquedas de confianza. Esta pagina ayuda a encontrar rutas verificadas sin reemplazar las fuentes oficiales ni promover enlaces republicados.",
    points: [
      ["Sitio oficial", "Usa el sitio oficial de Aniimo para noticias, campanas, registro y enlaces de plataforma."],
      ["Wiki oficial", "La Wiki oficial es la fuente preferida para nombres, numeros y descripciones publicas de Aniimo."],
      ["Tiendas verificadas", "Steam, Epic Games Store, PlayStation, Xbox, App Store y Google Play deben usarse para disponibilidad por plataforma."],
    ],
    faq: [
      ["Cual es el sitio oficial de Aniimo?", "Aniimo.games dirige a los usuarios hacia el sitio oficial, la Wiki oficial y las tiendas verificadas desde su archivo de fuentes."],
      ["Debo confiar en enlaces de terceros?", "No para descargas, codigos o beta keys. Usa fuentes oficiales siempre que sea posible."],
    ],
  },
  {
    locale: "pt",
    slug: "aniimo-download",
    title: "Aniimo Download e Fontes Oficiais",
    description: "Guia em portugues para baixar Aniimo com seguranca usando Steam, Epic Games Store, PlayStation, Xbox, App Store, Google Play e fontes oficiais.",
    intro: "Esta pagina responde buscas em portugues como Aniimo download, baixar Aniimo e Aniimo APK. Ela direciona jogadores para lojas oficiais e mantem links nao verificados fora do caminho principal.",
    points: [
      ["Fontes oficiais", "Use Steam, Epic Games Store, PlayStation, Xbox, App Store, Google Play ou o site oficial de Aniimo quando o acesso estiver disponivel."],
      ["Datas por plataforma", `PC e consoles sao acompanhados para ${releaseInfo.pcConsole}; mobile iOS e Android e acompanhado para ${releaseInfo.mobile}.`],
      ["Evite arquivos nao oficiais", "Nao use APKs de terceiros, torrents, clientes beta republicados ou instaladores modificados."],
    ],
    faq: [
      ["Onde baixar Aniimo?", "Use o site oficial de Aniimo ou as lojas oficiais vinculadas no Aniimo.games."],
      ["Aniimo APK e seguro?", "Aniimo.games nao recomenda APKs de terceiros. Use Google Play ou fontes oficiais."],
    ],
  },
  {
    locale: "pt",
    slug: "aniimo-codigos",
    title: "Aniimo Codigos e Recompensas",
    description: "Acompanhe em portugues codigos de Aniimo, recompensas de pre-registro, presentes de lancamento e regras de verificacao.",
    intro: "Buscas por codigos crescem perto do lancamento, mas recompensas confirmadas nao devem virar codigos ativos sem prova oficial. Esta pagina separa codigos, recompensas e verificacao.",
    points: [
      ["Estado atual", "Aniimo.games so marca um codigo como ativo quando uma fonte oficial ou o jogo confirma o codigo."],
      ["Recompensas separadas", "Recompensas de pre-registro, marcos e presentes de campanha ficam separadas de codigos digitaveis."],
      ["Depois do lancamento", "Cada codigo deve registrar recompensa, data, fonte, plataforma testada e ultima verificacao."],
    ],
    faq: [
      ["Existem codigos ativos de Aniimo?", "Aniimo.games lista codigos ativos apenas quando fontes oficiais ou o jogo confirmam."],
      ["Recompensas de pre-registro sao codigos?", "Nao necessariamente. Recompensas e codigos resgataveis sao rastreados separadamente."],
    ],
  },
  {
    locale: "pt",
    slug: "aniimo-site-oficial",
    title: "Aniimo Site Oficial e Links",
    description: "Encontre em portugues o site oficial de Aniimo, Wiki oficial, lojas verificadas e links seguros para lancamento, download e codigos.",
    intro: "Buscas pelo site oficial sao buscas de confianca. Esta pagina ajuda leitores em portugues a encontrar fontes verificadas sem tratar repostagens como oficiais.",
    points: [
      ["Site oficial", "Use o site oficial de Aniimo para noticias, campanhas, registro e links de plataforma."],
      ["Wiki oficial", "A Wiki oficial e a melhor fonte para nomes, numeros e descricoes publicas de Aniimo."],
      ["Lojas verificadas", "Steam, Epic Games Store, PlayStation, Xbox, App Store e Google Play devem confirmar disponibilidade por plataforma."],
    ],
    faq: [
      ["Qual e o site oficial de Aniimo?", "Aniimo.games direciona usuarios para o site oficial, Wiki oficial e lojas verificadas a partir do arquivo de fontes."],
      ["Posso confiar em links de terceiros?", "Nao para downloads, codigos ou beta keys. Use fontes oficiais sempre que possivel."],
    ],
  },
  {
    locale: "pt",
    slug: "aniimo-controle",
    title: "Aniimo Tem Suporte a Controle? PC, Console e Mobile",
    description: "Confira em portugues o suporte a controle de Aniimo no PC, Xbox, PS5, Steam Deck e mobile, com status de verificacao atual.",
    intro: "Suporte a controle e uma das duvidas mais frequentes de Aniimo apos o lancamento. Esta pagina separa plataformas oficiais de recursos de entrada que ainda precisam de confirmacao oficial ou teste reproduzivel.",
    points: [
      ["PC", "Steam e Epic Games Store sao caminhos oficiais no PC. Mapeamento, vibracao e remapeamento precisam de fonte oficial ou teste reproduzivel."],
      ["Consoles", "Xbox e PlayStation 5 sao acompanhados como plataformas oficiais. O esquema exato de controles precisa ser confirmado no cliente ou por documentacao oficial."],
      ["Mobile e Steam Deck", "Controles touch, Bluetooth e compatibilidade com Steam Deck devem ser verificados separadamente."],
    ],
    faq: [
      ["Aniimo tem suporte a controle?", "Aniimo.games separa os caminhos oficiais de plataforma dos recursos de controle que ainda precisam de confirmacao oficial ou teste reproduzivel."],
      ["Posso jogar Aniimo no Steam Deck?", "Compatibilidade, tamanho do texto e layout de controle no Steam Deck precisam de verificacao separada."],
    ],
  },
  {
    locale: "fr",
    slug: "aniimo-telecharger",
    title: "Aniimo Telecharger et Sources Officielles",
    description: "Guide francais pour telecharger Aniimo en securite avec Steam, Epic Games Store, PlayStation, Xbox, App Store, Google Play et sources officielles.",
    intro: "Cette page repond aux recherches francaises comme telecharger Aniimo, Aniimo download et Aniimo APK. Elle dirige les joueurs vers les boutiques officielles et evite les liens non verifies.",
    points: [
      ["Sources officielles", "Utilisez Steam, Epic Games Store, PlayStation, Xbox, App Store, Google Play ou le site officiel Aniimo quand l'acces est disponible."],
      ["Dates par plateforme", `PC et consoles sont suivis pour le ${releaseInfo.pcConsole}; mobile iOS et Android est suivi pour le ${releaseInfo.mobile}.`],
      ["Eviter les fichiers tiers", "N'utilisez pas d'APK tiers, torrents, faux clients beta ou installateurs modifies."],
    ],
    faq: [
      ["Ou telecharger Aniimo ?", "Utilisez le site officiel Aniimo ou les boutiques officielles liees depuis Aniimo.games."],
      ["Un APK Aniimo tiers est-il sur ?", "Aniimo.games ne recommande pas les APK tiers. Utilisez Google Play ou les sources officielles."],
    ],
  },
  {
    locale: "fr",
    slug: "aniimo-codes",
    title: "Aniimo Codes et Recompenses",
    description: "Suivez en francais les codes Aniimo, recompenses de preinscription, cadeaux de lancement et regles de verification.",
    intro: "Les recherches de codes demandent une reponse prudente. Cette page separe les codes a saisir, les recompenses confirmees et les verifications apres lancement.",
    points: [
      ["Statut actuel", "Aniimo.games ne marque un code actif que lorsqu'une source officielle ou le jeu le confirme."],
      ["Recompenses separees", "Les recompenses de preinscription et de campagne ne sont pas des codes actifs sans chaine officielle."],
      ["Apres lancement", "Chaque code doit avoir recompense, date, source, plateforme testee et derniere verification."],
    ],
    faq: [
      ["Y a-t-il des codes Aniimo actifs ?", "Aniimo.games liste seulement les codes confirmes par une source officielle ou le jeu."],
      ["Les recompenses de preinscription sont-elles des codes ?", "Pas automatiquement. Les recompenses et les codes a saisir sont suivis separement."],
    ],
  },
  {
    locale: "fr",
    slug: "aniimo-site-officiel",
    title: "Aniimo Site Officiel et Liens",
    description: "Trouvez en francais le site officiel Aniimo, le Wiki officiel, les boutiques verifiees et les liens surs pour lancement, telechargement et codes.",
    intro: "Les recherches du site officiel sont des recherches de confiance. Cette page aide les lecteurs francais a trouver les sources verifiees sans remplacer les destinations officielles.",
    points: [
      ["Site officiel", "Utilisez le site officiel Aniimo pour les actualites, campagnes, inscription et liens de plateforme."],
      ["Wiki officiel", "Le Wiki officiel reste la source preferee pour les noms, numeros et descriptions publiques des Aniimo."],
      ["Boutiques verifiees", "Steam, Epic Games Store, PlayStation, Xbox, App Store et Google Play doivent confirmer la disponibilite par plateforme."],
    ],
    faq: [
      ["Quel est le site officiel d'Aniimo ?", "Aniimo.games dirige les utilisateurs vers le site officiel, le Wiki officiel et les boutiques verifiees depuis son archive de sources."],
      ["Faut-il utiliser des liens tiers ?", "Non pour les telechargements, codes ou beta keys. Utilisez les sources officielles quand c'est possible."],
    ],
  },
  {
    locale: "de",
    slug: "aniimo-herunterladen",
    title: "Aniimo Herunterladen und Offizielle Quellen",
    description: "Deutscher Guide zum sicheren Aniimo Download ueber Steam, Epic Games Store, PlayStation, Xbox, App Store, Google Play und offizielle Quellen.",
    intro: "Diese Seite beantwortet deutsche Suchen wie Aniimo herunterladen, Aniimo Download und Aniimo APK. Sie fuehrt zu offiziellen Storefronts und haelt ungepruefte Dateien aus dem Hauptpfad heraus.",
    points: [
      ["Offizielle Quellen", "Nutze Steam, Epic Games Store, PlayStation, Xbox, App Store, Google Play oder die offizielle Aniimo-Website, sobald Zugriff verfuegbar ist."],
      ["Daten nach Plattform", `PC und Konsole werden fuer ${releaseInfo.pcConsole} verfolgt; Mobile iOS und Android fuer ${releaseInfo.mobile}.`],
      ["Keine Drittanbieter-Dateien", "Vermeide APK-Mirrors, Torrents, falsche Beta-Clients und modifizierte Installer."],
    ],
    faq: [
      ["Wo kann ich Aniimo herunterladen?", "Nutze die offizielle Aniimo-Website oder offizielle Stores, die auf Aniimo.games verlinkt sind."],
      ["Ist eine Aniimo APK sicher?", "Aniimo.games empfiehlt keine Drittanbieter-APKs. Nutze Google Play oder offizielle Quellen."],
    ],
  },
  {
    locale: "de",
    slug: "aniimo-codes",
    title: "Aniimo Codes und Belohnungen",
    description: "Pruefe auf Deutsch Aniimo Codes, Vorregistrierungsbelohnungen, Launch-Geschenke und Verifizierungsregeln.",
    intro: "Code-Suchen brauchen eine klare Trennung zwischen bestaetigten Belohnungen und aktiven Einloesecodes. Diese Seite haelt Codes, Rewards und Launch-Tests getrennt.",
    points: [
      ["Aktueller Status", "Aniimo.games markiert einen Code nur als aktiv, wenn eine offizielle Quelle oder das Spiel ihn bestaetigt."],
      ["Belohnungen getrennt", "Vorregistrierungs- und Kampagnenbelohnungen sind keine aktiven Codes ohne offiziellen Code-String."],
      ["Nach Launch", "Jeder Code sollte Belohnung, Datum, Quelle, getestete Plattform und letzte Verifizierung erfassen."],
    ],
    faq: [
      ["Gibt es aktive Aniimo Codes?", "Aniimo.games listet aktive Codes nur, wenn offizielle Quellen oder das Spiel sie bestaetigen."],
      ["Sind Vorregistrierungsbelohnungen Codes?", "Nicht automatisch. Belohnungen und Einloesecodes werden separat verfolgt."],
    ],
  },
  {
    locale: "de",
    slug: "aniimo-offizielle-website",
    title: "Aniimo Offizielle Website und Links",
    description: "Finde auf Deutsch die offizielle Aniimo Website, das offizielle Wiki, verifizierte Stores und sichere Links fuer Launch, Download und Codes.",
    intro: "Suchen nach der offiziellen Website sind Vertrauenssuchen. Diese Seite hilft deutschen Lesern, verifizierte Quellen zu finden, ohne Reposts als offiziell zu behandeln.",
    points: [
      ["Offizielle Website", "Nutze die offizielle Aniimo-Website fuer News, Kampagnen, Registrierung und Plattformlinks."],
      ["Offizielles Wiki", "Das offizielle Wiki ist die bevorzugte Quelle fuer oeffentliche Aniimo-Namen, Nummern und Beschreibungen."],
      ["Verifizierte Stores", "Steam, Epic Games Store, PlayStation, Xbox, App Store und Google Play sollten Plattformverfuegbarkeit bestaetigen."],
    ],
    faq: [
      ["Was ist die offizielle Aniimo Website?", "Aniimo.games fuehrt Nutzer ueber das Quellenarchiv zur offiziellen Website, zum offiziellen Wiki und zu verifizierten Stores."],
      ["Sollte ich Drittanbieter-Links nutzen?", "Nicht fuer Downloads, Codes oder Beta Keys. Nutze offizielle Quellen, wann immer moeglich."],
    ],
  },
  {
    "locale": "de",
    "slug": "aniimo-controller-support",
    "title": "Aniimo Controller Support: Season 2 PC, Deck & DualSense",
    "description": "Set up Aniimo Steam PC input and check Season 2 controller navigation, Steam Deck compatibility, DualSense motion flight and separate mobile support limits.",
    "intro": "Steam PC input troubleshooting starts with the official disable Steam Input, restart and retest path. The December update adds controller navigation improvements, Steam Deck compatibility verification and DualSense motion-control flight.",
    "points": [
      [
        "Steam PC setup",
        "Open Steam Library > Aniimo > Properties > Controller, disable Steam Input, restart and retest native input. This Steam FAQ path does not automatically apply to console or mobile."
      ],
      [
        "Steam macOS and Steam Deck",
        "The official update says the Steam version runs natively on macOS and has passed Steam Deck compatibility verification. Check the current Steam listing for device requirements and per-device settings; this does not guarantee a frame rate."
      ],
      [
        "Controller improvements",
        "The update improves precise item quantities, Home interaction priorities and navigation, button layout responsiveness, radial shortcuts and Party management. Steam Input troubleshooting remains specific to Steam PC."
      ],
      [
        "DualSense",
        "Motion-Control Flight has Steering Wheel and Flight modes, sensitivity and inversion settings, and a neutral-position reset. Existing stick and button controls remain available."
      ],
      [
        "Mobile",
        "Downloads, verification and extraction are faster, the mobile package is smaller and rendering/shader loading is optimized. Device compatibility and Bluetooth controller behavior still need platform-specific checks."
      ]
    ],
    "faq": [
      [
        "What changed for controllers in Season 2?",
        "Precise item quantities, Home interaction priorities, radial shortcuts, Party management and responsiveness across layouts improved in the December update."
      ],
      [
        "Why are Steam button prompts wrong?",
        "Use the official Steam Input troubleshooting path: disable Steam Input in Aniimo Controller properties, restart and retest. Record the controller model, connection and client version if it persists."
      ],
      [
        "Can DualSense control flight by motion?",
        "Yes. The update lists Steering Wheel and Flight modes, sensitivity and inversion controls, and a neutral-position reset. Existing sticks and buttons remain available."
      ],
      [
        "Is mobile Bluetooth support the same as Steam Deck verification?",
        "No. Steam Deck compatibility is confirmed by the update; mobile Bluetooth behavior and per-device mappings require separate checks."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.aniimo.com/newslist/detail/100398",
    "sourceType": "Official Season 2 update notice"
  }
];

export const beginnerTopics = [
  {
    slug: "how-to-catch-aniimo",
    title: "How to Catch Aniimo",
    description: "Learn the confirmed Aniimo catching basics with Aniipods and traps, then find the route, condition and item evidence still needed for each creature.",
    intro: "Catching is one of Aniimo's core live-game loops. Official storefront text confirms Aniipods, traps and timed catching; exact routes, item tiers and success conditions remain creature-specific evidence work.",
    points: [
      ["Use Aniipods", "Official store text describes catching Aniimo with Aniipods. Exact item tiers and catch-rate behavior should be verified from the current client or official guide."],
      ["Watch encounter behavior", "Unique Aniimo may react to environment, weather, phenomena and time of day, so route notes should capture more than a single coordinate."],
      ["Build from evidence", "Use a tested route, condition and item before turning a capture observation into advice. Prismana event availability is not a permanent route claim."],
      ["Record the source", "When a catch route is added, include the region, condition, screenshot or official source, and verification date."],
    ],
    faq: [
      ["Can I catch every Aniimo right away?", "Do not assume every Aniimo is available in every region or condition. Check the current route, condition and source status for the creature you want."],
      ["What should a catch guide include?", "A useful catch guide includes region, route, condition, required item, screenshot evidence and last verified date."],
    ],
  },
  {
    slug: "what-is-twine",
    title: "What Is Twine in Aniimo?",
    description: "Understand Aniimo Twine, the system that lets players become collected Aniimo for puzzles, combat and traversal.",
    intro: "Twine is the transformation-style system that turns collected Aniimo into active tools for exploration, battles, traversal and route solving.",
    points: [
      ["Exploration utility", "Twine can turn an Aniimo's traits into puzzle or traversal options."],
      ["Combat utility", "Role and element tags help identify which Aniimo might support damage, healing, control or break pressure."],
      ["Verification rule", "Exact skill values, cooldowns and route requirements should be added only after official or in-game confirmation."],
    ],
    faq: [
      ["Is Twine confirmed?", "Yes. Official store text describes Twine as a core system for using collected Aniimo abilities."],
      ["Should Twine pages list exact ability values now?", "No. Exact ability values should wait for official details or live-game verification."],
    ],
  },
  {
    "slug": "aniipod-guide",
    "title": "Aniimo Aniipod Guide: Ultra Guarantees & Season 2 Potential",
    "description": "Understand the Season 2 Aniipod Ultra guaranteed catch, recommended attributes of at least 7 Innate Potential and the boundary around Perfect Potential odds.",
    "image": "/images/mechanics/mechanic-aniipod.webp",
    "intro": "Aniipod Ultra guarantees a successful catch with at least 7 points of Innate Potential in the captured Aniimo’s recommended attributes. This December update changes the older Elite Potential guarantee; it does not guarantee every Ultra catch is Perfect.",
    "points": [
      [
        "Updated guarantee",
        "The December 10 update guarantees a successful catch with at least 7 points of Innate Potential in the captured Aniimo's recommended attributes. The earlier description guaranteed at least Elite Potential."
      ],
      [
        "Perfect Potential",
        "The notice also increases the affected Aniimo's chance of Perfect Potential through catching or hatching. It does not give a percentage or guarantee a Perfect catch from every Aniipod Ultra."
      ],
      ["Use an Ultra", "Check that the current item is Aniipod Ultra, then compare the captured Aniimo's recommended attributes with its result. Keep its guarantee separate from the unreported Perfect Potential probability."]
    ],
    "faq": [
      [
        "What does Aniipod Ultra guarantee now?",
        "A successful catch with at least 7 points of Innate Potential in the captured Aniimo’s recommended attributes, according to the December update."
      ],
      [
        "Does Aniipod Ultra guarantee Perfect Potential?",
        "No. The notice says Perfect Potential chances through catching or hatching increase, but gives no exact probability and does not promise Perfect Potential from every Ultra."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.aniimo.com/newslist/detail/100398",
    "sourceType": "Official Season 2 update notice"
  },
  {
    slug: "aniimo-beginner-tips",
    title: "Aniimo Beginner Tips",
    description: "Aniimo beginner tips: start safely on a live platform, use the right account, check rewards and learn catching and Twine without relying on rumor guides.",
    intro: "This beginner page focuses on practical first-session choices: use an official platform, confirm the right account and server, separate rewards from codes, then learn catching and Twine before chasing unverified routes.",
    points: [
      ["Start official", "Use the official Steam, Epic, PS5, Xbox, App Store or Google Play listing. Mobile is live, but storefront visibility can still vary by country and device."],
      ["Confirm account and server", "PC and mobile share data when the same Aniimo account is used, but data on different servers is independent."],
      ["Track rewards separately", "Pre-registration rewards and redeem codes are different. Do not treat rewards as active codes."],
      ["Use the database", "Start with the Aniimo database, then follow region, role and element links for comparison."],
    ],
    faq: [
      ["What should beginners check first?", "Start with the official platform, intended Aniimo account and server, then check rewards, catching, Twine and the database."],
      ["Should beginners use unofficial downloads?", "No. Use official storefronts or the official Aniimo website. Avoid APK mirrors, modified clients and account offers."],
    ],
  },
  {
    slug: "aniimo-first-hour-guide",
    title: "Aniimo First Hour Guide",
    description: "Track the Aniimo first hour after Season 1 Part 2: update safely, confirm account and server, check Whisperwake Isles access, rewards, catching and Twine. Verified status remains source-labeled.",
    intro: "After the Season 1 Part 2 update, your first session should establish a safe client, account and server setup before you chase new-region routes or PvP rankings. This guide separates confirmed setup actions from details that still need a live source check.",
    points: [
      ["1. Update and check issues", "Restart after maintenance, confirm the client version, and review the October 29 known-issues notice before treating a loading, quest, audio or reward problem as a local outage."],
      ["2. Confirm account and server", "Use an official platform and the Aniimo account you intend to keep. PC and mobile share data with the same account, while different servers keep independent data."],
      ["3. Check the new content path", "Review the current client for Whisperwake Isles access, Companion Handbook progression, Home Season tasks and the separate Egg Heist PvP and Spar eligibility rules."],
      ["4. Check rewards and codes separately", "Claim confirmed update or campaign rewards through official systems, but only enter redeem codes that appear on official channels or in-game redemption screens."],
      ["5. Learn catching and Twine", "Use Aniipods and traps for catching, then use Twine as the official transformation-style system for exploration, puzzles and combat."],
      ["6. Use source-labeled routes", "Open the database and region guide before treating a location, weather condition or best build as final. Record screenshots, region, time and platform for new evidence."],
    ],
    faq: [
      ["What should I do first in Aniimo?", "Confirm your official platform, intended account and server, then check rewards, learn catching and Twine, and use the database for source-labeled routes."],
      ["Should the first hour guide include exact best routes?", "Only when current live evidence confirms the route, conditions and screenshots."],
    ],
  },
  {
    slug: "aniimo-reroll-guide",
    title: "Aniimo Reroll Guide",
    description: "Track whether Aniimo rerolling exists, what account details to verify, and why final reroll advice should wait for launch testing.",
    intro: "Reroll intent is high around free-to-play launches, but do not reset or create extra characters before checking the current account, server, reward and first-acquisition rules.",
    points: [
      ["Current status", "No final reroll route is currently confirmed on Aniimo.games."],
      ["What to verify", "Check guest account support, account binding, server choice, first rewards, first Aniimo acquisition, deletion rules and platform restrictions in the current client."],
      ["Safer alternative", "Use best starter and role watchlist pages for planning until live testing proves whether rerolling is useful or possible."],
    ],
    faq: [
      ["Can you reroll in Aniimo?", "Aniimo.games does not confirm rerolling until the current game client shows account, reward and first-acquisition rules."],
      ["What should a reroll guide include?", "A useful reroll guide should include steps, time required, platforms tested, reward sources, account risks and last verified date."],
    ],
  },
  {
    slug: "aniimo-best-settings",
    title: "Aniimo Best Settings",
    description: "Prepare Aniimo best settings checks for graphics, controls, account safety, performance and platform-specific launch options.",
    intro: "Best-settings searches usually come from players already trying the game. This page separates platform-specific checks from settings claims that still need reproducible current-client testing.",
    points: [
      ["Graphics and performance", "Test presets, frame-rate options, resolution scaling, battery settings and device-specific behavior with platform, device and client-version notes."],
      ["Controls and camera", "Check controller support, touch controls, camera sensitivity, aim assist, vibration and accessibility options by platform."],
      ["Account and downloads", "Keep official installer, account binding, notification and store-region settings visible because launch access issues often look like settings problems."],
    ],
    faq: [
      ["What are the best Aniimo settings?", "Best settings should be published only with current-client testing on the named PC, console, iOS or Android device."],
      ["Will this page cover controller settings?", "Yes, controller and touch settings should be added after platform-specific launch testing."],
    ],
  },
  {
    slug: "aniimo-beginner-mistakes",
    title: "Aniimo Beginner Mistakes",
    description: "Avoid common Aniimo beginner mistakes around unofficial downloads, unverified codes, early route claims, rewards and account setup.",
    intro: "Beginner-mistake pages can protect launch users from bad links and bad assumptions. This page focuses on mistakes that are already clear from source policy and launch planning.",
    points: [
      ["Using unofficial downloads", "Avoid APK mirrors, reposted installers and fake beta clients when official store links are available."],
      ["Confusing rewards with codes", "Pre-registration rewards, milestone rewards and typed redeem codes should stay separate until official claim steps are known."],
      ["Trusting unverified routes", "Do not treat screenshots, short clips or community guesses as final spawn tables without region, condition and timestamp evidence."],
    ],
    faq: [
      ["What is the biggest Aniimo beginner mistake?", "Using unofficial downloads or code claims instead of verified official sources remains one of the biggest avoidable mistakes."],
      ["Can this page change after launch?", "Yes. After launch it should add tested mistakes around routing, Twine, rewards, settings and early-game progression."],
    ],
  },
  {
    slug: "aniimo-elements",
    title: "Aniimo Elements Guide",
    description: "Browse Aniimo elements and learn how element pages connect to roles, regions, abilities and launch verification.",
    intro: "Element pages help players compare Aniimo by type before exact launch balance is known. They are useful for browsing the database, finding related detail pages and planning which entries to watch after launch.",
    points: [
      ["Confirmed and unknown fields", "Known entries use confirmed element labels while index-only entries stay marked Unknown."],
      ["Search path", "Element pages connect to detail pages, roles, regions and evolution notes."],
      ["After launch", "Add combat interactions, route requirements and team notes once verified."],
    ],
    faq: [
      ["Are all Aniimo elements known?", "No. Some official index entries still need element verification."],
      ["Will element pages include combat matchups?", "Only after official or live-game data confirms combat interactions and balance behavior."],
    ],
  },
  {
    slug: "aniimo-roles",
    title: "Aniimo Roles Guide",
    description: "Understand Aniimo roles such as DPS, Support, Heal, BREAK and watchlist role labels.",
    intro: "Role pages help readers choose what to track before launch without pretending final combat balance is known.",
    points: [
      ["Known roles", "The database uses labels such as DPS, Support, Heal and BREAK where available."],
      ["Watchlist entries", "Role data stays marked Watchlist when official detail fields are incomplete."],
      ["After launch", "Update role pages with tested team utility, Twine usage and combat notes."],
    ],
    faq: [
      ["Is there a final Aniimo meta yet?", "No. Role pages are pre-launch planning guides until live balance can be tested."],
      ["What roles are tracked?", "Aniimo.games tracks roles such as DPS, Support, Heal, BREAK and watchlist labels where public data is incomplete."],
    ],
  },
];

export const downloadTopics = [
  ["pc", "Aniimo PC Download Status & Safe Install Guide", "Download Aniimo on PC through official storefronts, check system requirements and avoid unofficial installers.", "Use Steam, Epic Games Store or the official website for PC installation."],
  ["mobile", "Aniimo Mobile Download: App Store & Google Play", "Check Aniimo iOS and Android availability by country, use official app stores and avoid APK mirrors.", "Use App Store, Google Play or the official website for mobile availability; mobile is live, while store visibility can vary by country and device."],
  ["ios", "Aniimo iOS Download Guide", "Check Aniimo iOS availability on the official App Store for your country and device, then use the official install path.", "Use the official App Store listing when it is available in your region."],
  ["android", "Aniimo Android Download Guide: Google Play & APK Safety", "Check Aniimo Android availability on Google Play, follow the official install path and avoid APK mirrors.", "Use Google Play and avoid APK mirrors; check availability in your country on September 23."],
  ["ps5", "Aniimo PS5 Download Guide", "Download Aniimo through the official PlayStation listing and check PSN-region server notes before you begin.", "Use the official PlayStation listing for console installation."],
  ["xbox", "Aniimo Xbox Download Guide", "Download Aniimo through the official Xbox store listing and use the current platform page for support.", "Use the official Xbox store listing for console installation."],
  ["epic-games", "Aniimo Epic Games Store Download Status", "Download Aniimo through the official Epic Games Store listing and use official support for install issues.", "Use the official Epic Games Store listing for PC installation."],
  ["steam", "Aniimo Steam Download Status", "Download Aniimo through the official Steam listing, check PC requirements and use official support for install issues.", "Use the official Steam listing for PC installation."],
].map(([slug, title, description, intro]) => ({
  slug,
  title,
  description,
  intro,
  points: [
    ["Official source", intro],
    ["Release timing", slug === "mobile" || slug === "ios" || slug === "android" ? `Mobile launch is tracked for ${releaseInfo.mobile}.` : `PC and console launch is tracked for ${releaseInfo.pcConsole}.`],
    ["Safety note", "Avoid unofficial installers, APK mirrors and reposted download buttons before official storefront access is live."],
  ],
}));

export const codeRewardTopics = [
  ["how-to-redeem", "How to Redeem Aniimo Codes", "Redeem Aniimo codes from the current game client, then verify reward delivery, platform restrictions and source status.", "Current-client flow: open the main menu, open Settings, choose Account, select Gift Code Redemption, enter the code exactly, then claim the reward from in-game mail. Check the current client and official source before treating any string as active."],
  ["active", "Active Aniimo Codes", "Track active Aniimo codes, rewards, expiration dates and verification status once official codes are published.", "No active public redeem code is confirmed on Aniimo.games yet."],
  ["expired", "Expired Aniimo Codes", "Archive expired Aniimo codes with reward history, expiration dates and source notes after launch.", "Expired codes should be moved here only after an active code has passed its official expiration."],
  ["aniimo-codes-not-working", "Aniimo Codes Not Working", "Troubleshoot Aniimo codes not working with source checks, exact case, eligibility, reward mail and current-client checks.", "Check the original source and exact character case first, then eligibility, expiration, platform and region. Confirm the in-game mail prerequisite and restart the client before reporting a repeatable failure to official support."],
  ["junior-wayfarer", "Junior Wayfarer Rewards", "Track Junior Wayfarer Aniimo rewards, Prismana choice notes and official claim status.", "Junior Wayfarer reward details should stay tied to official campaign pages."],
  ["susuta-egg", "Mysterious Susuta Egg Reward", "Track the Aniimo Susuta egg reward, pre-registration source and claim verification notes.", "The mysterious Susuta egg is tracked as a confirmed pre-registration reward."],
  ["milestones", "Aniimo Milestone Rewards", "Track Aniimo pre-registration milestone rewards including Glimmer, Aniipod Ultra, avatar frame and outfit rewards.", "Milestone rewards are confirmed rewards, not redeem codes unless an official code string is published."],
].map(([slug, title, description, intro]) => ({ slug, title, description, intro }));

export const newsTopics = [
  ["launch-date-announcement", "Aniimo Launch Date Announcement", "Official launch timing is tracked as PC and console first, followed by mobile one week later.", releaseInfo.source],
  ["closed-beta", "Aniimo Closed Beta Timeline", "Closed beta signup and start dates are treated as past milestones, separate from global launch timing.", officialLinks.main],
  ["platform-announcement", "Aniimo Platform Announcement", "Platform pages cover PC, console, iOS and Android official storefront availability.", officialLinks.website],
  ["pre-registration-rewards", "Aniimo Pre-Registration Rewards News", "Pre-registration rewards include milestone items and campaign rewards tracked from official sources.", officialLinks.website],
].map(([slug, title, summary, source]) => ({ slug, title, summary, source, date: "2026-08-28" }));

export const choiceTopics = [
  ["best-starter-aniimo", "Best Starter Aniimo to Track", "A pre-launch watchlist for early Aniimo choices, written without final tier-list claims."],
  ["best-fire-aniimo", "Best Fire Aniimo to Track", "Compare confirmed Fire Aniimo for pre-launch planning by role, stage and evolution line."],
  ["best-support-aniimo", "Best Support Aniimo to Track", "Compare confirmed Support Aniimo before launch by utility, region and source status."],
  ["best-dps-aniimo", "Best DPS Aniimo to Track", "Compare confirmed DPS Aniimo before launch by element, evolution line and source status."],
  ["best-healer-aniimo", "Best Healer Aniimo to Track", "Compare Heal-tagged Aniimo before launch by recovery role, element and route notes."],
  ["aniimo-tier-list", "Aniimo Tier List Watchlist", "A cautious pre-launch tier-list watchlist that explains provisional ordering before live testing exists."],
].map(([slug, title, description]) => ({ slug, title, description }));

export const officialPitchTopics = [
  {
    slug: "aniimo-official-features",
    title: "Aniimo Official Features",
    description: "Review the official Aniimo feature pillars including creature catching, Twine, Idyll exploration, Homeland, Egg Heist and platform availability.",
    intro: "This page organizes the public marketing points that can be safely written as confirmed Aniimo information. It keeps official positioning separate from community expectations and launch-day watchlist details.",
    points: [
      ["Free-to-play open-world RPG", "Official storefront language positions Aniimo as a free-to-play creature-catching open-world RPG set in Idyll."],
      ["Creature catching with Aniipods", "Players catch and collect Aniimo with Aniipods. Item tiers, catch rates and route-specific tricks should wait for launch testing."],
      ["Twine transformation system", "Twine lets players become collected Aniimo and use their abilities for combat, traversal, exploration and puzzles."],
      ["Homeland and RV", "Pathfinders can build a Homeland around a personal RV, with crops, decorations and Aniimo interactions."],
      ["Egg Heist", "Egg Heist is presented as a PVEVP mode where three-player teams search and battle in the Lost Isles."],
      ["Multi-platform launch", `Official tracking covers PC and consoles on ${releaseInfo.pcConsole}, followed by mobile on ${releaseInfo.mobile}.`],
    ],
    faq: [
      ["What are Aniimo's official feature pillars?", "The safest official pillars are creature catching, Twine, Idyll exploration, Homeland, Egg Heist, official platform links and launch rewards."],
      ["Can community theories be added here?", "No. Community theories can become research leads, but this page should stay limited to official or storefront-supported claims."],
    ],
  },
  {
    "slug": "aniimo-twine-guide",
    "title": "Aniimo Twine Guide",
    "description": "Learn Aniimo Twine and Season 2 Quick Twine temporary Party rules for exploration, combat and safe returns to your usual lineup.",
    "image": "/images/mechanics/mechanic-twine.webp",
    "intro": "Twine lets you become collected Aniimo and use their abilities. In Season 2, Quick Twine puts assisting Aniimo into a separate temporary Party, helping keep exploratory interactions separate from your usual lineup.",
    "points": [
      [
        "Twine basics",
        "Use a collected Aniimo’s abilities for combat, traversal, exploration or puzzles. Check the specific ability and current-client restrictions before choosing a route."
      ],
      [
        "Quick Twine",
        "Quick Twine puts assisting Aniimo in a separate temporary Party. It clears when teleporting to another scene, changing Parties or stopping Twine. Check the field Party before entering a mode."
      ],
      ["Keep ability evidence specific", "Ability route requirements, cooldowns and encounter results remain character- and version-specific; the Quick Twine Party behavior does not establish a combat ranking."]
    ],
    "faq": [
      [
        "When is the Quick Twine Party cleared?",
        "The temporary Party clears when you teleport to another scene, switch Parties or stop Twining. Check your field lineup before entering a mode."
      ],
      [
        "Does Quick Twine establish the best combat team?",
        "No. The temporary Party feature describes interaction behavior; role coverage, skills and tested encounter performance still determine team choices."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.aniimo.com/newslist/detail/100398",
    "sourceType": "Official Season 2 update notice"
  },
  {
    "slug": "aniimo-egg-heist-guide",
    "title": "Aniimo Egg Heist Season 2 Guide: Ranks, Gear & Tides",
    "description": "Plan Season 2 Egg Heist with rank-reset rules, mailed rewards, Crystal Mine Cavern tides, new gear cores, compatible chips and current entry checks.",
    "image": "/images/mechanics/mechanic-egg-heist.webp",
    "intro": "Season 2 changes ranks, equipment, chips and Sanctum exploration. Start with the reset and reward rules, then check your current mode entry requirements and plan around Crystal Mine Cavern’s receding tide.",
    "points": [
      [
        "Rank transition",
        "Your final Season 1 rank determines your Season 2 starting rank. Regular rank rewards reset; Promotion Gift Boxes can only be claimed the first time you reach their rank. Eligible unclaimed Season 1 rank rewards are sent by in-game mail."
      ],
      [
        "Crystal Mine Cavern",
        "The Sanctum starts flooded. Offering Tidal Pearls at altars or defeating specific guards speeds up the receding tide. Terrain and passageways change as the water drops: reassess the extraction path before collecting newly exposed treasures."
      ],
      [
        "Guards",
        "Umbral Turbo summons Nimbi below 50% HP. Umbral Malevsera burns its own HP near a Pathfinder and cannot be damaged by your attacks; other guards and traps can defeat it. Keep it on-screen to stop it moving."
      ],
      [
        "Talents and challenges",
        "The new Ability Tree needs Season 2 upgrade materials. Season Challenges reset with new Elemental Challenges and Elite Showdowns. Co-op Challenges are described as a future update, not as already available."
      ],
      [
        "Equipment and chips",
        "Only newly obtained Season 2 gear gets a random core attribute for a playstyle such as DPS, BREAK or Heal. Existing gear remains usable. Chips now fall into Skill, DPS and Survival categories, with Season 1 chips compatible with both gear seasons."
      ],
      [
        "Shop and eggs",
        "The shop switches to Low-Level Damage Chips and Basic Capacity Expansion Chips. You can sell Ruins Aniimo Eggs from the inventory for the same Prismana Shell Shards as hatching them. Exact drop odds, optimal builds and income per run still need testing."
      ]
    ],
    "faq": [
      [
        "What resets in Season 2 Egg Heist?",
        "Season 1 final rank determines Season 2 starting rank. Regular rank rewards reset; the Promotion Gift Box is only claimable the first time its rank is reached. Eligible unclaimed Season 1 rank rewards arrive by in-game mail."
      ],
      [
        "Can I use Season 1 equipment and chips?",
        "Yes. Existing Season 1 gear remains usable without core attributes. Season 1 chips work with both gear seasons; only newly obtained Season 2 gear gets the new random core attribute."
      ],
      [
        "How does Crystal Mine Cavern work?",
        "The Sanctum starts flooded. Offering Tidal Pearls at altars or defeating specific guards makes the tide recede faster, exposing different terrain, passageways and treasure. Reassess the extraction route as water levels change."
      ],
      [
        "Are exact Egg Heist drop rates confirmed?",
        "The update describes reward and system changes, but does not establish an exact drop table, best build or guaranteed income per run. Check current mode rules and source-labeled evidence before spending resources."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.aniimo.com/newslist/detail/100386",
    "sourceType": "Official Season 2 update notice"
  },
  {
    "slug": "aniimo-homeland-guide",
    "title": "Aniimo Homeland Guide: Season 2 RV & Low-Upkeep Planning",
    "description": "Build a useful Season 2 Homeland with facility Aniimo locking, RV levels 23–25, updated Formulas, Park buff Details, Home Load and Starfrost Ode requirements.",
    "image": "/images/mechanics/mechanic-homeland.webp",
    "intro": "Choose one production goal, supply the facility, lock the Aniimo you need to that job and check storage before adding more chains. Season 2 adds RV levels 23–25, doubles Home Load and updates orders, Formulas and building controls.",
    "points": [
      [
        "Choose a useful output",
        "Start with one item you need for progression or an order. Check its current Formula, ingredient supply and facility before assigning workers. Avoid adding production chains you cannot keep supplied; this is an editorial planning method, not a tested maximum-profit recipe."
      ],
      [
        "Keep a worker at its facility",
        "Season 2 lets you lock an Aniimo to a specific facility so it keeps working there. Set up the jobs you need first, check storage and input supplies, then use spare capacity for optional goals."
      ],
      [
        "New progression",
        "RV levels 23–25 add Formulas and orders. Processed-goods requirements and rewards change for some daily orders. Agave Syrup now uses Natural Mineral Spring instead of Plain Fresh Water; check existing production plans against the new Formula."
      ],
      [
        "Build and share",
        "Home Load doubles. Separate Building Materials, Furniture and All modes make selection easier, and doors/windows create wall openings. New Home Plot Layouts can be shared using a Plot Code; verify the layout's requirements before spending."
      ],
      [
        "Starfrost Ode",
        "The Home season requires RV Lv. 10 and Act Seven: Festivals of Astra. It includes Frostpine and Baby Ginger, themed furniture, a vehicle and three phases. Use Events for the server-specific end time; Starfrost Wishes has a separate December 18 start."
      ],
      [
        "Park Details",
        "The updated Park buff display lets you select Details to see buffs already received. Inspect this before crafting again; a decoration or shared layout does not by itself establish a bonus."
      ],
      [
        "Low upkeep checklist",
        "Check active facilities, input stocks, storage, feeding and the next RV objective during a visit. Record actual feeding intervals, recipes and production rates in your current client before relying on an optimizer's predicted output."
      ]
    ],
    "faq": [
      [
        "How can I reduce Homeland upkeep?",
        "Choose a small production goal, check inputs and storage, and use Season 2 facility locking to keep an Aniimo at its job. Feeding intervals and production rates need current-client checks before relying on optimizer estimates."
      ],
      [
        "What is new for RV levels?",
        "The December 10 update opens RV levels 23–25 with Formulas and orders. It also changes some daily-order quantities and rewards; verify your next upgrade requirements in-client."
      ],
      [
        "Where can I see Park buffs?",
        "The updated Park buff display lets you select Details to see buffs already received. Check this before crafting again; a layout or furniture object alone does not prove a bonus."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.aniimo.com/newslist/detail/100386",
    "sourceType": "Official Season 2 update notice"
  }
];

export const socialIntentTopics = [
  {
    slug: "aniimo-vs-pokemon",
    title: "Aniimo vs Pokemon-Style Creature Collecting",
    description: "Compare Aniimo with familiar creature-collecting expectations while keeping official Aniimo facts separate from community comparisons.",
    intro: "Many players explain Aniimo by comparing it with well-known creature-collection games. This page should capture that search intent without claiming the games are equivalent.",
    points: [
      ["Shared user intent", "Players looking for this comparison usually want to know whether Aniimo has collecting, catching, evolution-style forms and battles."],
      ["Aniimo difference", "Aniimo's official differentiators are open-world exploration, Twine, Homeland and Egg Heist."],
      ["Editorial boundary", "Avoid using competitor names as factual proof of Aniimo mechanics. Use the comparison only to answer user expectations."],
    ],
    faq: [
      ["Is Aniimo a Pokemon game?", "No. Aniimo is its own free-to-play creature-catching open-world RPG from Pawprint Studio."],
      ["Why compare Aniimo with Pokemon-style games?", "Because search users use familiar genre language to understand catching, collecting, battles and creature lists."],
    ],
  },
  {
    slug: "aniimo-vs-palworld",
    title: "Aniimo vs Palworld-Style Open-World Expectations",
    description: "Explain how Aniimo fits open-world creature-collecting search expectations without overstating combat, survival or crafting claims.",
    intro: "Open-world creature games create comparison searches. Aniimo.pages should answer those searches by describing official Aniimo systems, not by copying another game's feature set.",
    points: [
      ["What users are asking", "Searchers usually want to know whether Aniimo has open-world exploration, creature collecting, combat and multiplayer-style modes."],
      ["What Aniimo confirms", "Official material confirms creature catching, Twine, Homeland, real-time challenges, Egg Heist and multiple platforms."],
      ["What not to imply", "Do not imply survival crafting, weapon systems or monetization details unless official Aniimo sources confirm them."],
    ],
    faq: [
      ["Is Aniimo like Palworld?", "Aniimo shares broad open-world creature-collection search intent, but its confirmed systems and tone are different."],
      ["Should this page include rankings?", "No. Keep it as an expectation guide until launch reviews and live systems can be verified."],
    ],
  },
  {
    slug: "aniimo-vs-genshin",
    title: "Aniimo vs Genshin-Style Open-World Expectations",
    description: "Compare Aniimo with Genshin-style open-world search expectations while keeping Aniimo's confirmed creature-catching systems clear.",
    intro: "Some players use Genshin-style language to ask about exploration, regions, characters, combat and live-service structure. This page answers that intent without claiming Aniimo copies another game's systems.",
    points: [
      ["Shared search intent", "Users are usually asking whether Aniimo has open-world exploration, regions, collection goals, combat and long-term updates."],
      ["Aniimo's confirmed identity", "Aniimo is better framed around creature catching, Aniipods, Twine, Homeland, Egg Heist and the continent of Idyll."],
      ["Careful wording", "Do not imply gacha, elemental reaction systems, artifact systems or party rules unless official Aniimo sources confirm them."],
    ],
    faq: [
      ["Is Aniimo like Genshin Impact?", "Aniimo shares broad open-world search expectations, but its confirmed identity centers on creature catching and Twine."],
      ["Does Aniimo have gacha?", "Aniimo.games does not claim a gacha system without official or in-game confirmation."],
    ],
  },
  {
    slug: "is-aniimo-on-switch",
    title: "Is Aniimo on Nintendo Switch?",
    description: "Is Aniimo on Switch or Switch 2? Check the direct availability answer, official listing status and currently confirmed platforms.",
    intro: "Switch availability is a high-impression community question for creature-collecting games. Answer Switch and Switch 2 directly, then point players to the confirmed platforms without inventing an unconfirmed release.",
    points: [
      ["Current confirmed platforms", "Confirmed tracking covers official website, Steam, Epic Games Store, Xbox, PlayStation 5, App Store and Google Play."],
      ["Switch status", "Do not list Nintendo Switch as confirmed unless Aniimo announces an official Nintendo store page or platform announcement."],
      ["User action", "Players should use official Aniimo channels and this platform hub for updates instead of third-party rumors."],
    ],
    faq: [
      ["Is Aniimo confirmed for Nintendo Switch?", "No Nintendo Switch or Switch 2 listing is treated as confirmed on Aniimo.games right now."],
      ["What platforms are confirmed?", "Official tracking covers PC, PlayStation 5, Xbox, iOS and Android storefronts."],
    ],
  },
  {
    slug: "is-aniimo-pay-to-win",
    title: "Is Aniimo Pay to Win?",
    description: "Is Aniimo pay to win? Check the current evidence status for free-to-play and in-app-purchase facts, player concerns, and unverified competitive impact.",
    intro: "Aniimo is free to play and its Steam listing identifies in-app purchases. That alone does not establish whether paid options create a competitive advantage, so this page separates storefront facts, player concerns and evidence still needed for a fair answer.",
    points: [
      ["Confirmed storefront facts", "Steam lists Aniimo as free-to-play and identifies in-app purchases. Google Play also identifies in-app purchases on the official listing."],
      ["What this does not prove", "A store purchase label does not by itself show whether optional spending changes competitive outcomes, progression gates or match balance."],
      ["What players are discussing", "Recent community discussion focuses on shop density, paid packs, event value and whether the experience feels gacha-like. These are player opinions and research signals, not a mechanism verdict."],
      ["Evidence needed", "A durable pay-to-win conclusion needs official purchase details plus reproducible checks of what is paid, what is earnable, where it applies and whether it changes competitive results."],
    ],
    faq: [
      ["Is Aniimo free to play?", "Yes. Official storefront language describes Aniimo as free-to-play."],
      ["Does Aniimo have in-app purchases?", "Yes. Steam and Google Play identify in-app purchases on their Aniimo listings."],
      ["Is Aniimo pay to win?", "Aniimo.games does not make that verdict without verified purchase effects, earnable alternatives and competitive-impact evidence."],
    ],
  },
  {
    slug: "aniimo-ai",
    title: "Does Aniimo Use AI? Official Disclosure Check",
    description: "Does Aniimo use AI? Check official developer and platform disclosures, separate facts from AI-art rumors, and see when this page was last verified.",
    intro: "Search Console now shows Aniimo AI-use queries near page one. This page answers that trust intent carefully: it records what official sources say, keeps art and development claims separate, and avoids repeating unsupported AI rumors.",
    points: [
      ["Current source position", "Aniimo.games does not claim Aniimo is AI-made unless Pawprint Studio or an official platform listing states that directly."],
      ["What is confirmed", "Official public sources identify Aniimo as a free-to-play creature-catching open-world RPG from Pawprint Studio, with Pawprint Interactive Entertainment Pte. Ltd. listed as publisher."],
      ["What not to infer", "Do not turn trailer style, localization wording or store metadata into a claim that Aniimo uses generative AI."],
      ["How to update this page", "If official art, development, trailer, store or community policy pages add AI-related disclosures, update this page, the source archive and trust pages with the exact source and date checked."],
    ],
    faq: [
      ["Is Aniimo made with AI?", "Aniimo.games does not confirm that Aniimo is made with AI without an official statement or platform disclosure."],
      ["Does Aniimo use generative AI art?", "Aniimo.games does not publish AI-art claims unless official Aniimo, Pawprint Studio or platform disclosures support them directly."],
      ["Why are people searching Aniimo AI?", "They want a trust check before installing, wishlisting or sharing the game, so this page should answer the question without amplifying rumors."],
      ["Should trailer polish be treated as AI proof?", "No. Visual style, upscaling, edits or localization should not be treated as proof of generative AI use."],
      ["Why does this page exist?", "Players are searching AI-related trust questions, so this page gives a source-aware answer instead of letting rumors define the topic."],
    ],
  },
  {
    slug: "aniimo-developer",
    title: "Aniimo Developer and Publisher",
    description: "Find Aniimo developer, publisher, official website, storefront links and source notes for trust-focused searches.",
    intro: "Developer and publisher searches are trust checks. This page gives users the official entity names and links them to the source archive, platform pages and update workflow.",
    points: [
      ["Developer", `${gameInfo.developer} is tracked as the Aniimo developer in the local source model.`],
      ["Publisher", `${gameInfo.publisher} is tracked as the Aniimo publisher in the local source model.`],
      ["Official links", "Use the official website, official Wiki and verified storefronts before trusting reposted download, beta key or account-sale pages."],
    ],
    faq: [
      ["Who developed Aniimo?", `${gameInfo.developer} is tracked as Aniimo's developer on Aniimo.games.`],
      ["Who published Aniimo?", `${gameInfo.publisher} is tracked as Aniimo's publisher on Aniimo.games.`],
    ],
  },
  {
    slug: "aniimo-price",
    title: "Aniimo Price and Free-to-Play Status",
    description: "Is Aniimo free? Check official free-to-play status, in-app-purchase disclosures, paid-content boundaries and the current evidence level for shop claims.",
    intro: "Aniimo is free to play on its official storefronts. Those listings also disclose in-app purchases, so price questions need a direct answer without turning social-media reactions or an unreviewed shop screen into a complete economy guide.",
    points: [
      ["Free-to-play status", "Official storefront language describes Aniimo as a free-to-play creature-catching open-world RPG."],
      ["Store disclosure", "Steam and Google Play identify in-app purchases. This confirms optional paid content exists, not its effect on progression or competitive balance."],
      ["Community concern", "Players are actively discussing paid packs, shop presentation and gacha-like expectations. Treat those conversations as feedback signals rather than a factual list of mechanics."],
      ["Unknown economy details", "Paid currency, pass structure, exact shop pricing, earnable alternatives and competitive impact need official documentation or reproducible live-game evidence."],
      ["Reward boundary", "Pre-registration rewards and launch gifts are tracked separately from paid purchases and redeem codes."],
    ],
    faq: [
      ["Is Aniimo free?", "Yes. Official storefront language describes Aniimo as free-to-play."],
      ["Does Aniimo have in-app purchases?", "Yes. Steam and Google Play identify in-app purchases on their Aniimo listings."],
      ["How much does Aniimo cost?", "The game is free to play. Optional purchase pricing and the effect of paid options should be checked in the current official storefront or in-game shop."],
    ],
  },
  {
    slug: "aniimo-multiplayer",
    title: "Is Aniimo Multiplayer?",
    description: "Track Aniimo multiplayer, co-op, PVP, Egg Heist and real-time challenge questions with source-safe wording.",
    intro: "Players are asking whether Aniimo supports multiplayer. This page explains confirmed online systems without overstating matchmaking, co-op campaign or final PVP rules before launch testing.",
    points: [
      ["Confirmed multiplayer-adjacent systems", "Official public material describes real-time challenges and Egg Heist, a PVEVP mode with three-player teams."],
      ["What still needs verification", "Matchmaking rules, friend invites, crossplay, platform pools, co-op exploration and final PVP rewards need official or live-game confirmation."],
      ["Related guides", "Use Egg Heist, platforms, launch verification and beginner pages to keep multiplayer claims tied to the right source context."],
    ],
    faq: [
      ["Is Aniimo multiplayer?", "Aniimo.games tracks real-time challenges and Egg Heist as confirmed public systems, while final multiplayer rules need launch verification."],
      ["Does Aniimo have co-op?", "Co-op details should wait for official wording or live-game testing before being treated as confirmed."],
    ],
  },
  {
    slug: "aniimo-crossplay",
    title: "Does Aniimo Have Crossplay?",
    description: "Does Aniimo support crossplay? Check confirmed PC, console and mobile account details, plus server and purchase limits that still need verification.",
    intro: "Aniimo is live on PC, consoles and mobile. Official launch information confirms PC and mobile share the same data when you use the same account; platform matchmaking, server selection and purchase handling need separate checks.",
    points: [
      ["PC and mobile progress", "Official launch news says PC and mobile share the same data. Sign in on mobile with the same account used on PC to continue that adventure."],
      ["Server boundary", "Do not assume progress transfers between servers. Official pre-download guidance says data on different servers is independent, and PS5 server assignment follows the PSN account region."],
      ["Crossplay boundary", "Steam lists cross-platform multiplayer, but specific friend, matchmaking and platform-pool behavior should be checked in-game before making a mode-specific promise."],
    ],
    faq: [
      ["Does Aniimo support crossplay?", "Steam lists cross-platform multiplayer. Specific friend, matchmaking and server rules should be verified in-game for the mode you plan to play."],
      ["Does Aniimo have cross-save?", "Official launch news confirms PC and mobile share the same data when you sign in with the same account. Do not assume data transfers between different servers."],
    ],
  },
  {
    slug: "aniimo-coop",
    title: "Does Aniimo Have Co-Op?",
    description: "Track Aniimo co-op questions, team play, real-time challenges and launch verification for friend and matchmaking systems.",
    intro: "Co-op intent is close to multiplayer intent, but users want a direct answer about playing with friends. This page separates confirmed team-mode language from unverified co-op exploration claims.",
    points: [
      ["What is confirmed", "Official public material describes real-time challenges and Egg Heist with three-player teams."],
      ["What needs testing", "Friend invites, open-world co-op, party limits, matchmaking, platform pools and voice or chat tools need launch verification."],
      ["Best internal path", "Use the multiplayer, Egg Heist, launch verification and platform pages together when co-op details change."],
    ],
    faq: [
      ["Can you play Aniimo with friends?", "Aniimo.games tracks team-based Egg Heist language, but friend-invite and open-world co-op details need official or live verification."],
      ["Is Aniimo co-op confirmed?", "Co-op should only be described as confirmed when official wording or live testing verifies the exact mode."],
    ],
  },
  {
    slug: "aniimo-pvp",
    title: "Does Aniimo Have PVP?",
    description: "Track Aniimo PVP, PVEVP, Egg Heist and competitive reward questions without overstating final launch rules.",
    intro: "PVP searches need careful wording because Egg Heist is described as PVEVP, while final matchmaking, combat rules and rewards still need verification.",
    points: [
      ["PVEVP context", "Egg Heist is the safest confirmed competitive reference because official material describes it as a PVEVP mode."],
      ["Unknown final rules", "Ranked play, arena modes, matchmaking brackets, reward tables and balance impact should wait for official or live-game evidence."],
      ["Update workflow", "When PVP rules are verified, update this page, Egg Heist, best Aniimo watchlists, codes and launch verification notes together."],
    ],
    faq: [
      ["Does Aniimo have PVP?", "Aniimo.games tracks Egg Heist as PVEVP, while final PVP mode rules need official or live-game verification."],
      ["Does PVP affect Aniimo rankings?", "Final rankings should wait until combat rules, reward systems and balance values are tested after launch."],
    ],
  },
];

export const searchSuggestionTopics = [
  {
    slug: "aniimo-characters",
    title: "Aniimo Characters and Creature List",
    description: "Browse Aniimo creature-list search intent with links to the database, official names, roles, elements and detail pages.",
    intro: "Search users often type characters when they mean playable creatures, companions, Aniimo names or official database entries.",
    points: [
      ["Start with the database", "Use the database for the current public Aniimo list, official numbers, names, elements, roles and source status."],
      ["Use detail pages", "Detail pages connect descriptions, region notes, evolution lines, related roles and source labels."],
      ["After launch", "Add exact routes, screenshots and tested ability notes once live verification exists."],
    ],
    faq: [
      ["How many Aniimo characters are listed?", "Aniimo.games currently tracks 90 public Aniimo entries from the official Wiki workflow."],
      ["Are all characters playable?", "The site should avoid final playable claims unless official or in-game sources confirm the exact status."],
    ],
  },
  {
    slug: "aniimo-platforms",
    title: "Aniimo Platforms",
    description: "Find confirmed Aniimo platforms, storefront links, release windows and platform-specific download guides.",
    intro: "Platform searches are high-intent because users are deciding where they can wishlist, pre-register or download Aniimo.",
    points: [
      ["PC", "PC tracking includes Steam and Epic Games Store pages."],
      ["Console", "Console tracking includes PlayStation 5 and Xbox pages."],
      ["Mobile", "Mobile tracking includes App Store and Google Play listings."],
    ],
    faq: [
      ["What platforms is Aniimo on?", "Aniimo.games tracks PC, PlayStation 5, Xbox, iOS and Android as confirmed platform paths."],
      ["Is every platform live now?", "No. Storefront visibility, pre-order and download access can vary by date, country and store rollout."],
    ],
  },
  {
    slug: "aniimo-beta",
    title: "Aniimo Beta and Test Timeline",
    description: "Track Aniimo closed beta history, test timing and what should be separated from global launch information.",
    intro: "Beta searches need careful handling because old test dates can be confused with launch dates. This page separates past closed beta milestones from current global launch planning and future test announcements.",
    points: [
      ["Past test milestone", `Closed beta is tracked as a past milestone from ${releaseInfo.closedBeta}.`],
      ["Signup deadline", `The beta signup deadline is tracked as ${releaseInfo.betaSignupDeadline}.`],
      ["Launch separation", "Release-date pages should keep closed beta history separate from global launch availability."],
    ],
    faq: [
      ["Is Aniimo beta still open?", "Aniimo.games treats the listed closed beta as a past milestone unless official sources announce another test."],
      ["Where should new test news go?", "New test news should update the beta page, launch tracker, update log and sitemap metadata."],
    ],
  },
  {
    slug: "aniimo-news",
    title: "Aniimo News Tracker",
    description: "Track Aniimo official news topics including launch dates, platform announcements, rewards, beta updates and source changes.",
    intro: "A news tracker gives returning users and crawlers a freshness path without turning every update into speculative gameplay claims.",
    points: [
      ["Official-first updates", "News should start from official posts, storefront updates and official Wiki changes."],
      ["Structured freshness", "Each update should include date, source, affected pages and what needs follow-up."],
      ["Launch watchlist", "Before launch, the highest-value checks are codes, unlock hours, platform availability and new Aniimo entries."],
    ],
    faq: [
      ["How often should Aniimo news be checked?", "Before launch, weekly checks are useful; around launch, daily checks are more appropriate."],
      ["Can rumors go in the news tracker?", "Rumors should stay out unless they are clearly labeled as unverified leads and not indexed as facts."],
    ],
  },
  {
    slug: "aniimo-wiki-dex",
    title: "Aniimo Wiki Dex: All 90 Creatures, Names & Evolutions",
    description: "Browse the Aniimo wiki dex and all 90 creature entries with official names, numbers, roles, elements, evolutions and source notes.",
    intro: "Wiki, dex, all Aniimo and list searches usually mean users want a complete creature index. This page connects that intent to the Aniimo.games database while keeping official Wiki facts and launch-only route claims separate.",
    points: [
      ["Database path", "Use the Aniimo database for tracked names, official numbers, elements, roles, stages, images and source status."],
      ["Dex meaning", "Dex-style searches map to creature-list, all Aniimo, element, role, stage and individual Aniimo detail pages."],
      ["Watchlist names", "Names such as Helion, Lunara or Otti should only become detail pages when official data or the local database confirms them."],
    ],
    faq: [
      ["Does Aniimo.games have an Aniimo dex?", "The database acts as a dex-style index for currently tracked public Aniimo entries."],
      ["Where is the full Aniimo list?", "Use the Aniimo database for the full tracked list, then open individual detail pages for location, evolution, forms and source notes."],
      ["Are all Aniimo names confirmed?", "Aniimo.games tracks public official Wiki entries and keeps incomplete fields labeled until verified."],
    ],
  },
  {
    slug: "aniimo-beta-key",
    title: "Aniimo Beta Key and Access Safety",
    description: "Track Aniimo beta key, beta code, account-buying and test-access searches with official-source safety guidance.",
    intro: "Beta key and beta code searches can lead to gray-market account and key pages. This guide explains what beta access information is actually confirmed and how to stay safe.",
    points: [
      ["Past beta context", `The currently tracked closed beta started on ${releaseInfo.closedBeta}, with signup deadline ${releaseInfo.betaSignupDeadline}.`],
      ["Do not buy keys", "Avoid beta key buying, account buying, reposted key lists and unofficial download pages unless official Aniimo channels confirm a legitimate access path."],
      ["Where to update", "If a new beta or playtest is announced, update this page, beta timeline, launch tracker, download pages and source archive."],
    ],
    faq: [
      ["Can I buy an Aniimo beta key?", "Aniimo.games does not recommend buying beta keys or accounts. Use official Aniimo channels for access information."],
      ["Is Aniimo beta still available?", "Aniimo.games treats the tracked closed beta as a past milestone unless official sources announce another test."],
    ],
  },
  {
    "slug": "aniimo-steam-deck",
    "title": "Aniimo Steam Deck: December Compatibility & Setup",
    "description": "The December update confirms Aniimo Steam Deck compatibility verification. Check current settings, controller mappings, client version and device performance.",
    "intro": "The official December update says Aniimo has passed Steam Deck compatibility verification and improves performance on the device. Check the current Steam compatibility details and your client build before choosing settings.",
    "points": [
      [
        "Steam macOS and Steam Deck",
        "The official update says the Steam version runs natively on macOS and has passed Steam Deck compatibility verification. Check the current Steam listing for device requirements and per-device settings; this does not guarantee a frame rate."
      ],
      [
        "Controller improvements",
        "The update improves precise item quantities, Home interaction priorities and navigation, button layout responsiveness, radial shortcuts and Party management. Steam Input troubleshooting remains specific to Steam PC."
      ],
      [
        "DualSense",
        "Motion-Control Flight has Steering Wheel and Flight modes, sensitivity and inversion settings, and a neutral-position reset. Existing stick and button controls remain available."
      ],
      [
        "Mobile",
        "Downloads, verification and extraction are faster, the mobile package is smaller and rendering/shader loading is optimized. Device compatibility and Bluetooth controller behavior still need platform-specific checks."
      ]
    ],
    "faq": [
      [
        "Is Aniimo Steam Deck verified?",
        "The December 10 official update states that Aniimo passed Steam Deck compatibility verification. Check the current Steam page for device-specific details."
      ],
      [
        "What performance should I expect?",
        "The notice reports improvements but does not guarantee a frame rate, battery life or settings preset. Record the client build and your settings when comparing results."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.aniimo.com/newslist/detail/100398",
    "sourceType": "Official Season 2 update notice"
  },
  {
    slug: "aniimo-game-pass",
    title: "Is Aniimo on Game Pass?",
    description: "Track whether Aniimo is on Xbox Game Pass, how it relates to free-to-play status and where to verify official Xbox availability.",
    intro: "Game Pass searches appear around Xbox launches, but Aniimo's free-to-play status should not be confused with Game Pass availability.",
    points: [
      ["Xbox path", "Aniimo.games tracks Xbox as an official platform path through the Microsoft Store listing."],
      ["Game Pass status", "Do not list Aniimo as a Game Pass title unless Microsoft, Xbox or official Aniimo channels state it directly."],
      ["Free-to-play boundary", "Aniimo is tracked as free-to-play from storefront language, which is separate from Game Pass catalog inclusion."],
    ],
    faq: [
      ["Is Aniimo on Game Pass?", "Aniimo.games does not confirm Game Pass availability unless an official Xbox, Microsoft or Aniimo source states it."],
      ["Do I need Game Pass to play Aniimo?", "Aniimo is tracked as free-to-play, but platform-specific access rules should be verified from the official Xbox listing at launch."],
    ],
  },
  {
    slug: "aniimo-cross-save",
    title: "Aniimo Cross-Save: Account Linking & Platform Progress",
    description: "Aniimo cross-save and account linking status: continue PC progress on mobile, understand server limits, and avoid creating the wrong character.",
    intro: "Official launch news says PC and mobile share the same data when you sign in with the same account. This page explains that confirmed path while keeping server transfers, console linking and purchase rules clearly separated.",
    points: [
      ["Confirmed path", "Sign in on mobile with the same Aniimo account used on PC to continue the same data."],
      ["Before creating a character", "Confirm the intended platform account, selected server and account-link state first. Official guidance says data on different servers is independent."],
      ["Console and purchases", "Pre-order content must first be claimed by logging in on the console where it was purchased. Official guidance says linked accessories and items can then be used on other platforms within the same server."],
      ["If progress is missing", "Do not create a replacement character immediately. Recheck the intended account and server, capture the platform and client version, then use official support for an unresolved account-link problem."],
    ],
    faq: [
      ["Does Aniimo have cross-save?", "PC and mobile share the same data when the same account is used, according to official launch news. Data on different servers is independent."],
      ["What should I check before switching platforms?", "Confirm the same Aniimo account, the intended server and the account-link state before creating a character or claiming an account-bound reward. Platform-specific exceptions should go to official support."],
      ["Can I claim console pre-order items on another platform?", "Claim the pack first by logging in on the console where it was purchased. Official guidance says linked accessories and items can then be used on other platforms within the same server."],
    ],
  },
  {
    slug: "aniimo-controller-support",
    title: "Aniimo Controller Support: PC, Console & Mobile Status",
    description: "Does Aniimo have controller support? Check the current PC, console, Steam Deck and mobile controller status, plus what still needs verification.",
    intro: "Controller support is one of the highest-demand Aniimo setup questions. Official Steam support directs PC players to disable Steam Input, restart the game and retest native controller input; platform-specific behavior remains separated below.",
    points: [
      ["Steam PC setup", "Open Steam Library > Aniimo > Properties > Controller, disable Steam Input, restart Aniimo and retest. This is the official Steam FAQ path for controller problems and button prompts."],
      ["Console status", "Xbox and PlayStation 5 storefront paths are tracked. Native console control schemes should be verified by the live client or official platform documentation."],
      ["Current post-update status", "The November 4 official fix notice includes controller mail reading, conflicting button assignments and PS5 team invitations. Check the current client before treating these dated fixes as unresolved."],
      ["Mobile and Steam Deck", "Mobile touch controls are distinct from Bluetooth controller support; Steam Deck compatibility, text size and controller mapping still need separate testing."],
      ["Device matrix", "Use the PC Steam Input path only for Steam PC. Console, mobile and Steam Deck reports need platform, controller model, connection type, client build and reproduction steps."],
      ["How to report a problem", "Record platform, controller model, connection type, input issue, game version and timestamp. Route crashes or black screens to Known Issues."],
    ],
    faq: [
      ["Does Aniimo have controller support?", "Official Steam support provides a native-input troubleshooting path: disable Steam Input, restart the game, then retest. Console, mobile and Steam Deck behavior should still be checked separately."],
      ["Why are my button prompts wrong on Steam?", "Use the official Steam Input troubleshooting path first: disable Steam Input in Aniimo's Steam Controller properties, restart the game, then retest. Record controller model and game version if the problem remains."],
      ["Will mobile controller support be tracked?", "Yes. Mobile controller support should be tested separately from touch controls after iOS and Android availability is live."],
    ],
  },
  {
    slug: "aniimo-system-requirements",
    title: "Aniimo System Requirements: PC Specs & Storage",
    description: "Check official Aniimo PC minimum and recommended specs, 40GB storage guidance, and current performance verification for Steam and the official launcher.",
    intro: "Aniimo is live on PC. Steam lists the requirements below; mobile device requirements should be checked in the App Store or Google Play after mobile launch because supported devices can vary by country and store version.",
    points: [
      ["Minimum PC specs", "Steam lists Windows 10, Intel Core i7-4770 or AMD Ryzen 7 2700, 8GB RAM, GTX 970 or RX 5600, DirectX 11 and 40GB storage."],
      ["Recommended PC specs", "Steam lists Windows 10 or later, Intel Core i7-10700 or AMD Ryzen 5 5600, 16GB RAM, RTX 3060 or RX 6700, DirectX 11 and 40GB storage."],
      ["Launch troubleshooting", "For a stalled official PC download, official support guidance recommends restarting the PC or reopening the launcher as administrator and selecting Update Game. Do not use modified clients or unofficial fixes."],
    ],
    faq: [
      ["What are the Aniimo system requirements?", "Steam lists 8GB RAM and 40GB storage as minimum, with 16GB RAM and an RTX 3060 or RX 6700 as recommended. Check the Steam listing for the current official wording."],
      ["How much storage does Aniimo need?", "Steam lists 40GB available storage. Official pre-download guidance advised keeping 30-35GB free, so leave additional headroom for updates."],
    ],
  },
  {
    slug: "aniimo-ps4",
    title: "Is Aniimo on PS4?",
    description: "Is Aniimo on PS4? Check the direct PS4 answer, confirmed PS5 listing status and safe PlayStation download guidance.",
    intro: "PS4 searches are natural because Aniimo has PlayStation demand. Answer the PS4 status directly, separate confirmed PS5 tracking from older-console availability, and point players to current PlayStation paths.",
    points: [
      ["Confirmed PlayStation path", "Aniimo.games tracks PlayStation 5 through the official PlayStation listing."],
      ["PS4 status", "Do not list PS4 as confirmed unless an official PlayStation or Aniimo source adds a PS4 listing."],
      ["User action", "Use the PlayStation page, official website and launch tracker for final console availability updates."],
    ],
    faq: [
      ["Is Aniimo on PS4?", "Aniimo.games does not treat PS4 as confirmed unless an official PlayStation or Aniimo source lists it."],
      ["Is Aniimo on PS5?", "Yes. Aniimo.games tracks PlayStation 5 through the official PlayStation listing."],
    ],
  },
  {
    slug: "aniimo-vs-temtem",
    title: "Aniimo vs Temtem-Style Creature RPG Expectations",
    description: "Compare Aniimo with Temtem-style online creature RPG expectations while keeping confirmed Aniimo features and unverified systems separate.",
    intro: "Temtem-style searches usually ask whether Aniimo has online creature collecting, teams, battles, trading-style systems or MMO-like progression. This page uses the comparison to clarify intent without claiming feature parity.",
    points: [
      ["Shared user intent", "Searchers want to understand creature collection, online play, co-op expectations, battles and long-term progression."],
      ["Aniimo confirmed anchors", "Aniimo.games can safely anchor the page in creature catching, Twine, Idyll exploration, Homeland, real-time challenges and Egg Heist."],
      ["Watchlist boundary", "Trading, ranked ladders, breeding, economy details and MMO-scale systems should not be claimed unless official or live evidence confirms them."],
    ],
    faq: [
      ["Is Aniimo like Temtem?", "Aniimo shares broad online creature-RPG search intent, but Aniimo.games only treats official Aniimo systems as confirmed."],
      ["Does Aniimo have trading or breeding?", "Trading, breeding and similar progression systems should remain watchlist topics until official or in-game verification exists."],
    ],
  },
  {
    slug: "games-like-aniimo",
    title: "Games Like Aniimo",
    description: "Understand games-like-Aniimo search intent through creature collecting, open-world exploration, multiplayer questions and source-safe comparisons.",
    intro: "Discovery searches come from users who know the genre before they know the game. This page explains what makes Aniimo relevant to creature-collecting and open-world audiences while routing readers back to verified Aniimo pages.",
    points: [
      ["What users want", "Users looking for games like Aniimo usually want creature collecting, exploration, battles, co-op or multiplayer context, and a clear release path."],
      ["Aniimo's public identity", "Aniimo is tracked as a free-to-play creature-catching open-world RPG with Twine, Homeland and Egg Heist as distinctive public systems."],
      ["Comparison safety", "The page should not publish a ranked alternatives list unless each comparison is separately reviewed and kept factual."],
    ],
    faq: [
      ["What kind of game is Aniimo similar to?", "Aniimo fits creature-collecting and open-world RPG search intent, while its confirmed systems center on Aniipods, Twine, Homeland and Egg Heist."],
      ["Should this page rank other games?", "Not by default. It should first explain search intent and link users to confirmed Aniimo mechanics and comparison pages."],
    ],
  },
  {
    "slug": "aniimo-discord",
    "title": "Aniimo Discord: Official Invite & Announcement Links",
    "description": "Find the official Aniimo Discord invite through verified game channels, then check maintenance, event and code announcements alongside dated official sources.",
    "intro": "The r/Aniimo official-resource sidebar links to discord.gg/aniimo. Recheck the destination against Aniimo’s own official channels before joining, then use dated official announcements for maintenance, codes and events.",
    "points": [
      [
        "Community path",
        "The public subreddit sidebar links to discord.gg/aniimo under Official Discord. Recheck the current destination with official Aniimo channels before following an invite."
      ],
      [
        "Announcements",
        "Use the matching dated official update or issue notice to confirm event times, maintenance and rewards; community reports can identify what to investigate."
      ],
      [
        "Codes",
        "Code strings still need an official source or current-client redemption record. An invite screenshot or repost is not verification."
      ]
    ],
    "faq": [
      [
        "Where should I find the Aniimo Discord invite?",
        "Use Aniimo’s official channels to confirm the current invite. The reviewed public r/Aniimo sidebar also links discord.gg/aniimo as Official Discord."
      ],
      [
        "Can Discord be used for maintenance updates?",
        "Use verified official announcements as an additional source, and compare their dates, platform and server scope with the official website."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.aniimo.com/main",
    "sourceType": "Official Season 2 update notice"
  },
  {
    "slug": "aniimo-reddit",
    "title": "Aniimo Reddit: r/Aniimo, Season 2 Discussions & Help",
    "description": "Open r/Aniimo for Season 2 Quick Twine, Prismana colour and Homeland discussions, then find official answers for maintenance, known issues and events.",
    "intro": "Open r/Aniimo for public player discussion. Recent samples cover Quick Twine improvements, new Prismana colours and the workload of managing a Homeland. Use official update and issue notices for confirmed rules, rewards and maintenance.",
    "points": [
      [
        "Quick Twine",
        "The temporary NPC Twine Party drew positive replies about avoiding repeated Party changes. Use the official update for its clearing rules; a popular post does not prove every interaction works identically."
      ],
      [
        "Prismana collection",
        "Players are sharing Season 2 Sparkling colour galleries and asking about missing Eklue previews. Galleries can help visual comparisons, but do not verify encounter probabilities or permanent habitats."
      ],
      [
        "Home upkeep",
        "The RV management discussion contains both fatigue with repeated tasks and players who enjoy the Home loop. Try a small production plan and facility locking before adding optional chains. This is a discussion sample, not a community-wide sentiment survey."
      ]
    ],
    "faq": [
      [
        "Where is the Aniimo Reddit community?",
        "The public community is r/Aniimo on Reddit. Its sidebar links to official resources; community posts remain separate from official announcements."
      ],
      [
        "What are players discussing after Season 2?",
        "Reviewed samples discuss temporary NPC Twine, Season 2 Prismana colour galleries and RV/Home upkeep. The Home discussion contains differing experiences and is not a community-wide survey."
      ],
      [
        "Can Reddit confirm a code or server outage?",
        "No. Verify a code, maintenance window or reward rule with an official announcement or reproducible current-client evidence."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.reddit.com/r/Aniimo/",
    "sourceType": "Public community samples; official facts linked separately"
  },
  {
    slug: "aniimo-official-website",
    title: "Aniimo Official Website and Links",
    description: "Find Aniimo official website, official Wiki, storefront links and safe navigation notes for download, codes and launch updates.",
    intro: "Official-link searches are protective: players want the real site, real store pages and real update sources. This page collects the navigation logic without replacing official destinations.",
    points: [
      ["Official website", "Use the Aniimo official website for campaign, launch and registration context."],
      ["Official Wiki", "Use the official Wiki as the preferred source for public Aniimo names, numbers and descriptions."],
      ["Official storefronts", "Use Steam, Epic Games Store, PlayStation, Xbox, App Store and Google Play links for platform-specific availability."],
    ],
    faq: [
      ["What is the official Aniimo website?", "Aniimo.games links users to the official Aniimo website and verified storefront pages from its source archive and platform guides."],
      ["Should I download Aniimo from third-party sites?", "No. Use official website or platform storefront links, especially before launch."],
    ],
  },
  {
    slug: "aniimo-apk",
    title: "Aniimo APK Download Safety",
    description: "Track Aniimo APK searches with official Android download guidance, Google Play status and mirror-safety warnings.",
    intro: "APK searches show download intent, but they are also risky before launch. This page sends users toward official Android sources and avoids hosting or recommending unofficial files.",
    points: [
      ["Official Android path", "Use Google Play and the official Aniimo website for Android availability and pre-registration status."],
      ["Avoid mirrors", "Do not use APK mirrors, modified clients, reposted installers or fake beta APKs before official availability is verified."],
      ["What to update after launch", "Add official Android install status, region notes, file-size details and device requirements only when storefronts or official sources confirm them."],
    ],
    faq: [
      ["Is Aniimo APK available?", "Aniimo.games does not recommend APK mirrors. Use Google Play or official Aniimo sources for Android access."],
      ["Is it safe to download Aniimo APK from third-party sites?", "No. Use official storefronts and avoid unofficial APK files, especially before launch."],
    ],
  },
  {
    slug: "aniimo-torrent",
    title: "Aniimo Torrent Safety",
    description: "Explain why Aniimo torrent searches should use official free-to-play storefronts instead of unofficial downloads.",
    intro: "Torrent searches can appear even for free-to-play games. This page protects users by explaining official platform paths and the risk of unofficial installers.",
    points: [
      ["Official platform path", "Aniimo is tracked through official website, Steam, Epic Games Store, Xbox, PlayStation, App Store and Google Play links."],
      ["Torrent risk", "Torrent files can contain outdated clients, modified files, malware or fake beta builds, and should not be used as a launch source."],
      ["Free-to-play context", "Because Aniimo is tracked as free-to-play, users should not need torrent downloads to access the game when official platform availability goes live."],
    ],
    faq: [
      ["Can I download Aniimo by torrent?", "Aniimo.games does not recommend torrent downloads. Use official storefronts and the official website."],
      ["Why avoid Aniimo torrents?", "Torrents can be unsafe, outdated or unofficial, especially around launch when fake clients often circulate."],
    ],
  },
  {
    slug: "aniimo-gameplay",
    title: "Aniimo Gameplay Guide: Catching, Twine, Combat & Exploration",
    description: "What is Aniimo gameplay like? Review creature catching, Twine, Homeland, combat, Egg Heist and open-world exploration from confirmed sources.",
    image: "/images/media/aniimo-exploration-footage.webp",
    intro: "Gameplay searches help users decide whether Aniimo is worth following. This page summarizes confirmed public systems while keeping exact balance, route and progression details for launch verification.",
    points: [
      ["Core loop", "Official public material positions Aniimo around creature catching, collecting, open-world exploration and the world of Idyll."],
      ["Distinctive systems", "Twine, Aniipods, Homeland, RV interactions, real-time challenges and Egg Heist are the safest confirmed gameplay anchors."],
      ["Current discussion", "Players are discussing whether launch progression favors building a deep single-Aniimo setup or collecting and developing a wider roster. Treat this as community feedback until live systems are tested."],
      ["What still changes", "Exact combat values, route requirements, progression pacing, rewards and endgame loops need official or live-game confirmation."],
    ],
    faq: [
      ["What is Aniimo gameplay like?", "Aniimo is tracked as a creature-catching open-world RPG with catching, Twine, exploration, Homeland and Egg Heist systems."],
      ["Does Aniimo.games have gameplay guides?", "Yes. Start with beginner guides, mechanics pages, map pages and launch verification notes."],
    ],
  },
  {
    slug: "aniimo-combat",
    title: "Aniimo Combat Guide",
    description: "Track Aniimo combat questions around roles, elements, Twine, real-time challenges and launch verification without final balance claims.",
    image: "/images/media/aniimo-combat-preview.webp",
    intro: "Combat searches ask whether Aniimo has battles, roles, team planning and skill expression. This page can explain confirmed public combat-adjacent systems while keeping exact stats and meta rankings for live testing.",
    points: [
      ["Confirmed anchors", "Aniimo.games can connect combat intent to roles, elements, Twine, real-time challenges and Egg Heist without inventing exact values."],
      ["Damage and role boundary", "Official feedback describes a level-based baseline attack correction for non-DPS roles and a break-value role for BREAK Aniimo. This does not justify one universal attack build or a final ranking."],
      ["How to compare stats", "Compare the same Aniimo level, skill, target and buffs. Separate damage, support utility and break contribution before deciding whether a material investment is useful."],
      ["What to verify", "Damage values, cooldowns, enemy types, party rules, PVP impact, difficulty and best-team rankings need official or live-game evidence."],
      ["Internal links", "Combat updates should refresh role pages, best Aniimo watchlists, Twine abilities, Egg Heist and beginner guides."],
    ],
    faq: [
      ["Does Aniimo have combat?", "Aniimo.games tracks combat-related public systems such as roles, Twine, real-time challenges and Egg Heist, while exact rules need verification."],
      ["Is there an Aniimo combat meta?", "No final combat meta should be published before live balance, skill values and team rules are verified. Use role, element and evidence status as planning labels only."],
      ["How should I allocate stats?", "Do not use a universal attack recommendation. Record the role, level, skill, target, buffs and version; BREAK contribution and support utility may not be represented by one damage screenshot."],
    ],
  },
  {
    slug: "aniimo-solo",
    title: "Can You Play Aniimo Solo?",
    description: "Track Aniimo solo play questions around open-world exploration, catching, Homeland, Egg Heist and multiplayer systems.",
    intro: "Solo-play searches are decision-stage questions from users who like creature collecting but may not want mandatory co-op. This page separates single-player-friendly public systems from mode-specific multiplayer requirements that still need testing.",
    points: [
      ["Solo-friendly public systems", "Creature catching, exploration, database progression and Homeland are the safest systems to discuss for solo-intent users."],
      ["Team-mode boundary", "Egg Heist is described with three-player teams, so solo access, matchmaking and party-fill rules should wait for launch verification."],
      ["What to test", "After launch, check whether story, exploration, catching, daily tasks, events and rewards can be completed alone."],
    ],
    faq: [
      ["Can Aniimo be played solo?", "Aniimo.games should verify final solo progression after launch, while public systems suggest several non-team activities to track."],
      ["Is Egg Heist solo?", "Egg Heist is described with three-player teams, so solo queue or matchmaking details need official or live-game confirmation."],
    ],
  },
  {
    slug: "aniimo-review",
    title: "Aniimo Review Watchlist",
    description: "Prepare Aniimo review coverage with source-safe criteria for gameplay, performance, monetization, multiplayer and launch stability.",
    intro: "Review searches appear before and after launch, but final review claims should wait until the live game can be tested. This page explains what Aniimo.games will evaluate.",
    points: [
      ["Pre-launch boundary", "Before launch, this page should not publish a score or final verdict."],
      ["Review criteria", "After launch, evaluate download stability, performance, combat feel, catching, Twine utility, multiplayer, rewards and monetization."],
      ["Evidence needed", "Use platform, device, playtime, screenshots, issue logs and last-tested date before turning observations into review claims."],
    ],
    faq: [
      ["Is Aniimo reviewed yet?", "Aniimo.games should wait for live testing before publishing a final review."],
      ["What will an Aniimo review cover?", "A useful review should cover gameplay, platform performance, multiplayer, rewards, monetization and launch stability."],
    ],
  },
  {
    slug: "aniimo-demo",
    title: "Aniimo Demo and Playtest Status",
    description: "Track Aniimo demo, playtest and trial searches with official beta history and future test watchlist notes.",
    intro: "Demo searches overlap with beta and playtest searches. This page keeps past test information separate from future demo or trial claims.",
    points: [
      ["Current demo status", "Aniimo.games does not mark a public demo as active unless official sources or storefronts list one."],
      ["Past testing", `The tracked closed beta started on ${releaseInfo.closedBeta}, with signup deadline ${releaseInfo.betaSignupDeadline}.`],
      ["Future updates", "If a demo, trial or new playtest appears, update this page, beta key safety, download, launch tracker and source archive."],
    ],
    faq: [
      ["Is there an Aniimo demo?", "Aniimo.games does not confirm a public demo unless official sources or storefronts list one."],
      ["Is Aniimo playtest still open?", "The tracked closed beta is treated as a past milestone unless official sources announce another test."],
    ],
  },
  {
    slug: "aniimo-mmo",
    title: "Is Aniimo an MMO or Online RPG?",
    description: "Track whether Aniimo is an MMO, online RPG, multiplayer, co-op or open-world creature game while keeping final online-system claims verified.",
    intro: "MMO searches show genre confusion and now appear in early GSC data. This page clarifies Aniimo's confirmed open-world RPG positioning and separates it from unverified MMO-scale claims.",
    points: [
      ["Confirmed genre", "Official storefront language describes Aniimo as a free-to-play creature-catching open-world RPG."],
      ["Online systems", "Real-time challenges and Egg Heist are tracked, while server scale, shared-world rules and MMO-style features need verification."],
      ["Related pages", "Use multiplayer, co-op, PVP, crossplay and server-status pages for specific online-system questions."],
    ],
    faq: [
      ["Is Aniimo an MMO?", "Aniimo.games tracks Aniimo as a free-to-play creature-catching open-world RPG, not as a confirmed MMO unless official sources say so."],
      ["Is Aniimo a shared-world game?", "Aniimo.games does not confirm shared-world scale, server population or MMO structure until official or live-game verification exists."],
      ["Is Aniimo online multiplayer?", "Multiplayer-adjacent systems are tracked, but final online rules need official or live-game verification."],
    ],
  },
  {
    slug: "aniimo-evolution-list",
    title: "Aniimo Evolution List: Forms, Stages & Creature Families",
    description: "Browse the Aniimo evolution list with forms, Lumin/Gamma/Nova stages, creature families and requirements awaiting official verification.",
    intro: "Evolution-list searches come from players trying to understand forms and progression. Aniimo.games can support this intent through current stages and evolution notes while avoiding unverified requirements.",
    points: [
      ["Current database path", "Use the Aniimo database and evolution guide for tracked stages, families, official descriptions and detail pages."],
      ["What remains unverified", "Exact evolution items, levels, quest requirements, route triggers and alternate forms need official or live-game confirmation."],
      ["Page workflow", "When an evolution requirement is verified, update the individual Aniimo detail page, evolution hub, related stage pages and source archive."],
    ],
    faq: [
      ["Does Aniimo.games have an evolution list?", "Yes. The evolution hub and database detail pages track current evolution and form notes from available public data."],
      ["Are evolution requirements final?", "No. Exact evolution requirements should wait for official or live-game verification."],
    ],
  },
  {
    slug: "aniimo-locations",
    title: "Aniimo Locations: Creature Spawn Regions & Route Guide",
    description: "Find Aniimo locations by region, review current creature route notes and see which spawn points still need launch verification.",
    intro: "Location-list searches will become stronger after launch, but exact coordinates should not be invented. This page routes users to regions, location guides and verification queues.",
    points: [
      ["Current location model", "Aniimo.games tracks region assignments and location notes where available, while exact spawn points stay pending."],
      ["What to verify", "Capture region, route, weather, time of day, phenomenon, screenshot evidence, platform and last checked date before publishing exact locations."],
      ["Internal links", "Location pages should connect to map, region details, Aniimo detail pages and launch verification templates."],
    ],
    faq: [
      ["Where can I find Aniimo locations?", "Use the map, region pages and Aniimo detail pages for current source-labeled location notes."],
      ["Are exact spawn points confirmed?", "Exact spawn points should stay pending until official or live-game evidence verifies them."],
    ],
  },
  {
    slug: "aniimo-shiny",
    title: "Does Aniimo Have Shiny, Rare or Special Forms?",
    description: "Track Aniimo shiny forms, rare forms, color variants, special creatures and form searches without inventing unconfirmed variant systems.",
    intro: "Shiny, rare form and special form searches are common in creature-collecting games and now appear in early query data. Aniimo.games answers this intent carefully by separating confirmed forms, official names and any future rare-variant system.",
    points: [
      ["Current status", "Aniimo.games does not confirm shiny forms unless official sources or live-game evidence verify a rare color or variant system."],
      ["What is already tracked", "The database tracks public names, stages, elements, roles, evolution lines, aliases and source status."],
      ["After launch", "If rare forms exist, capture name, appearance, route, odds or trigger, screenshot evidence, platform and last verified date."],
    ],
    faq: [
      ["Are there shiny Aniimo?", "Aniimo.games does not confirm shiny forms until official or live-game verification exists."],
      ["Does Aniimo have rare forms?", "Rare or special forms should only be listed after official sources or launch verification confirm the form name, trigger and appearance."],
      ["Where would shiny Aniimo be tracked?", "If verified, rare variants should update the database, detail pages, map pages and launch verification notes."],
    ],
  },
  {
    slug: "aniimo-aniilog",
    title: "Aniimo Aniilog Guide",
    description: "Track Aniimo Aniilog searches, database meaning and what official or live data should confirm after launch.",
    intro: "Aniilog appears as a small SEMrush query. This page treats it as a terminology and system watchlist until official wording confirms the exact in-game meaning.",
    points: [
      ["Watchlist term", "Aniilog should stay as a watchlist term unless official pages, game UI or support text define it directly."],
      ["Likely content path", "If confirmed, connect Aniilog to database progress, creature records, collection tracking or guide history based on official wording."],
      ["Verification fields", "Capture screenshot, source URL, menu location, related reward or progression use and last checked date."],
    ],
    faq: [
      ["What is Aniilog in Aniimo?", "Aniimo.games keeps Aniilog as a watchlist term until official or in-game evidence defines it clearly."],
      ["Should Aniilog be in the glossary?", "Yes, once its official meaning is verified, it should become a glossary and guide-linked term."],
    ],
  },
  {
    slug: "aniimo-carried-items",
    title: "Aniimo Carried Items",
    description: "Prepare Aniimo carried item, held item, drop and item interaction coverage for launch verification.",
    intro: "Carried item searches suggest users expect item interactions with creatures. This page prepares the verification framework without claiming a held-item system before launch data exists.",
    points: [
      ["Current status", "Aniimo.games does not confirm carried or held item mechanics until official or live-game evidence supports them."],
      ["What to capture", "Record item name, source, affected Aniimo, route, reward table, restrictions, screenshot and last verified date."],
      ["Search intent", "Players may also mean held items, drops or loot interaction, so the page should make those terms explicit."],
      ["Related systems", "If confirmed, connect carried items to catching, rewards, Egg Heist, Twine, database detail pages and beginner guides."],
    ],
    faq: [
      ["Do Aniimo have carried items?", "Aniimo.games does not confirm carried items until official or live-game verification exists."],
      ["Are carried items the same as held items?", "Often the search intent overlaps, so the page should separate both terms and wait for verified mechanics."],
      ["Where will item drops be tracked?", "Verified items should update rewards, mode guides, Aniimo detail pages and launch verification notes."],
    ],
  },
  {
    slug: "aniimo-pax-east",
    title: "Aniimo PAX East Watchlist",
    description: "Track Aniimo PAX East searches, event footage, announcements and source-safe follow-up pages.",
    image: "/images/media/aniimo-pax-east-homeland.webp",
    intro: "Event searches can point to trailers, demos, interviews or preview coverage. This page keeps PAX East references as source leads until official material confirms what was shown.",
    points: [
      ["Event-source rule", "Use official event pages, official Aniimo posts, verified video uploads or storefront updates before treating PAX East details as confirmed."],
      ["What to catalog", "Track date, venue, video URL, featured gameplay, featured Aniimo, platform mentions and follow-up guide pages."],
      ["Internal links", "Connect verified event material to trailers, news, gameplay, demo status, media and source archive pages."],
    ],
    faq: [
      ["Was Aniimo at PAX East?", "Aniimo.games should only confirm PAX East details when official or verifiable event sources support them."],
      ["Where should PAX East footage go?", "Verified footage should update trailers, news, media gallery and source archive pages."],
    ],
  },
  {
    slug: "aniimo-tgs",
    title: "Aniimo TGS Watchlist",
    description: "Track Aniimo TGS searches, Tokyo Game Show watchlist notes, trailers, demos and official source updates.",
    intro: "TGS searches are event-intent searches. This page gives Aniimo.games a place to route users while keeping unverified show-floor claims out of core guides.",
    points: [
      ["Event-source rule", "Confirm TGS details through official Aniimo posts, Tokyo Game Show sources, platform channels or verified video uploads."],
      ["What to catalog", "Track presentation date, video source, featured systems, playable demo status, platform mentions and update impact."],
      ["Where updates flow", "Verified TGS news should update trailers, news tracker, release date, platform pages and source archive."],
    ],
    faq: [
      ["Is Aniimo at TGS?", "Aniimo.games should only confirm TGS participation when official or verifiable sources support it."],
      ["Can TGS footage confirm gameplay?", "It can support broad public features, but exact route, reward and balance claims still need stronger verification."],
    ],
  },
];

export const mechanicDeepDiveTopics = [
  {
    slug: "twine-abilities",
    title: "Aniimo Twine Abilities",
    description: "Track how Aniimo Twine abilities should be documented for combat, traversal, puzzles and route verification.",
    image: "/images/mechanics/mechanic-twine.webp",
    intro: "Twine ability searches will grow after launch because players will want to know which Aniimo helps with routes, combat roles and puzzle checks.",
    points: [
      ["Ability categories", "Use combat, traversal, puzzle, exploration and support as the first practical categories until official values are complete."],
      ["Detail-page workflow", "Each Aniimo detail page should receive a tested Twine use case only after official source text or live-game checks confirm it."],
      ["Avoid premature rankings", "Do not turn Twine ability pages into final tier lists until cooldowns, route access, combat values and team synergy can be tested."],
    ],
    faq: [
      ["Which Aniimo has the best Twine ability?", "Aniimo.games should not publish final Twine rankings before launch testing."],
      ["What should a Twine ability entry include?", "Useful entries should include source, ability purpose, route use, combat use, restrictions and last verified date."],
    ],
  },
  {
    "slug": "egg-heist-rules",
    "title": "Aniimo Egg Heist Rules: Season 2 Ranks & Crystal Mine Cavern",
    "description": "Check Season 2 Egg Heist rank resets, Crystal Mine Cavern tides, guards, gear cores and chip compatibility before choosing a mode and extraction route.",
    "image": "/images/mechanics/mechanic-egg-heist.webp",
    "intro": "Season 2 introduces Crystal Mine Cavern, a new Ability Tree, gear cores and three chip categories. The old Season 1 PvP test and Chaos entry notes remain historical references; check the current mode screen for today’s entry gates.",
    "points": [
      [
        "Rank transition",
        "Your final Season 1 rank determines your Season 2 starting rank. Regular rank rewards reset; Promotion Gift Boxes can only be claimed the first time you reach their rank. Eligible unclaimed Season 1 rank rewards are sent by in-game mail."
      ],
      [
        "Crystal Mine Cavern",
        "The Sanctum starts flooded. Offering Tidal Pearls at altars or defeating specific guards speeds up the receding tide. Terrain and passageways change as the water drops: reassess the extraction path before collecting newly exposed treasures."
      ],
      [
        "Guards",
        "Umbral Turbo summons Nimbi below 50% HP. Umbral Malevsera burns its own HP near a Pathfinder and cannot be damaged by your attacks; other guards and traps can defeat it. Keep it on-screen to stop it moving."
      ],
      [
        "Talents and challenges",
        "The new Ability Tree needs Season 2 upgrade materials. Season Challenges reset with new Elemental Challenges and Elite Showdowns. Co-op Challenges are described as a future update, not as already available."
      ],
      [
        "Equipment and chips",
        "Only newly obtained Season 2 gear gets a random core attribute for a playstyle such as DPS, BREAK or Heal. Existing gear remains usable. Chips now fall into Skill, DPS and Survival categories, with Season 1 chips compatible with both gear seasons."
      ],
      [
        "Shop and eggs",
        "The shop switches to Low-Level Damage Chips and Basic Capacity Expansion Chips. You can sell Ruins Aniimo Eggs from the inventory for the same Prismana Shell Shards as hatching them. Exact drop odds, optimal builds and income per run still need testing."
      ]
    ],
    "faq": [
      [
        "What resets in Season 2 Egg Heist?",
        "Season 1 final rank determines Season 2 starting rank. Regular rank rewards reset; the Promotion Gift Box is only claimable the first time its rank is reached. Eligible unclaimed Season 1 rank rewards arrive by in-game mail."
      ],
      [
        "Can I use Season 1 equipment and chips?",
        "Yes. Existing Season 1 gear remains usable without core attributes. Season 1 chips work with both gear seasons; only newly obtained Season 2 gear gets the new random core attribute."
      ],
      [
        "How does Crystal Mine Cavern work?",
        "The Sanctum starts flooded. Offering Tidal Pearls at altars or defeating specific guards makes the tide recede faster, exposing different terrain, passageways and treasure. Reassess the extraction route as water levels change."
      ],
      [
        "Are exact Egg Heist drop rates confirmed?",
        "The update describes reward and system changes, but does not establish an exact drop table, best build or guaranteed income per run. Check current mode rules and source-labeled evidence before spending resources."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.aniimo.com/newslist/detail/100386",
    "sourceType": "Official Season 2 update notice"
  },
  {
    "slug": "egg-heist-rewards",
    "title": "Aniimo Egg Heist Rewards: Season 2 Reset, Mail & Collectibles",
    "description": "Find Season 2 Egg Heist rank-reward resets, Promotion Gift Box exceptions, unclaimed reward mail, new collectibles, shop chips and egg-selling rules.",
    "image": "/images/mechanics/mechanic-egg-heist.webp",
    "intro": "Regular rank rewards reset in Season 2, while Promotion Gift Boxes remain first-time claims. Eligible unclaimed Season 1 rank rewards are delivered through game mail. Use these rules before assuming a missing reward was lost.",
    "points": [
      [
        "Rank transition",
        "Your final Season 1 rank determines your Season 2 starting rank. Regular rank rewards reset; Promotion Gift Boxes can only be claimed the first time you reach their rank. Eligible unclaimed Season 1 rank rewards are sent by in-game mail."
      ],
      [
        "Crystal Mine Cavern",
        "The Sanctum starts flooded. Offering Tidal Pearls at altars or defeating specific guards speeds up the receding tide. Terrain and passageways change as the water drops: reassess the extraction path before collecting newly exposed treasures."
      ],
      [
        "Talents and challenges",
        "The new Ability Tree needs Season 2 upgrade materials. Season Challenges reset with new Elemental Challenges and Elite Showdowns. Co-op Challenges are described as a future update, not as already available."
      ],
      [
        "Shop and eggs",
        "The shop switches to Low-Level Damage Chips and Basic Capacity Expansion Chips. You can sell Ruins Aniimo Eggs from the inventory for the same Prismana Shell Shards as hatching them. Exact drop odds, optimal builds and income per run still need testing."
      ]
    ],
    "faq": [
      [
        "What resets in Season 2 Egg Heist?",
        "Season 1 final rank determines Season 2 starting rank. Regular rank rewards reset; the Promotion Gift Box is only claimable the first time its rank is reached. Eligible unclaimed Season 1 rank rewards arrive by in-game mail."
      ],
      [
        "Can I use Season 1 equipment and chips?",
        "Yes. Existing Season 1 gear remains usable without core attributes. Season 1 chips work with both gear seasons; only newly obtained Season 2 gear gets the new random core attribute."
      ],
      [
        "How does Crystal Mine Cavern work?",
        "The Sanctum starts flooded. Offering Tidal Pearls at altars or defeating specific guards makes the tide recede faster, exposing different terrain, passageways and treasure. Reassess the extraction route as water levels change."
      ],
      [
        "Are exact Egg Heist drop rates confirmed?",
        "The update describes reward and system changes, but does not establish an exact drop table, best build or guaranteed income per run. Check current mode rules and source-labeled evidence before spending resources."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.aniimo.com/newslist/detail/100386",
    "sourceType": "Official Season 2 update notice"
  },
  {
    slug: "lost-isles-guide",
    title: "Aniimo Lost Isles Guide",
    description: "Track Lost Isles as the Egg Heist setting and prepare route, reward and rules verification after launch.",
    image: "/images/mechanics/mechanic-egg-heist.webp",
    intro: "Lost Isles is the established Egg Heist setting, while Season 1 Part 2 separately adds Whisperwake Isles as a new exploration area. Keep these names and page purposes separate until official map data confirms how they relate.",
    points: [
      ["Mode context", "Lost Isles should be tied to Egg Heist until official sources clarify broader map access."],
      ["Whisperwake boundary", "Whisperwake Isles is a new Season 1 Part 2 exploration area with four new areas and 51 new Aniimo. This page does not treat it as the same place as Lost Isles."],
      ["Verification fields", "Track route screenshots, team objectives, enemy pressure, extraction rules and reward sources after launch."],
      ["Map boundary", "Do not merge Lost Isles with public region pages unless official map data confirms that relationship."],
    ],
    faq: [
      ["Is Lost Isles a region?", "Aniimo.games treats Lost Isles as an Egg Heist setting until official map information confirms more."],
      ["Will Lost Isles appear on the map page?", "It can be linked from the map page as a watchlist area, but exact routes need launch verification."],
    ],
  },
];

export const mediaDetailTopics = [
  {
    slug: "aniimo-trailers",
    title: "Aniimo Trailers",
    description: "Track official Aniimo trailers, announcement videos, platform clips, gameplay footage and what each video confirms.",
    intro: "Trailer searches have measurable demand in the SEMrush export. This page should summarize what official videos show, then link users to safer guide pages for confirmed systems and launch information.",
    points: [
      ["What to catalog", "Track video title, official channel, publish date, featured systems, featured Aniimo, platform mentions and source URL."],
      ["What to avoid", "Do not convert trailer visuals into exact spawn, route or combat values without official or live-game confirmation."],
      ["Best internal links", "Trailer pages should link to download, release date, Twine, Egg Heist, media gallery and source archive pages."],
    ],
    faq: [
      ["Can trailer footage confirm gameplay mechanics?", "It can support broad public features, but exact values and routes still need stronger verification."],
      ["Where should new Aniimo trailers be added?", "Add them to this page, the media gallery, source archive and update log."],
    ],
  },
  {
    slug: "aniimo-logo",
    title: "Aniimo Logo: Official Image, PNG Use & Brand Assets",
    description: "Find the Aniimo logo, official image usage notes, PNG guidance, source context and brand-asset links on Aniimo.games.",
    intro: "Logo searches can bring image traffic and brand-verification users. This page keeps logo usage tied to site navigation, media assets and official-source context.",
    points: [
      ["Current site logo", "Aniimo.games uses a compressed brand image for site navigation and keeps production media under asset checks."],
      ["Source boundary", "Official logos and brand marks should be used only when rights, source and page purpose are clear."],
      ["Search intent", "Logo PNG searches usually want a clean brand image, not a gallery of every logo variant or fan repost."],
      ["Image SEO", "Logo pages should use descriptive alt text, stable dimensions, compressed assets and links to media and source archive pages."],
    ],
    faq: [
      ["Where is the Aniimo logo used?", "Aniimo.games uses a brand image in the site header and tracks media assets through the media gallery and asset audit."],
      ["Can I download an Aniimo logo PNG?", "Use the official image on Aniimo.games or the official brand source when reuse rights are clear."],
      ["Can I use the Aniimo logo?", "Check official Aniimo or publisher brand guidance before reusing logos outside this guide context."],
    ],
  },
  {
    slug: "aniimo-screenshots",
    title: "Aniimo Screenshots",
    description: "Browse Aniimo screenshot coverage for regions, creatures, platform pages and guide visuals.",
    intro: "Screenshot pages support image search and help users inspect regions and creatures without burying media inside long guide pages.",
    points: [
      ["Image SEO", "Each screenshot should have descriptive alt text, compressed WebP format, stable dimensions and a page it supports."],
      ["Source clarity", "Official images, site-prepared composites and community captures should be labeled differently."],
      ["After launch", "Add route screenshots only when they are tied to a verified location, time, condition and source."],
    ],
    faq: [
      ["Why make screenshot pages?", "They help image discovery, internal linking and user inspection of official regions and character art."],
      ["Can community screenshots be used?", "Only when rights and source status are clear, and they should not replace official verification."],
    ],
  },
  {
    slug: "aniimo-region-art",
    title: "Aniimo Region Art",
    description: "Browse Aniimo region art for Mistwoods, Echoback Landing, Sea of Flowers, Blitzwood, Nimbus Fields and Forest of Falling Stars.",
    intro: "Region art helps map pages feel useful before exact coordinates are available. It also gives each region a stronger image-search target.",
    points: [
      ["Covered regions", "The current gallery covers six public region pages with compressed WebP artwork."],
      ["Alt text plan", "Each region image should describe the region name and purpose, not generic fantasy scenery."],
      ["Future updates", "After launch, add verified route screenshots beside each region artwork when available."],
    ],
    faq: [
      ["Which Aniimo regions have art?", "Mistwoods, Echoback Landing, Sea of Flowers, Blitzwood, Nimbus Fields and Forest of Falling Stars currently have region artwork."],
      ["Should region art claim exact spawn data?", "No. Region art supports context, while spawn data needs live verification."],
    ],
  },
];

export const conversionTopics = [
  {
    slug: "aniimo-launch-countdown",
    title: "Aniimo Launch Countdown",
    description: "Track Aniimo launch countdown planning for PC, console, iOS and Android without claiming exact unlock hours before storefront confirmation.",
    intro: "Countdown searches become stronger as launch approaches. This page gives players a source-safe place to check dates, platform windows and what still needs confirmation.",
    points: [
      ["PC and console window", `Aniimo.games tracks PC and console launch for ${releaseInfo.pcConsole}.`],
      ["Mobile window", `Aniimo.games tracks mobile launch for ${releaseInfo.mobile}.`],
      ["Unlock-hour watchlist", "Exact hourly unlock timing can vary by platform, region and storefront, so it should remain watchlist until official confirmation."],
    ],
    faq: [
      ["When is the Aniimo launch countdown?", `Use ${releaseInfo.pcConsole} for PC and console planning, and ${releaseInfo.mobile} for mobile planning.`],
      ["Does Aniimo.games know the exact unlock time?", "Not yet. Exact unlock hours should come from official posts or storefront updates."],
    ],
  },
  {
    slug: "aniimo-wishlist-guide",
    title: "Aniimo Wishlist Guide",
    description: "Find where to wishlist Aniimo on Steam, Epic Games Store, PlayStation and Xbox before launch.",
    intro: "Wishlist intent is close to conversion. This guide sends users toward official platform pages and away from unsafe installers.",
    points: [
      ["PC wishlist", "Use Steam or Epic Games Store for PC wishlist tracking."],
      ["Console wishlist", "Use PlayStation and Xbox listings for console wishlist tracking."],
      ["Account planning", "Wishlist with the account you expect to use at launch so notifications and store access stay aligned."],
    ],
    faq: [
      ["Where can I wishlist Aniimo?", "Use official Steam, Epic Games Store, PlayStation, Xbox or Aniimo website links."],
      ["Is wishlisting the same as downloading?", "No. Wishlist and pre-registration flows track launch availability; downloads appear when the storefront makes them available."],
    ],
  },
  {
    slug: "aniimo-pre-register-guide",
    title: "Aniimo Pre-Register: Rewards, Susuta Egg & Stores",
    description: "Learn where to pre-register for Aniimo, track pre-registration rewards, Susuta egg, Google Play, App Store and how rewards differ from redeem codes.",
    intro: "Pre-registration pages are already earning clicks, especially around rewards and Portuguese `pre registro` searches. This guide answers platform, reward and code-boundary questions in one source-safe place.",
    points: [
      ["Use official sources", "Start with the official Aniimo website, App Store and Google Play listings when available in your region, especially for mobile launch planning."],
      ["Reward tracking", "Confirmed reward tracking includes milestone items, Prismana choice notes and the mysterious Susuta egg."],
      ["Codes boundary", "Pre-registration rewards are not active redeem codes unless an official code string is published."],
    ],
    faq: [
      ["Where do I pre-register for Aniimo?", "Use the official Aniimo website and official mobile store pages such as Google Play and App Store when available in your region."],
      ["Are pre-registration rewards Aniimo codes?", "Not automatically. Aniimo.games tracks rewards and redeem codes separately."],
      ["Does Aniimo pre-registration include Susuta?", "Aniimo.games tracks the mysterious Susuta egg as a pre-registration reward item, with claim details pending official or launch verification."],
    ],
  },
  {
    slug: "aniimo-safe-download-checklist",
    title: "Aniimo Safe Download Checklist",
    description: "Use this Aniimo safe download checklist before installing the game on PC, console, iOS or Android.",
    intro: "Safe-download searches are protective and commercial-intent adjacent. This checklist helps users choose official links before launch.",
    points: [
      ["Confirm publisher and store", "Check that the listing matches official Aniimo, Pawprint Studio or the official storefront path."],
      ["Avoid unofficial files", "Avoid APK mirrors, reposted installers, fake beta clients and compressed game files before official availability."],
      ["Use platform pages", "Follow Aniimo.games platform pages to move from overview to the exact official storefront."],
    ],
    faq: [
      ["Is Aniimo APK available?", "Aniimo.games does not recommend APK mirrors. Use Google Play or official sources."],
      ["What is the safest way to download Aniimo?", "Use the official website or the official platform store for your device."],
    ],
  },
];

export const refreshPlanningTopics = [
  {
    slug: "gsc-refresh-plan",
    title: "Aniimo GSC Refresh Plan",
    description: "Plan how Aniimo.games should use Google Search Console impressions, queries and countries to refresh pages after indexing begins.",
    intro: "GSC-driven refresh pages should not guess demand. They should wait for impressions, then improve pages that are close to ranking or getting unexpected queries.",
    points: [
      ["First review window", "Review Search Console after sitemap discovery and again when important pages have enough impressions to show query patterns."],
      ["What to prioritize", "Prioritize pages with impressions, low CTR, average positions near page one, or unexpected country/language demand."],
      ["What to update", "Refresh title tags, FAQ blocks, internal links, content depth and source freshness before creating duplicate pages."],
    ],
    faq: [
      ["When should Aniimo.games use GSC data?", "Use it after Google has discovered and sampled enough pages to show query and country patterns."],
      ["Should every query become a new page?", "No. Improve existing pages first unless a query has distinct intent."],
    ],
  },
  {
    slug: "query-refresh-watchlist",
    title: "Aniimo Query Refresh Watchlist",
    description: "Track Aniimo queries that should trigger page updates, new FAQs or future content expansion.",
    intro: "This watchlist turns future GSC queries into an editorial workflow so the site can grow from real demand rather than guesses.",
    points: [
      ["Download queries", "If users search platform plus download terms, improve the matching platform and download pages first."],
      ["Codes queries", "If code impressions grow before official codes exist, strengthen the no-code explanation and rewards/codes distinction."],
      ["Creature queries", "If individual Aniimo names get impressions, expand detail pages with stronger internal links and source notes."],
    ],
    faq: [
      ["What queries should be watched first?", "Download, release date, codes, platforms, creature names, Twine, Egg Heist and region searches."],
      ["How should refreshes be logged?", "Update the page, source archive, update log and requirements status when a meaningful refresh ships."],
    ],
  },
];

export const glossaryTopics = [
  ["pathfinder", "Pathfinder", "The player identity used in Aniimo public material. Use this term for guides about exploration, progression and player-side launch planning."],
  ["idyll", "Idyll", "The continent where Aniimo takes place. Use this term for world, region and map pages."],
  ["twine", "Twine", "The official system that lets players become collected Aniimo and use their abilities for combat, traversal, exploration and puzzles."],
  ["aniipod", "Aniipod", "The catching item associated with finding and collecting Aniimo. Exact item tiers and catch rates need launch verification."],
  ["homeland", "Homeland", "The personal home-base system tied to RV, crops, decoration and Aniimo interactions."],
  ["rv", "RV", "The personal vehicle and home-base anchor mentioned in official Homeland descriptions."],
  ["prismana", "Prismana", "A special form/reward term connected to the Junior Wayfarer reward choice. Exact form behavior should stay tied to official source updates."],
  ["egg-heist", "Egg Heist", "An official PVEVP mode where three-player teams search and battle in the Lost Isles."],
].map(([slug, term, definition]) => ({
  slug,
  title: `${term} Meaning in Aniimo`,
  description: `Learn what ${term} means in Aniimo and where the term fits in official guides, wiki pages and launch tracking.`,
  term,
  definition,
  intro: `${term} is a recurring Aniimo term used across guide, wiki, launch or rewards pages. This glossary entry gives players a plain-English definition, links the term to related site sections and keeps exact launch-only values separate until official or in-game verification exists.`,
  points: [
    ["Plain meaning", definition],
    ["Where it appears", `${term} should be linked from related guide pages so players can move between mechanics, rewards, regions and database entries.`],
    ["Verification note", "If a later official source changes the wording or adds exact values, update this glossary page before refreshing related guides."],
  ],
  faq: [
    [`What does ${term} mean in Aniimo?`, definition],
    [`Is ${term} final launch data?`, "This glossary tracks public terminology. Exact values, unlock rules and route requirements should still be verified after launch when needed."],
  ],
}));

export const troubleshootingTopics = [
  {
    "slug": "aniimo-server-status",
    "title": "Aniimo Server Status: Maintenance Notices & Login Checks",
    "description": "Track Aniimo server status through dated maintenance notices, APAC/EU/Americas schedules and login checks. This guide does not provide live server telemetry.",
    "intro": "This guide records dated official maintenance and issue notices; it is not a live server monitor. The December 10 issue notice does not announce a game-wide outage. Check newer official notices and your region before retrying login.",
    "points": [
      [
        "Recorded maintenance",
        "The Season 2 notice scheduled APAC maintenance December 10, 07:00–15:00 UTC+8, Europe December 9, 23:00–December 10, 07:00 UTC+0, and Americas December 9, 19:00–December 10, 03:00 UTC-4. These are historical windows, not current outage indicators."
      ],
      [
        "Check your client",
        "Restart after the update, confirm the correct account and server, then record exact error, platform, client build and time if login still fails."
      ],
      [
        "Scene-specific performance",
        "The December notice scopes wind-effect frame-rate issues to Android and PC in Icewind Coast and Frostbound Reaches. That symptom alone does not establish an outage."
      ]
    ],
    "faq": [
      [
        "Are Aniimo servers down right now?",
        "This page has no live server telemetry. Consult the latest official notices; the reviewed December 10 issue notice does not report an Aniimo-wide outage."
      ],
      [
        "Is the December 10 maintenance still running?",
        "The published December 10 window is historical. Use the latest official incident notice for any current maintenance or extension, rather than treating an old schedule as active."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.aniimo.com/newslist/detail/100275",
    "sourceType": "Official Season 2 update notice"
  },
  {
    "slug": "aniimo-known-issues",
    "title": "Aniimo Known Issues: Season 2 Quests, Hat Claims & PC Stutter",
    "description": "Check the December 10 Aniimo known issues: Prawn Punch Hat claims, stuck quest tracker, Android/PC wind-effect frame rate and rare PC stutter with safe next steps.",
    "intro": "The December 10 notice records a shop accessory claim issue, a rare stuck or missing quest tracker and platform-specific performance problems. Check these scoped symptoms before diagnosing a game-wide outage. Earlier reports remain date-labeled below.",
    "points": [
      [
        "Prawn Punch Hat",
        "The accessory may not unlock after purchase from the Curio Corner Shop. The official notice says affected Pathfinders will receive it later; do not buy repeatedly to force an unlock."
      ],
      [
        "Quest tracker",
        "The left-hand quest tracker may rarely get stuck or disappear. Record the quest, platform, client build and screenshot for support; no universal workaround is given in the notice."
      ],
      [
        "High-wind areas",
        "On Android and PC, ground-level wind effects in Icewind Coast and Frostbound Reaches may render at a low frame rate. This is a scene-specific issue, not evidence of a server outage."
      ],
      [
        "PC stutter",
        "The notice suggests restarting the client for rare PC stutter. Recheck later official notices before treating an older issue as still unresolved."
      ]
    ],
    "faq": [
      [
        "What issues are acknowledged after the Season 2 update?",
        "The reviewed December 10 notice lists Prawn Punch Hat unlock failure, a stuck or disappearing quest tracker, low frame rates from wind effects on Android/PC in two named areas, and rare PC stutter."
      ],
      [
        "Should I buy the Prawn Punch Hat again if it did not unlock?",
        "Do not repeatedly purchase to force an unlock. The official notice says affected Pathfinders will receive the accessory later; record your account, server and purchase result for support."
      ],
      [
        "What should I try for PC stutter?",
        "The official notice suggests restarting the game client for rare PC stutter. If the symptom persists, record build, settings, area and device information and check later notices."
      ]
    ],
    "checked": "2026-12-12",
    "source": "https://www.aniimo.com/newslist/detail/100275",
    "sourceType": "Official Season 2 update notice"
  },
  {
    slug: "aniimo-download-not-available",
    title: "Aniimo Download Not Available",
    description: "Troubleshoot why Aniimo download, wishlist, pre-order or pre-registration may not appear on your platform yet.",
    intro: "Aniimo is live on PC, consoles and mobile. A missing download button can still be a storefront, region, account, device or rollout issue rather than a reason to use mirrors.",
    points: [
      ["Check the platform", "PC, Steam, Epic, PS5, Xbox, iOS and Android are live according to official launch news. Check the official mobile store by country and device."],
      ["Check the right storefront", "Use Steam, Epic Games Store, PlayStation, Xbox, App Store, Google Play or the official Aniimo website."],
      ["Avoid mirrors", "Do not use APK mirrors, reposted installers or unofficial download buttons when official store access is not live."],
    ],
    faq: [
      ["Why can't I download Aniimo yet?", "The game may not be live on your platform, region or storefront account yet."],
      ["Should I use an APK mirror?", "No. Use official storefronts and avoid mirrors, especially before launch."],
    ],
  },
  {
    slug: "aniimo-store-page-not-visible",
    title: "Aniimo Store Page Not Visible",
    description: "Check why an Aniimo Steam, Epic, PlayStation, Xbox, App Store or Google Play listing may not be visible in your region.",
    intro: "Storefront visibility can vary by country, account region, device support and rollout timing. This page gives users a safe checklist.",
    points: [
      ["Use official links", "Start from the platform hub or official website rather than searching through reposted links."],
      ["Check account region", "Mobile and console store pages can vary by country or storefront account settings."],
      ["Try another official source", "If one platform page is not visible, use the official website or another confirmed storefront to track updates."],
    ],
    faq: [
      ["Does a missing store page mean Aniimo is canceled?", "No. Store visibility can change by region and rollout timing."],
      ["Where should I check first?", "Start from the official Aniimo website or the platform page linked from Aniimo.games."],
    ],
  },
  {
    slug: "aniimo-pre-registration-not-working",
    title: "Aniimo Pre-Registration Not Working",
    description: "Troubleshoot Aniimo pre-registration, wishlist and pre-order issues while staying on official sources.",
    intro: "Pre-registration problems often come from region, account, device or store rollout differences. Keep reward and code claims separate while checking.",
    points: [
      ["Confirm the official page", "Use the official Aniimo website or official mobile storefront pages."],
      ["Check account status", "Use the account you plan to play with at launch so reward notices and store alerts stay aligned."],
      ["Separate rewards from codes", "Pre-registration rewards are not the same as active redeem codes unless an official code string is published."],
    ],
    faq: [
      ["Will pre-registration rewards require a code?", "Not necessarily. Rewards and redeem codes should be tracked separately until official claim steps are known."],
      ["What if pre-registration is unavailable in my region?", "Check again later through official storefronts because regional availability can change before launch."],
    ],
  },
  {
    slug: "aniimo-region-availability",
    title: "Aniimo Region Availability",
    description: "Track Aniimo regional availability questions for mobile stores, console stores and launch timing.",
    intro: "Region availability is a high-intent launch question, but the site should avoid country-by-country claims until storefronts or official news confirm them.",
    points: [
      ["Known platform path", "Aniimo.games tracks official PC, console and mobile storefronts."],
      ["Country-level watchlist", "Exact country availability should be verified from each store or official announcement."],
      ["GSC follow-up", "After impressions arrive, prioritize country pages only when query data proves demand."],
    ],
    faq: [
      ["Is Aniimo available in every country?", "Aniimo.games does not claim full country availability without storefront or official confirmation."],
      ["Should the site build country pages now?", "Not yet. Country pages should wait for Search Console demand and official availability data."],
    ],
  },
];

export const mediaGalleryItems = [
  ["Hero art", "/images/hero-aniimo.webp", "Official-style hero image used for the Aniimo.games home page and social preview planning."],
  ["Default social image", "/images/og-default.webp", "Open Graph fallback image used when guide pages are shared on social platforms, chat apps and search result previews."],
  ["Download banner", "/images/banners/banner-download.webp", "Download guide banner for platform and safe-install pages."],
  ["Rewards banner", "/images/banners/banner-rewards.webp", "Rewards guide banner for pre-registration and milestone pages."],
  ["Susuta Hunt banner", "/images/banners/banner-susuta-hunt.webp", "Event-style banner used for Susuta reward and campaign context."],
  ["Twine mechanic", "/images/mechanics/mechanic-twine.webp", "Mechanic image used by Twine and Twine ability pages."],
  ["Egg Heist mechanic", "/images/mechanics/mechanic-egg-heist.webp", "Mechanic image used by Egg Heist rules, rewards and Lost Isles pages."],
  ["Homeland mechanic", "/images/mechanics/mechanic-homeland.webp", "Mechanic image used by Homeland and home-base guide pages."],
  ["Aniipod mechanic", "/images/mechanics/mechanic-aniipod.webp", "Mechanic image used by catching, Aniipod and safe-download education pages."],
  ["Mistwoods region", "/images/regions/region-mistwoods.webp", "Region artwork used by Mistwoods map and location pages."],
  ["Echoback Landing region", "/images/regions/region-echoback-landing.webp", "Region artwork used by Echoback Landing map and location pages."],
  ["Sea of Flowers region", "/images/regions/region-sea-of-flowers.webp", "Region artwork used by Sea of Flowers map and location pages."],
  ["Blitzwood region", "/images/regions/region-blitzwood.webp", "Region artwork used by Blitzwood map and location pages."],
  ["Nimbus Fields region", "/images/regions/region-nimbus-fields.webp", "Region artwork used by Nimbus Fields map and location pages."],
  ["Forest of Falling Stars region", "/images/regions/region-forest-of-falling-stars.webp", "Region artwork used by Forest of Falling Stars map and location pages."],
  ["Real-time challenges", "/images/media/aniimo-real-time-challenges.webp", "Gameplay preview showing a real-time challenge encounter and team interface."],
  ["Global launch announcement", "/images/media/aniimo-global-launch.webp", "Official-style launch announcement artwork showing PC, console and mobile timing."],
  ["Exploration footage", "/images/media/aniimo-exploration-footage.webp", "In-game exploration footage showing traversal through an outdoor Aniimo environment."],
  ["Exploration preview", "/images/media/aniimo-exploration.webp", "Exploration preview showing a player character moving through a bright natural area."],
  ["PAX East Homeland preview", "/images/media/aniimo-pax-east-homeland.webp", "PAX East preview artwork showing Homeland context and an Aniimo encounter."],
  ["Event plaza", "/images/media/aniimo-event-plaza.webp", "Event plaza scene with Aniimo gathered around a decorated public space."],
  ["Character preview", "/images/media/aniimo-character-preview.webp", "Character and Aniimo preview image for media and reveal context."],
  ["Aniimo events", "/images/media/aniimo-events.webp", "Aniimo event preview artwork for announcements and limited-time activity coverage."],
  ["Evolution forms preview", "/images/media/aniimo-evolution-forms.webp", "Evolution preview showing multiple Aniimo forms and stage progression."],
  ["Combat preview", "/images/media/aniimo-combat-preview.webp", "Combat preview showing an Aniimo encounter and active battle effects."],
  ["Twine combat", "/images/media/aniimo-twine-combat.webp", "Gameplay screenshot showing Twine combat controls and a live encounter."],
  ["Official Wiki gallery", "/images/media/aniimo-official-wiki-gallery.webp", "Official Wiki gallery screenshot showing Aniimo media and game information."],
  ["Steam store listing", "/images/media/aniimo-steam-store.webp", "Steam store listing screenshot for Aniimo PC availability and media."],
  ["Xbox store listing", "/images/media/aniimo-xbox-store.webp", "Xbox store listing screenshot for Aniimo console availability."],
  ["PlayStation store listing", "/images/media/aniimo-playstation-store.webp", "PlayStation Store listing screenshot for Aniimo PS5 availability."],
  ["Google Play listing", "/images/media/aniimo-google-play-store.webp", "Google Play listing screenshot for Aniimo Android pre-registration."],
].map(([title, image, description]) => ({ title, image, description }));

export const sourceArchiveItems = [
  ["Season 2 Part I update (December 8, 2026)", officialLinks.seasonTwoUpdate, "December 10 update, four new areas, 69 Aniimo, Egg Heist, Home, growth and server-specific event schedules.", "2026-12-12"],
  ["Season 2 improvements and fixes (December 8, 2026)", officialLinks.seasonTwoKnownIssues, "Aniipod Ultra, Quick Twine, controller, Steam Deck, macOS and platform changes; bug fixes are version-scoped.", "2026-12-12"],
  ["Season 2 launch-day issues (December 10, 2026)", officialLinks.seasonTwoLaunchIssues, "Prawn Punch Hat, quest tracker, high-wind effects and PC stutter; separate from earlier fixed issues.", "2026-12-12"],
  ["Official website", officialLinks.website, "Launch rewards, registration flow, platform links and campaign messaging."],
  ["Official main site", officialLinks.main, "Launch announcements, beta timeline and news updates."],
  ["Official PC and console launch notice (September 16, 2026)", officialLinks.liveLaunch, "Live PC and console availability, September 23 mobile timing, PC-mobile shared data and launch queue guidance."],
  ["Official PC and console support FAQ (September 14, 2026)", officialLinks.pcConsoleSupport, "Installation, storage, supported regions, server boundaries and console pre-order claim guidance."],
  ["Developer letter (September 3, 2026)", officialLinks.developerLetter, "PC, console and Xbox Cloud Gaming launch on September 16, mobile launch on September 23, and the development team's launch context."],
  ["Official Wiki", officialLinks.officialWiki, "Public Aniimo names, numbers, descriptions and visible index changes."],
  ["Steam", officialLinks.steam, "PC storefront wording, wishlist state, tags, media and release availability."],
  ["Epic Games Store", officialLinks.epic, "Epic storefront wording, wishlist state and PC release availability."],
  ["PlayStation", officialLinks.playstation, "PS5 listing state, console availability and regional storefront wording."],
  ["Xbox Store", officialLinks.xbox, "Xbox listing state, console availability and regional storefront wording."],
  ["App Store", officialLinks.appStore, "iOS pre-order, mobile release visibility and regional storefront wording."],
  ["Google Play", officialLinks.googlePlay, "Android pre-registration, mobile release visibility and store-description changes."],
].map(([title, url, scope, checked]) => ({ title, url, scope, lastChecked: checked || sourceLastChecked }));
