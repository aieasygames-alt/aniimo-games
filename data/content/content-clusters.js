import { applySeasonTwoReview } from "./season-two.js";
import { applyDecemberEighteenReview } from "./december-eighteen-review.js";
import { applyDecemberTwentySixReview } from "./december-twenty-six-review.js";
import { applySearchCtrReview } from "./search-ctr-review.js";
import { eggHeistAmaTopic } from "./ama-responses.js";
import { tempestraTopic, starfrostWishesTopic } from "./event-guides.js";
import { eggHeistMapTopic } from "./egg-heist-map-guide.js";
import { applyDecemberReview } from './december-rollover.js';
import { applyDiscoveryReview } from './discovery-review.js';
import { applyTaskExpansionReview } from "./task-expansion-review.js";
import { applyRankingTaskReview } from "./ranking-task-review.js";
import { applySearchIntentReview } from "./search-intent-review.js";
import { applyPublicationReview } from "./publication-review.js";
import { applyIberianPlayerReview } from "./iberian-player-review.js";
import { applyLocalizedPublicationReview } from "./localized-publication-review.js";
import { applyEntryReview } from "./entry-guides.js";
import { reviewedChoiceTopics, decisionGuideTopics } from "./choice-guides.js";
import { explorationGuideTopics, applyExplorationGuideReview } from "./exploration-guides.js";
import { applySystemGuideReview } from "./system-guides.js";
import { applyPlayerTopicReview } from "./player-guides.js";
import { novemberGuideTopics, applyNovemberReview } from "./november-refresh.js";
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
    locale: "de",
    slug: "aniimo-controller-support",
    title: "Aniimo Controller Support: PC, Konsole und Mobile",
    description: "Pruefe auf Deutsch den Aniimo Controller Support fuer PC, Xbox, PS5, Steam Deck und Mobile sowie den aktuellen Verifizierungsstatus.",
    intro: "Controller Support ist eine der haeufigsten Aniimo Fragen nach dem Launch. Diese Seite trennt offizielle Plattformwege von Eingabeoptionen, die erst durch Support-Hinweise oder reproduzierbare Tests bestaetigt werden muessen.",
    points: [
      ["PC", "Steam und Epic Games Store sind offizielle PC-Wege. Controller-Mapping, Vibration und Remapping brauchen eine offizielle Angabe oder einen reproduzierbaren Test."],
      ["Konsole", "Xbox und PlayStation 5 werden als offizielle Plattformwege verfolgt. Die genaue Steuerung muss im Live-Client oder durch Plattformdokumentation bestaetigt werden."],
      ["Mobile und Steam Deck", "Touch-Steuerung, Bluetooth-Controller und Steam-Deck-Kompatibilitaet werden getrennt geprueft."],
    ],
    faq: [
      ["Hat Aniimo Controller Support?", "Aniimo.games trennt offizielle Plattformwege von Controller-Funktionen, die noch eine offizielle oder reproduzierbare Bestaetigung brauchen."],
      ["Kann ich Aniimo auf Steam Deck spielen?", "Steam-Deck-Kompatibilitaet, Textgroesse und Controller-Layout sollten separat getestet werden."],
    ],
  },
];

export const beginnerTopics = [
  {
    "slug": "how-to-catch-aniimo",
    "source": "https://www.xbox.com/games/store/aniimo/9pk8phlcqdf6",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "How to Catch Aniimo: Aniipods, Traps & Encounter Conditions",
    "description": "Find a target, check its form and encounter conditions, then use Aniipods, traps and timing. Separate confirmed catching basics from unknown catch rates.",
    "intro": "Aniimo are caught using Aniipods, traps and timed attempts, according to the official Xbox description. Start with the exact creature and form you want: environment, weather, phenomena and time of day can affect encounters. This guide explains the confirmed loop without inventing a universal catch-rate formula.",
    "points": [
      ["Sparkelf after Season 1: check the Formula first", "The wrap-up refreshed December 3 confirms that players who obtained Flame Cookie Formula can still buy Flame Cookies from the Event Vendor and turn them in while nurturing the ecosystem to obtain Sparkelf Basic after the collaboration ends. Prismana Sparkelf instead has a chance through RV dispatches. Check whether you own the Formula before planning the Basic route; the notice does not promise a new post-event way to obtain that prerequisite."],
      ["Irisalis: identify the step you have already reached", "Keep Irisalis Petals, a crafted Legendary Aniipod and an unlocked Rift separate. During Season 2 Vow of Reunion, Petals carry over, an uncrafted Legendary Aniipod: Irisalis remains craftable, unused named Irisalis / Departure with the Wind Aniipods remain usable, and an unlocked Rift with uncaught Irisalis remains catchable. Follow your actual state instead of restarting a completed step."],
      ["Season 2 target checklist", "Prismana Frostwingel uses Companion Handbook and Prismana Malevsera Season Achievement from December 10–January 20; Conchkid uses Starfrost Wishes from December 18–January 20. Those are preview acquisition channels, not verified wild spawn coordinates. Tempestra’s Legendary Journey starts December 18, later than the December 10 update."],

      [
        "Find the right target first",
        "Open the database and select the exact species and form. Habitat labels help narrow the search, but a region tag is not an exact spawn coordinate. A missing location on a detail page means this site has no verified route to offer yet."
      ],
      [
        "Read the encounter and item prompts",
        "Check the current Aniipod description and encounter prompts before spending an item. Official text confirms traps and timing as part of catching; it does not establish one trap, throw direction or weakened-health threshold that works for every target."
      ],
      [
        "If a catch does not work",
        "Separate an absent target from a failed capture. For an absent target, compare the named area and any verified conditions. For a visible target, inspect item eligibility and the encounter message. Keep a screenshot of that message rather than assuming a hidden percentage."
      ],
      [
        "Keep event catches separate",
        "An event reward, an egg hatch and an overworld capture can produce different acquisition routes. Check the current event deadline and exact item name before treating a reward announcement as a permanent wild encounter."
      ]
    ],
    "faq": [
      [
        "How do I catch Aniimo?",
        "Find the intended creature, inspect the encounter and Aniipod description, then use the catching tools and timing shown by the game. Official text confirms Aniipods and traps."
      ],
      [
        "Does this guide list exact catch rates?",
        "No. We have not verified a complete probability table, universal low-health rule or guaranteed throw recipe. Species pages identify what is known for that exact form."
      ]
    ],
    "links": [
      ["Season settlement · refreshed December 3", "https://www.aniimo.com/newslist/detail/100359"],
      ["Season 2 preview · December 3", "https://www.aniimo.com/newslist/detail/100372"],
      [
        "Official catching description",
        "https://www.xbox.com/games/store/aniimo/9pk8phlcqdf6"
      ],
      [
        "Browse creature forms",
        "/aniimo/"
      ],
      [
        "Choose a catching item",
        "/aniipod-guide/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "Cannot find the creature",
          "Check its exact form and habitat",
          "A region label is not a confirmed coordinate"
        ],
        [
          "Target is visible but attempt fails",
          "Read item eligibility and encounter feedback",
          "No universal success percentage is verified"
        ],
        [
          "Want an event creature",
          "Check the relevant event and deadline",
          "Reward availability is not a permanent spawn"
        ]
      ]
    }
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
    "source": "https://www.xbox.com/games/store/aniimo/9pk8phlcqdf6",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Aniipod Guide: Catching Items, Ultra Rewards & Item Checks",
    "description": "Understand Aniipods in Aniimo, check an item before a catch and distinguish historical Ultra rewards from current ways to obtain it.",
    "intro": "Aniipods are catching tools in Aniimo. Before using one, read the exact item name and description in your current client. An old announcement mentioning Aniipod Ultra establishes a historical reward, not an always-open claim route or a guaranteed catch.",
    "points": [
      ["Already crafted an Irisalis Aniipod? Keep the exact item", "The December 3 refreshed settlement notice preserves unused Legendary Aniipod: Irisalis and Legendary Aniipod: Departure with the Wind for Season 2. If you have not crafted the Irisalis item, Vow of Reunion retains that crafting option and your Irisalis Petals. This does not make either item a universal pod for Tempestra or every Season 2 species."],
      ["An unlocked Rift is a different state from an unused pod", "An unlocked Rift with an uncaught Irisalis remains catchable during Vow of Reunion. Check the Rift first if you already used the item to reach that stage; the carry-over notice does not direct you to craft and spend a second pod. It does not publish the full crafting cost, a catch probability or an expiry extension for unrelated items."],

      [
        "Before using an Aniipod",
        "Compare the selected item with the target and any restrictions shown in the encounter. Keep the full item name when asking for help: similarly named event and creature-specific items should not be treated as interchangeable."
      ],
      [
        "Where to get more",
        "Check the acquisition or source information displayed for that exact item in the game, then the current official event notice. This site has not verified a complete permanent shop, crafting and drop table for every Aniipod tier. Do not spend currency based only on an old launch reward list."
      ],
      [
        "Ultra rewards and old campaigns",
        "Historical milestone or launch reward mentions do not prove a claim is available today. Check the campaign period, eligibility and delivery instructions before looking for missing mail; redeem codes are a separate route."
      ],
      [
        "When an item seems unusable",
        "Capture the item description and encounter message, confirm the target form, then check current known issues. An unusable item alone does not prove an account problem or a universal game bug."
      ]
    ],
    "faq": [
      [
        "Is Aniipod Ultra a guaranteed catch?",
        "No verified universal guarantee is documented here. Use the current item description and any target-specific restrictions rather than interpreting the name as a probability."
      ],
      [
        "Can I still claim old Aniipod rewards?",
        "Only if the original campaign eligibility and current claim window allow it. A historical reward mention is not proof of an active claim."
      ]
    ],
    "links": [
      ["Season settlement · refreshed December 3", "https://www.aniimo.com/newslist/detail/100359"],
      ["Season 2 preview · December 3", "https://www.aniimo.com/newslist/detail/100372"],
      [
        "Official catching description",
        "https://www.xbox.com/games/store/aniimo/9pk8phlcqdf6"
      ],
      [
        "Catching steps",
        "/how-to-catch-aniimo/"
      ],
      [
        "Current events",
        "/events/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "Choosing an item",
          "Read its exact description",
          "Do not infer probabilities from the tier name"
        ],
        [
          "Looking for Ultra rewards",
          "Check campaign eligibility and claim window",
          "Old launch announcements may have expired"
        ],
        [
          "Item rejected by encounter",
          "Save the message and target form",
          "Different acquisition routes have different restrictions"
        ]
      ]
    },
    "image": "/images/mechanics/mechanic-aniipod.webp"
  },
  {
    "slug": "aniimo-beginner-tips",
    "source": "https://aniimo.com/newslist/detail/100089",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Aniimo Beginner Tips: Account Setup, First Catch & Twine",
    "description": "Start Aniimo with the right account and server, learn catching and Twine, and avoid confusing expired rewards with active codes.",
    "intro": "Start Aniimo by confirming your account and server before creating a character, then learn catching and Twine through the opening game prompts. Official account guidance says progress is shared across platforms within the same server; different servers keep independent progress.",
    "points": [
      [
        "Set up the account before switching platforms",
        "Use the intended Aniimo Pass and follow the official platform-linking instructions. The launch FAQ describes a one-time console first-login link to an existing account, so read that prompt before skipping it. A missing character after switching platforms should trigger an account and server check."
      ],
      [
        "Build a small working collection",
        "Use the catching guide to find a target and inspect Aniipod eligibility. Try collected Aniimo through Twine for exploration, puzzles and combat. Compare the form and role you actually own instead of chasing an unsupported universal best starter list."
      ],
      [
        "Use focused help when you get stuck",
        "For a route problem, open the matching region or creature page. For a battle problem, compare elements and roles. For login, loading or crashes, check dated notices and the known-issues guide before changing your whole setup."
      ],
      [
        "Check the December season transition",
        "Season 1 closes December 9 UTC / December 10 UTC+8, with Egg Heist closing earlier. Returning and new players should use the season guide for claim deadlines; an old pre-registration reward list is not a current redeem-code list."
      ]
    ],
    "faq": [
      [
        "What should I do first in Aniimo?",
        "Confirm the intended account and server, follow the opening prompts, then practice catching and Twine. Use a targeted guide when you encounter a specific obstacle."
      ],
      [
        "Can I move progress by selecting another server?",
        "No. Official guidance says progress on different servers is independent. Recheck the original server before assuming progress was lost."
      ]
    ],
    "links": [
      [
        "Official account and launch FAQ",
        "https://aniimo.com/newslist/detail/100089"
      ],
      [
        "First-hour checklist",
        "/aniimo-first-hour-guide/"
      ],
      [
        "Season 2 settlement",
        "/guides/aniimo-season-2/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "First login",
          "Check account linking and server",
          "Console first-login choices can matter"
        ],
        [
          "First exploration obstacle",
          "Try the collected Aniimo through Twine",
          "Exact abilities depend on the form"
        ],
        [
          "Returning after a break",
          "Read current season deadlines",
          "Old reward windows may be closed"
        ]
      ]
    }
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
    "slug": "aniimo-reroll-guide",
    "title": "Aniimo Reroll Guide: Restarting, Accounts & Server Rules",
    "description": "Thinking of restarting Aniimo? Check console first-login linking, separate server progress and reward ownership before creating a new character.",
    "intro": "There is no verified fast reroll route or guaranteed starting reward on this site. Before restarting Aniimo, check whether you want a fresh playthrough, a different server or access to an existing character: these are different problems, and creating another account will not merge your progress.",
    "playerWorkflow": true,
    "checked": "2026-12-01",
    "updated": "2026-12-01",
    "source": "https://aniimo.com/newslist/detail/100089",
    "sourceType": "Official September 14 PC/console FAQ, reread December 1; restart advice is editorial interpretation",
    "points": [
      [
        "Should you restart or keep your character?",
        "If your goal is a different team, compare the forms and roles you already own before abandoning progress. This guide has not measured the time or reward value of starting over, and does not identify a best reroll target. If an existing character is missing, check the account and server first instead of treating it as a fresh start."
      ],
      [
        "Changing servers does not transfer a save",
        "The official FAQ says data on different servers is independent. Cross-platform progress sharing requires the same server and linked account. A fresh character on another server does not move your current inventory or progression there. On PS5, the FAQ says server assignment follows the registered PSN region."
      ],
      [
        "Read the console first-login prompt",
        "For a PSN or Microsoft account that has never logged into Aniimo, the documented popup is the only chance to link an existing Aniimo Pass. Skipping creates a new Pass that cannot then be linked to an existing Pass. Do not skip this prompt to experiment with a restart if you intend to keep an existing character."
      ],
      [
        "Steam beta linking is a separate case",
        "The same FAQ allows a previous Steam beta account to link an Aniimo Pass email at login or later through Email Link. This documented exception is not evidence that console accounts can be unlinked or reset the same way."
      ],
      [
        "Check rewards before leaving the old character",
        "The dated console FAQ assigns purchased pre-order pack mail to the first character created on the purchasing console account. This is a historical pack rule, not a current reward offer. Do not assume paid items, old campaign rewards or one-time mail will be issued again on a new account."
      ],
      [
        "If you need a reset or unlink",
        "Deletion cooldowns, guest-account resets and current unlink procedures have not been verified here. Ask official support about your specific platform and server before deleting a character. Keep your current login usable while you confirm what the requested change would do."
      ]
    ],
    "faq": [
      [
        "Can I reroll in Aniimo for a guaranteed starter?",
        "No tested fast reroll procedure or guaranteed starter reward is established here. Confirm current account, character and reward rules before resetting."
      ],
      [
        "Does switching servers keep my Aniimo progress?",
        "No. The official FAQ describes independent data on different servers. Cross-platform sharing works within the same server and linked account."
      ],
      [
        "Can I link my existing account after skipping console setup?",
        "The September 14 FAQ says the console first-login popup is the only chance to link an existing Aniimo Pass. Its later Email Link rule for Steam beta accounts is a separate case."
      ]
    ],
    "links": [
      [
        "Official account and server FAQ",
        "https://aniimo.com/newslist/detail/100089",
        "Published September 14, 2026; reread December 1."
      ],
      [
        "Compare your current Aniimo",
        "/compare/aniimo/",
        "Compare exact forms and published skills before rebuilding."
      ],
      [
        "Account and cross-platform help",
        "/compare/aniimo-crossplay/",
        "Check the account/server containing your existing character."
      ],
      [
        "Official support",
        "mailto:support_en@aniimo.com",
        "Ask about platform-specific reset or linking rules."
      ]
    ]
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


const mobileDownloadReviews = {
 mobile: {
  title: 'Aniimo Mobile: Install, Update and Keep Your Existing Character',
  description: 'Install Aniimo through App Store or Google Play, check device messages and retain the same account and server when changing platforms.',
  intro: 'Aniimo mobile launched September 23, 2026. Start with the official App Store or Google Play destination for your actual device and account country. A season preview is not a second mobile launch, and a missing store listing is different from an installed game failing to connect.',
  points: [
   ['Choose the official route for the device', 'Open the game website and follow its App Store or Google Play link. Read the listing’s device and system requirements, then the current install or update prompt. A listing visible on another phone or in another country does not prove local compatibility. Record an exact restriction rather than assuming more storage fixes an unsupported device.'],
   ['Preserve the existing account and server', 'Before changing phones or moving from PC, note the Aniimo Pass and server of your character. The official September 14 FAQ says progress is shared across platforms within the same server; different servers are independent. A new-character screen warrants checking both identifiers before concluding that progress was deleted. Console first-login linking has its own one-time restriction.'],
   ['Separate local installation from server access', 'For a failed install or update, inspect the store message and free space. For a game that opens but cannot log in, record the client version, server, time and exact error, then check the current official notice. Do not apply Windows launcher Quick Repair to an iPhone or Android app: that FAQ procedure belongs to the PC launcher.'],
   ['Prepare for the December 10 update', 'Season 2 opens after December 10 maintenance; the notice does not establish an exact completion hour or a mobile update size. Check the current store build after maintenance rather than reusing an old beta installer. Keep your account/server note before any reinstall and confirm that the intended sign-in method is available.'],
   ['If local installation is unavailable', 'The official PC/console FAQ also describes Xbox Cloud Gaming on mobile browsers, with account-dependent playtime and a stable connection required. It is streaming, not an APK or evidence that the native app supports your phone. Check the current Xbox eligibility and region before choosing that separate route.']
  ]
 },
 ios: {
  title: 'Aniimo on iPhone: App Store, Updates and Account Checks',
  description: 'Diagnose Aniimo iPhone App Store visibility, installation and login separately, while keeping your existing account and server.',
  intro: 'Use the official App Store destination on the iPhone or iPad you intend to play on. Read its compatibility message for that device and store account. The historical September 23 mobile launch does not guarantee every model or country is supported.',
  points: [
   ['No listing versus an incompatible device', 'Follow the App Store link from the official Aniimo website. If the browser listing opens but the store app cannot install, compare the displayed account region, supported devices and system requirement. Save the exact message. Do not change the store country simply because an example from another region shows an install button.'],
   ['Download or update will not finish', 'Check the App Store error, available storage and the current system version before repeating the download. Read the size shown for the current build; the Windows 40 GB recommendation is not an iPhone requirement. This guide has not verified one permanent installation footprint or a universal cache-clearing procedure for all iOS versions.'],
   ['Game opens but your character is missing', 'Check Aniimo Pass and server against the device where your character is visible. The official FAQ makes the same-server requirement explicit. A working Apple store account alone does not establish that the game is using the same Aniimo account or server; keep these account types separate when describing the problem to support.'],
   ['After the Season 2 maintenance', 'The December 3 settlement notice says Season 2 begins December 10 after maintenance. Check the App Store for the current official build and the live server notice; no exact maintenance finish hour or iOS update size is established here. A future content trailer does not demonstrate that a server is already open.'],
   ['Use a platform-specific support report', 'Record iPhone/iPad model, iOS/iPadOS version, store country, game build, server, timestamp and exact failed step. Distinguish install failure from a login error and from a controller problem. Do not send a password or recovery code. PC launcher Quick Repair and Windows DirectX instructions are not iOS repair steps.']
  ]
 },
 android: {
  title: 'Aniimo Android: Google Play, Update Errors and Existing Saves',
  description: 'Use official Google Play, diagnose Android compatibility and update failures, and check the same Aniimo account and server before reinstalling.',
  intro: 'Open Aniimo’s official Google Play destination on your intended Android device. A missing listing, an incompatible-device message, a stalled download and a login failure are separate cases. Mobile launched September 23, 2026; use the current listing to determine access today.',
  points: [
   ['Read the Google Play reason first', 'Start from the official game website rather than a reposted APK button. Check the country of the store account, the device model and the Android requirement shown by Google Play. Visibility on another device is not proof that yours qualifies. Keep the exact unsupported-device or account message instead of assuming that the game has not launched.'],
   ['For a stalled install or update', 'Check available storage and the exact Play Store error. Compare with the current download prompt; this guide does not establish one fixed Android footprint for every build. A desktop file-verification procedure is not a phone repair instruction. If the store downloads successfully but the game cannot authenticate, move to the account/server branch rather than repeatedly downloading the same file.'],
   ['Protect the character before reinstalling', 'Note the Aniimo Pass, sign-in method and server where your existing character appears. The official FAQ says same-account progress is shared within the same server and different servers are independent. Confirm that you can use the intended sign-in method before removing a working client. Do not interpret a character on a different server as proof of data loss.'],
   ['Use the current client around Season 2', 'Season 2 is scheduled after December 10 maintenance. The official notice does not establish an exact reopening hour or Android patch size. Check the official store update and server notice after maintenance. An old beta APK is not a supported replacement for the current client, and a modified APK does not resolve store eligibility.'],
   ['Escalate a repeatable symptom', 'Send official support your model, Android version, Google Play country, game build, server, timestamp and exact error. State whether the failure happens before installation, at opening, at login or after a particular action. Keep passwords and recovery codes out of the report. Windows launcher Quick Repair and Windows driver instructions do not apply to the Android app.']
  ]
 }
};
for (const topic of downloadTopics) {
 const review = mobileDownloadReviews[topic.slug];
 if (!review) continue;
 Object.assign(topic, review, {
  checked: '2026-12-03', updated: '2026-12-03', playerWorkflow: true,
  source: 'https://www.aniimo.com/newslist/detail/100089', sourceType: 'September 14 platform FAQ re-read December 3; current store/device eligibility must be checked separately',
  faq: [['Does the September launch date guarantee my device is supported?', 'No. Check the current official store listing for your actual device and account country.'], ['Does PC Quick Repair fix the mobile app?', 'No. The official Settings → Quick Repair procedure belongs to the Windows launcher. Use the mobile store message and device-specific support instead.']],
  decision: {title: 'Identify the failed stage', headers: ['Symptom','First check','Next step'], rows: [['No store listing','Official URL, account country, device compatibility','Store-visibility guide'],['Install or update error','Exact store message and free space','Record device and current build'],['Game opens, login fails','Aniimo Pass, server, current notice','Account/server diagnosis']]},
  links: [['Official download destinations','https://www.aniimo.com/'],['Platform FAQ · September 14','https://www.aniimo.com/newslist/detail/100089'],['Season settlement refreshed December 3','https://www.aniimo.com/newslist/detail/100359'],['Missing store page','/troubleshooting/aniimo-store-page-not-visible/'],['Account and cross-save','/topics/aniimo-cross-save/'],['Current issue reports','/troubleshooting/aniimo-known-issues/']]
 });
}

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
].map(([slug, title, summary, source]) => ({ slug, title, summary, source, date: "2026-08-28" })).concat([
  { slug: "november-26-update", title: "Aniimo November 26 Update: Entry Requirements and Events", date: "2026-11-23", checked: "2026-11-27", source: officialLinks.novemberTwentySixUpdate,
    summary: "The notice published November 23 schedules the November 26 update, lowers Whisperwake Isles entry requirements and adds Fantasy Resonance, Annual Carnival, Return to Idyll and Homeland improvements.",
    points: [
      ["Whisperwake Isles entry", "Reach Level 50 and Wayfarer III, and complete Breezy Plains: A New Journey. Rainbow of the Ground now requires Level 45 and Wayfarer II."],
      ["Annual Carnival", "November 27 14:00 to December 1 12:00 on each server's published time zone: Europe UTC+0, Americas UTC−4, APAC UTC+8. Student I players can claim a free gift at Shop > Pack. Starlight Echoes rewards spending; it is not a free code."],
      ["Fantasy Resonance", "Student I; from the update until December 17 03:59 on the server schedule. Jaguaraun appears daily at 04:00; complete tasks for tokens and Offering Recipes."],
      ["Return to Idyll", "Requires Student I, at least 14 consecutive days offline and at least 42 days since the last activation. It ends at 04:00 on the fifteenth day after activation."],
      ["Homeland changes", "The largest RV model and RV skin changes unlock at Level 16. Rain automatically waters crops."],
      ["Availability", "These details come from the official notice, checked November 27. Maintenance completion and actual client availability have not been tested."],
    ] },
  { slug: "season-2-announcement", title: "Aniimo Season 2: Echoes of the Singing Sea Announced", date: "2026-11-27", checked: "2026-11-27", source: officialLinks.seasonTwoAnnouncement,
    summary: "The official November 27 announcement schedules Season 2: Echoes of the Singing Sea for December 10, with a separate new-version pre-registration campaign and mailbox rewards at version launch.",
    points: [
      ["Season date", "The official announcement schedules Season 2 for December 10. This is an announced future release, not current live availability."],
      ["New-version pre-registration", "November 27 to December 10 at 14:00 UTC+8. Sign in on the official event page; rewards arrive through the mailbox when the new version launches."],
      ["Campaign distinction", "This campaign is separate from global-launch pre-registration and redeem codes. Use the linked official announcement for eligibility and reward terms."],
    ] },
]);

export const choiceTopics = reviewedChoiceTopics;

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
    slug: "aniimo-twine-guide",
    title: "Aniimo Twine Guide",
    description: "Learn how Aniimo Twine is officially described and what combat, traversal and puzzle details still need launch verification.",
    image: "/images/mechanics/mechanic-twine.webp",
    intro: "Twine is one of Aniimo's distinctive mechanics. Players want to know what it means, how it works and whether it changes exploration or combat.",
    points: [
      ["What Twine means", "Twine is the system that lets a player become a collected Aniimo and use that Aniimo's abilities."],
      ["Why it matters", "Twine can connect creature collection to puzzle routes, traversal locks, combat roles and team planning."],
      ["What to verify later", "After launch, each Aniimo detail page should list tested Twine use cases, route requirements, cooldowns and combat utility."],
    ],
    faq: [
      ["Is Twine like a transformation system?", "Yes, it is safest to describe Twine as a transformation-style system because official text says players become collected Aniimo."],
      ["Do all Aniimo have Twine abilities?", "That should be verified after launch. Current pages should avoid exact skill claims unless official details exist."],
    ],
  },
  {
    slug: "aniimo-egg-heist-guide",
    title: "Aniimo Egg Heist Guide: Team Mode, Requirements & Status",
    description: "Check Aniimo Egg Heist team mode and the Season 1 Part 2 fair PvP test, including entry requirements, rewards and rules still awaiting verification.",
    image: "/images/mechanics/mechanic-egg-heist.webp",
    intro: "Egg Heist now has both its established team mode and a Season 1 Part 2 fair PvP test. This guide separates the two so players can check entry rules, objectives and current-client details without mixing their rewards or strategies.",
    points: [
      ["Mode identity", "Egg Heist is described as a PVEVP mode, so pages should explain that it combines exploration, enemy pressure and player-versus-player risk."],
      ["Chaos Mode entry", "The September update lists Chaos Mode with a Tier IV Elite Egg Seeker requirement and a Chaos Ticket. It recommends team play and says strict escape conditions apply."],
      ["Published reward wording", "Chaos Mode lists higher Prismana Aniimo Egg and Prismatic Collectible drop rates. Exact percentages, full tables and drop guarantees are not published here."],
      ["Season 1 Part 2 PvP test", "Three teams compete for one Legendary Giga-Egg in a fair mode with adjusted Aniimo stats and no carried equipment or items. The official notice describes this as a test; verify the daily opening window and eligibility in the current client."],
      ["Lost Isles watchlist", "The Lost Isles setting should be tracked separately from the six public region pages until route details are confirmed."],
    ],
    faq: [
      ["Is Egg Heist confirmed?", "Yes. Egg Heist is an official gameplay mode mentioned in public Aniimo material."],
      ["Are Egg Heist rewards known?", "The current official wording lists higher Prismana Aniimo Egg and Prismatic Collectible drop rates in Chaos Mode. Exact values and reward tables still need official or in-game verification."],
    ],
  },
  {
    slug: "aniimo-homeland-guide",
    title: "Aniimo Homeland Layout Guide: RV, Production & Home Coins",
    description: "Plan an Aniimo Homeland layout by RV level, production goal, Home Coins, crops, facilities and worker coverage without claiming one universal best build.",
    image: "/images/mechanics/mechanic-homeland.webp",
    intro: "Looking for an Aniimo Homeland layout? Start with one goal—RV progression, production or Home Coins—then place the facilities and plots you can actually use in a short daily route. This guide gives a practical setup checklist while keeping Park Buff recipes, exact production values and stacking rules in the client-verification queue.",
    points: [
      ["Personal RV", "Official text presents the RV as part of the player's personal home base."],
      ["Optimize in the right order", "Set a goal first: reach the next RV level, produce a needed material, or improve daily Home Coins. Then check unlocked plots, facilities, recipes, storage and worker coverage before rearranging decoration."],
      ["Build a functional layout", "Keep crops, processing buildings, storage and frequently used interactions close enough for a repeatable daily route. A layout that looks efficient is not automatically the best layout for every RV level or account."],
      ["Choose Aniimo for the task", "Assign companions by the active Homeland job and displayed efficiency, then compare the home gain with the value of keeping that Aniimo available for combat or exploration."],
      ["Keep a verification boundary", "Record the RV level, facility level, recipe, worker, platform, client version and before/after result when testing a setup. Do not turn one account's Home Coin result into a universal benchmark."],
    ],
    faq: [
      ["Does Aniimo have housing?", "Aniimo has a Homeland/RV system in official public material."],
      ["How do I optimize my Aniimo Homeland?", "Choose one goal, inventory your unlocked plots and facilities, staff the active jobs, then compare the expected production or Home Coin result with storage, travel time and the Aniimo you remove from your field team."],
      ["What is the best Homeland layout?", "There is no universal best layout without the same RV level, facilities, recipes, workers and goal. Use a compact functional loop first, then test changes one at a time."],
      ["How do I earn more Home Coins?", "Prioritize a production chain you can actually staff and supply, keep storage from blocking output, and compare the result against the cost and time needed for your next RV objective. Exact rates need current-client testing."],
      ["How do I activate Park Buffs?", "Check the buff panel in your current client for unlock conditions, ingredients and active-effect indicators. Exact recipes and stacking rules are not verified here; crafting alone should not be assumed to activate an effect."],
    ],
  },
].concat(novemberGuideTopics, explorationGuideTopics, decisionGuideTopics);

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
    "title": "Is Aniimo on Switch or Switch 2? Current Platform Status",
    "description": "Check Aniimo Switch and Switch 2 status: no release is confirmed in the reviewed official sources. Learn why PC controller support does not confirm a console port.",
    "intro": "No Nintendo Switch or Switch 2 release is confirmed in the official sources reviewed here. The official website links PC, PS5, Xbox and mobile destinations. A Nintendo controller appearing in the PC compatibility list does not mean Aniimo runs on a Nintendo console.",
    "points": [
      [
        "What you can play on",
        "Start with the official website’s platform links for PC, PS5, Xbox, iOS or Android. Check the live store on your device and in your region before downloading. The website destinations were observed December 1; account-region availability can differ."
      ],
      [
        "Release date and port rumors",
        "No Nintendo Switch or Switch 2 release date is verified in this source set. A community request, trailer comment or third-party download page is not a platform announcement. Watch official news for a named platform and its official store destination."
      ],
      [
        "Controller names are not console versions",
        "The official configuration chart lists Nintendo Switch Pro and Switch 2 Pro controllers for PC, alongside PS4 controllers. Those entries concern input devices connected to PC. They do not confirm a Nintendo or PS4 build."
      ],
      [
        "Before switching to another platform",
        "The official support FAQ says different servers have independent progress. Console linking to an existing Aniimo Pass is offered at first login; skipping it creates a new Pass and prevents later linking to the existing one under that FAQ. Read the account guide before starting on another device."
      ]
    ],
    "faq": [
      [
        "Is Aniimo on Nintendo Switch or Switch 2?",
        "No Nintendo Switch or Switch 2 version is confirmed in the official sources reviewed. Use the official website’s platform destinations rather than third-party port claims."
      ],
      [
        "Is there a Nintendo Switch or Switch 2 release date?",
        "No verified Nintendo Switch or Switch 2 release date is available in the sources reviewed for this guide."
      ],
      [
        "Does controller support confirm a console release?",
        "No. The official PC list includes PS4 and Nintendo controllers, but that describes PC input compatibility rather than those consoles running the game."
      ]
    ],
    "source": "https://www.aniimo.com/main",
    "checked": "2026-12-01",
    "sourceType": "Official website platform destinations and September 14 console/account FAQ",
    "links": [
      [
        "Official platform destinations",
        "https://www.aniimo.com/main",
        "Check the current platform buttons and news."
      ],
      [
        "Official console FAQ",
        "https://aniimo.com/newslist/detail/100089",
        "PS5/PS5 Pro support and first-login linking rules."
      ],
      [
        "Platform hub",
        "/download/",
        "Choose a supported device."
      ],
      [
        "Account linking guide",
        "/aniimo-reroll-guide/",
        "Check the account and server before a fresh start."
      ],
      [
        "Controller compatibility",
        "/topics/aniimo-controller-support/",
        "Separate input-device support from console availability."
      ]
    ],
    "slug": "is-aniimo-on-switch",
    "updated": "2026-12-01",
    "playerWorkflow": true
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
    "slug": "aniimo-ai",
    "title": "Does Aniimo Use AI? Gameplay AI and Generative AI Explained",
    "description": "What Aniimo’s developer letter and contest FAQ actually say about AI: gameplay behavior, AI teammates, original submissions and the limits of generative-AI evidence.",
    "intro": "The official developer letter mentions AI behaviors and AI teammates. Those are gameplay features, not a disclosure that artwork, voices or other assets were generated with AI. The sources reviewed here do not establish whether generative AI was used in production.",
    "checked": "2026-11-29",
    "updated": "2026-11-29",
    "playerWorkflow": true,
    "sourceType": "Official developer letter and contest FAQ; limited production-disclosure evidence",
    "source": "https://aniimo.com/newslist/detail/100064",
    "points": [
      [
        "What the developer actually says",
        "The September 3 developer letter describes new idle AI behaviors and improved work logic for Home Aniimo, plus AI teammate support for Holo-Battle Interlink. These statements concern how game characters behave or assist the player; they do not describe an asset-generation pipeline."
      ],
      [
        "What the contest rule covers",
        "The November 26 Co-Dev Contest FAQ says submissions must be original and created entirely by the entrant, and that AI-generated content will not be accepted. This is a rule for contest submissions. It is not a statement about how the studio produced the released game."
      ],
      [
        "What remains unanswered",
        "We have not verified a direct production disclosure establishing the use or absence of generative AI in the game’s art, voices, text or code. The developer letter and contest FAQ do not settle that question. An absent disclosure in this limited source set is not proof that generative AI was never used."
      ],
      [
        "Storefront check limitation",
        "The Steam listing could not be read during this November 29 review because access timed out. This page therefore makes no claim about the current presence, absence or wording of a Steam AI Content Disclosure. Check the live listing if that disclosure affects your decision."
      ],
      [
        "How to assess a claim",
        "Look for a dated developer statement or platform disclosure that names the asset or workflow and its scope. Trailer appearance, a translated sentence, a social post or the word AI by itself does not establish generative-AI use."
      ]
    ],
    "faq": [
      [
        "Does Aniimo use AI?",
        "Its developer letter explicitly describes gameplay AI behaviors and AI teammate support. That does not answer whether generative AI was used to produce assets."
      ],
      [
        "Is Aniimo made with generative AI?",
        "This review has not verified a direct production disclosure establishing either use or non-use. The reviewed developer letter and contest FAQ are insufficient for that verdict."
      ],
      [
        "Does the no-AI contest rule prove the game is AI-free?",
        "No. The rule applies to player submissions for the Co-Dev Contest, not the studio’s production workflow."
      ],
      [
        "Was the Steam AI disclosure checked?",
        "The listing timed out during the November 29 review, so its current disclosure wording was not verified. Open the live Steam listing for a current check."
      ]
    ],
    "links": [
      [
        "Developer letter — September 3",
        "https://aniimo.com/newslist/detail/100064",
        "Read the Home behavior and Interlink teammate passages."
      ],
      [
        "Co-Dev Contest FAQ — November 26",
        "https://www.aniimo.com/newslist/detail/100322",
        "Read the original-submission and no-AI requirement."
      ],
      [
        "Steam listing — current disclosure not verified",
        "https://store.steampowered.com/app/4126040/Aniimo/",
        "Open the live platform listing."
      ],
      [
        "Co-Dev Contest guide",
        "/guides/aniimo-codev-contest/",
        "Check the campaign’s entry requirements."
      ]
    ]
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
      ["How many Aniimo characters are listed?", "Aniimo.games retains 125 site entries: 120 matched official Wiki records and five unresolved legacy names, reviewed November 30, 2026. The matched names cover the 120 unique English names observed in the official index on November 30, 2026; individual variants are not fully audited."],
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
    "slug": "aniimo-beta",
    "source": "https://aniimo.com/newslist/detail/100089",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Aniimo Beta Status: Live Access & Old Test Clients",
    "description": "Aniimo is live: use the current official client. Check what the old closed beta means for access, launcher updates and account linking.",
    "intro": "Aniimo is already live. You do not need a historical closed-beta key to enter the public free-to-play release through a supported official storefront. The September 14 launch FAQ explicitly says previous test clients cannot be reused and players need the latest launcher.",
    "points": [
      [
        "Replace an old test installation",
        "Start from the official website or store listing and install the current release. If a shortcut opens an old beta launcher or asks for obsolete access, check which installation you launched before looking for another key."
      ],
      [
        "Keep test history separate from live access",
        "Earlier sign-up deadlines describe a past closed test. They are not deadlines for the current public release, and a repost of a beta announcement does not establish a new test. Use a dated official announcement for any future playtest."
      ],
      [
        "Continue with the intended account",
        "Read the official account-linking FAQ when moving from a test account to a store account. Follow the existing Aniimo Pass path where applicable, then confirm the same server. Account linking and server selection are separate checks."
      ],
      [
        "If the current client will not open",
        "Match the exact error to system requirements and known issues. The official PC launcher provides Quick Repair in Settings for applicable resource and loading problems; it does not repair a wrong server or grant test access."
      ]
    ],
    "faq": [
      [
        "Do I need an Aniimo beta key now?",
        "The public live release is free to play through official storefronts and does not require an old closed-beta key. A future separate test would need its own official access rules."
      ],
      [
        "Can I use my old beta client?",
        "The official September 14 launch FAQ says previous beta clients cannot be used and the latest launcher is required."
      ]
    ],
    "links": [
      [
        "Official launch and old-client FAQ",
        "https://aniimo.com/newslist/detail/100089"
      ],
      [
        "Official Steam release",
        "https://store.steampowered.com/app/4126040/Aniimo/"
      ],
      [
        "Download options",
        "/download/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "Old test launcher asks for access",
          "Install the current official release",
          "Do not buy a historical key"
        ],
        [
          "Want to keep your account",
          "Follow official account-linking instructions",
          "Different servers keep independent progress"
        ],
        [
          "Saw a new test claim",
          "Check its dated official announcement",
          "An old beta repost is not a new invitation"
        ]
      ]
    }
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
    "slug": "aniimo-wiki-dex",
    "source": "https://wiki.aniimo.com/",
    "sourceType": "Official Wiki roster review November 30; navigation and guidance reviewed December 3",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Aniimo Wiki & Dex: Forms, Habitats, Skills & Comparisons",
    "description": "Browse Aniimo by name, form, element and role. Find exact detail pages, distinguish habitat labels from spawn routes and compare collected forms.",
    "intro": "Use the Aniimo database to find a creature by name, then open its exact form before planning a catch or team slot. The November 30 roster review matched 120 entries to official Wiki records; five tracked legacy names remain unresolved. These figures describe this site’s review, not a permanent total for the game.",
    "points": [
      [
        "Search before comparing",
        "Open the database, search the displayed name and narrow by element, region, role or stage. Exact detail pages collect the known form, habitat and skill information; unresolved names are kept separate from verified official matches."
      ],
      [
        "Read habitats as a starting point",
        "A habitat label narrows your search area. It is not a tested coordinate, spawn timer, weather requirement or catch probability. Use the relevant region guide for route context and keep unverified acquisition details out of your shopping or farming plan."
      ],
      [
        "Keep variants separate",
        "Do not transfer every stat, ability or encounter condition from one form to another. Match the displayed form and source status before comparing roles. An unavailable portrait is represented with a named fallback rather than a guessed creature image."
      ],
      [
        "Move from a detail page to a decision",
        "Use the comparator to inspect candidates and the team builder to organize a collection. Element and role labels help shortlist options, but they do not establish a measured damage ranking or guarantee an ideal team for every activity."
      ]
    ],
    "faq": [
      [
        "How many Aniimo are in this site’s verified dex?",
        "The November 30 review matched 120 records to official Wiki entries, with five tracked legacy names unresolved. This is a dated site inventory, not a claim about every future game addition."
      ],
      [
        "Does the dex include exact spawn coordinates?",
        "Only use a precise route when the individual page documents it. A habitat label alone does not supply a verified coordinate or spawn condition."
      ]
    ],
    "links": [
      [
        "Search and filter the dex",
        "/aniimo/"
      ],
      [
        "Compare selected forms",
        "/compare/"
      ],
      [
        "Build a team",
        "/team-builder/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "Know a name",
          "Search the database",
          "Select the exact form"
        ],
        [
          "Looking for a catch location",
          "Read habitat and region evidence",
          "A habitat tag is not a tested spawn point"
        ],
        [
          "Choosing a team slot",
          "Compare role, element and form",
          "No universal damage ranking is implied"
        ]
      ]
    }
  },
  {
    "slug": "aniimo-beta-key",
    "source": "https://aniimo.com/newslist/detail/100089",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Do You Need an Aniimo Beta Key? Live Access Explained",
    "description": "No old beta key is needed for Aniimo’s public release. Find the official client and distinguish access errors from account and server problems.",
    "intro": "You do not need to buy an Aniimo beta key for the current public free-to-play release. Open the official store listing or current launcher instead. Historical test keys, access-code lists and accounts for sale are not the normal path into the live game.",
    "points": [
      [
        "Check what is asking for a key",
        "A third-party download page, old test launcher and live store account are different access paths. If the prompt comes from an old client, the official launch FAQ says to replace it with the latest launcher."
      ],
      [
        "Use the platform account you intend to keep",
        "Enter through the official store or website and read account-link prompts carefully. The launch FAQ explains linking an existing Aniimo Pass on Steam and one-time console first-login choices. Do not create extra accounts just to test a purchased key."
      ],
      [
        "Diagnose the actual error",
        "A missing store listing may involve account region or device eligibility; a missing character may involve the selected server. Neither problem is resolved by an old beta code. Use the matching troubleshooting page and keep the exact error message."
      ],
      [
        "Keep rewards separate",
        "A redeem code grants its stated reward when valid; it is not automatically a beta invitation. Pre-registration rewards and historical test access also have their own eligibility and dates."
      ]
    ],
    "faq": [
      [
        "Where can I get an Aniimo beta key?",
        "For the current public release, use official storefront access rather than seeking a historical beta key. Any separately announced future test would have its own official process."
      ],
      [
        "Is a redeem code required to play?",
        "An old beta key or a reward code is not required for the public free-to-play release. Platform account and storefront eligibility still apply."
      ]
    ],
    "links": [
      [
        "Official old-client and account FAQ",
        "https://aniimo.com/newslist/detail/100089"
      ],
      [
        "Open the official Steam listing",
        "https://store.steampowered.com/app/4126040/Aniimo/"
      ],
      [
        "Missing store listing help",
        "/troubleshooting/aniimo-store-page-not-visible/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "Asked to pay for a beta key",
          "Use the official live store listing",
          "The public release is free to play"
        ],
        [
          "Old launcher rejects access",
          "Install the latest official client",
          "Historical test clients cannot be reused"
        ],
        [
          "Character is missing",
          "Check account linking and server",
          "A key does not transfer server progress"
        ]
      ]
    }
  },
  {
    "slug": "aniimo-steam-deck",
    "source": "https://store.steampowered.com/app/4126040/Aniimo/",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Aniimo on Steam Deck: SteamOS, Controllers & Cloud Options",
    "description": "Check Aniimo Steam Deck status: Windows requirements and partial controller support do not establish SteamOS compatibility; Deck performance remains unverified.",
    "intro": "Aniimo has a live Steam release, but the official listing’s Windows requirements and partial controller support do not establish Steam Deck compatibility under SteamOS. We have not verified a current Deck rating, reproducible Proton setup or measured frame-rate result.",
    "points": [
      [
        "Check the operating system first",
        "The Steam listing specifies 64-bit Windows 10 as the minimum OS, 8 GB RAM, DirectX 11 and 40 GB storage; its recommended configuration lists Windows 11 and 16 GB RAM. Meeting a memory or storage figure alone does not establish Linux or SteamOS support."
      ],
      [
        "Controller support answers a different question",
        "Steam lists partial controller support, including Xbox and DualSense input. This describes input support, not anti-cheat compatibility, launcher behavior, readable UI or stable performance on Steam Deck."
      ],
      [
        "Treat performance presets as unverified here",
        "No tested FPS, battery-life estimate, graphics preset or Proton version is offered by this guide. If comparing a community report, check its date, client build, operating system and whether it actually reaches live gameplay."
      ],
      [
        "Consider the official cloud path separately",
        "The official FAQ links Xbox Cloud Gaming with Microsoft-account access, and the Xbox listing now describes cloud availability with plan and regional conditions. Streaming is a different route from running the Steam client locally; Deck browser/controller behavior was not tested in this review."
      ],
      ["Preserve your existing character", "Before starting on another device, confirm the intended Aniimo Pass and original server. The official FAQ says different servers keep independent progress. Read Steam account-linking instructions before creating a replacement character."]
    ],
    "faq": [
      [
        "Is Aniimo Steam Deck Verified?",
        "This review has not confirmed a current Steam Deck rating. Read the current Steam compatibility panel; Windows requirements and partial controller support alone are insufficient."
      ],
      [
        "Can I play through cloud streaming instead?",
        "Official Xbox cloud access exists subject to account, region, plan and service limits. We have not tested its browser, input or performance on Steam Deck."
      ]
    ],
    "links": [
      [
        "Steam requirements and controller labels",
        "https://store.steampowered.com/app/4126040/Aniimo/"
      ],
      [
        "Official cloud FAQ",
        "https://aniimo.com/newslist/detail/100089"
      ],
      [
        "Game Pass and cloud conditions",
        "/topics/aniimo-game-pass/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "Installing under SteamOS",
          "Check the current Steam compatibility panel",
          "Windows support does not establish SteamOS support"
        ],
        [
          "Choosing a controller",
          "Read the platform-specific support details",
          "Partial support is not a Deck performance result"
        ],
        [
          "Considering streaming",
          "Check Xbox cloud eligibility",
          "Cloud access does not verify native SteamOS play"
        ]
      ]
    }
  },
  {
    "slug": "aniimo-game-pass",
    "source": "https://www.xbox.com/games/store/aniimo/9pk8phlcqdf6",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Is Aniimo on Game Pass? Xbox Cloud & Free-to-Play Access",
    "description": "Xbox lists Aniimo with Game Pass and cloud access. Compare Essential, Premium and Ultimate cloud wording with the separate free-to-play download.",
    "intro": "Yes: the US Xbox listing displays a Game Pass badge and says Aniimo is cloud playable with Game Pass Essential, Premium and Ultimate, as observed December 3, 2026. The game is also described as free to play with in-app purchases. Installing the game and accessing a cloud-streaming service are separate choices.",
    "points": [
      [
        "If you want to install the game",
        "Use the official Xbox or PC storefront and check the supported device and local account eligibility. The free-to-play label is not a reason to buy a subscription solely to obtain a historical beta key or download link."
      ],
      [
        "If you want cloud play",
        "The observed listing explicitly names Essential, Premium and Ultimate in its cloud-inclusion text. It also lists a PC-only subscription option elsewhere; that separate option is not evidence that a PC-only plan includes cloud access. Check the current terms for your selected plan and country."
      ],
      [
        "Understand the service limits",
        "The page also advertises ad-supported streaming with Xbox-account, session and monthly conditions. Do not interpret this as unrestricted free streaming everywhere. Read the terms actually presented for your account before choosing a plan or starting a session."
      ],
      [
        "Keep cloud access and saved progress separate",
        "The official launch FAQ links xbox.com/play and says playtime depends on account status and a stable connection is needed. It separately states that progress is shared across platforms within the same server; a subscription does not merge progress from different servers."
      ]
    ],
    "faq": [
      [
        "Is Aniimo on Xbox Game Pass?",
        "The US Xbox store listing displayed Game Pass and cloud inclusion for Essential, Premium and Ultimate when checked December 3. Catalog, plan and regional terms can change."
      ],
      [
        "Do I need Game Pass to download Aniimo?",
        "Aniimo is described as free to play. A local installation and access to Xbox Cloud Gaming are separate; check the official store and the terms for your account."
      ],
      [
        "Does PC Game Pass alone prove cloud access?",
        "No. The observed cloud wording names Essential, Premium and Ultimate. A separate PC-only subscription listing does not establish cloud entitlement."
      ]
    ],
    "links": [
      [
        "Official US Xbox listing",
        "https://www.xbox.com/games/store/aniimo/9pk8phlcqdf6"
      ],
      [
        "Official cloud and account FAQ",
        "https://aniimo.com/newslist/detail/100089"
      ],
      [
        "Xbox Cloud Gaming",
        "https://xbox.com/play"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "Local Xbox or PC installation",
          "Open the official free-to-play listing",
          "Store and device eligibility still apply"
        ],
        [
          "Subscription cloud access",
          "Check Essential, Premium or Ultimate terms",
          "Observed US listing; local terms may differ"
        ],
        [
          "PC-only plan",
          "Check its exact entitlement",
          "Do not infer cloud access from the plan list"
        ],
        [
          "Ad-supported stream option",
          "Read the account’s session/monthly terms",
          "Not a promise of unlimited free streaming"
        ]
      ]
    }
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
    "title": "Aniimo Controller Support: PC & Mobile Compatibility",
    "description": "Check Aniimo controller compatibility status: official PC and mobile models, Bluetooth requirements, Joy-Con limits and Steam Input troubleshooting.",
    "intro": "Aniimo’s official configuration chart lists controller support for PC and mobile. Mobile support includes Bluetooth PS5 and Xbox controllers, with device-specific limits below. Nintendo Switch and Joy-Con controllers are explicitly unsupported on mobile; support for a controller on PC does not announce a Switch version.",
    "points": [
      [
        "PC controller list",
        "The official chart names PS4, PS5, DualSense Edge (PS5), Xbox, Xbox Elite, Xbox 360, Nintendo Switch Pro Controller, Nintendo Switch 2 Pro Controller, 8BitDo Pro 2, Betop Asura and Machenike G5 Pro. A listed family does not establish every wired/wireless adapter combination."
      ],
      [
        "Mobile controller list",
        "The chart lists PS5 controllers (Bluetooth), Xbox controllers (Bluetooth), EasySMX M20, GameSir G8+ Apple MFi-certified telescopic controller, and GameSir X4 Aileron (Android only). Match the exact model and phone operating system before buying or connecting."
      ],
      [
        "Mobile limitations",
        "The official chart says telescopic controllers for Android are not supported on iOS, Nintendo Switch and Joy-Con controllers are not supported on mobile, and controller vibration is not supported on mobile. Do not infer mobile compatibility from the PC list."
      ],
      [
        "Steam input or prompts are wrong",
        "The previously reviewed official Steam troubleshooting guidance says to open Library > Aniimo > Properties > Controller, disable Steam Input, restart Aniimo and retest native input. Apply that path to Steam PC only; it is not a mobile Bluetooth fix."
      ],
      [
        "If a listed controller still fails",
        "Confirm the model and platform, reconnect using the supported connection type, restart the client and retry the same action. Record whether movement, camera, menus or button prompts fail. Send the controller model, OS, connection, build and reproduction steps to official support."
      ],
      [
        "Steam Deck is a separate question",
        "A PC controller list does not establish Steam Deck certification, text readability or complete handheld compatibility. Use the Steam Deck guide for that separate status."
      ]
    ],
    "faq": [
      [
        "Does Aniimo support controllers on mobile?",
        "Yes. The official configuration chart lists specific mobile controllers including Bluetooth PS5 and Xbox controllers. Model, operating system and the published limitations still apply."
      ],
      [
        "Can I use Joy-Con with Aniimo on mobile?",
        "The official chart explicitly says Nintendo Switch and Joy-Con controllers are not supported on mobile. The PC controller list is different."
      ],
      [
        "Does Aniimo support controller vibration on mobile?",
        "The official chart says controller vibration is not supported on mobile."
      ],
      [
        "Why are Steam button prompts incorrect?",
        "Try the previously reviewed official Steam path: disable Steam Input for Aniimo, restart the game and retest native input. If it persists, record the controller model and client build."
      ]
    ],
    "source": "https://www.aniimo.com/main",
    "checked": "2026-12-01",
    "sourceType": "Official configuration chart; previously reviewed official Steam input troubleshooting",
    "links": [
      [
        "Official compatibility chart",
        "https://www.aniimo.com/main",
        "Open Recommended specs, then read Controller Support."
      ],
      [
        "Steam Deck status",
        "/topics/aniimo-steam-deck/",
        "Check handheld compatibility separately."
      ],
      [
        "Report a recurring issue",
        "/troubleshooting/aniimo-known-issues/",
        "Collect device and client details."
      ]
    ],
    "slug": "aniimo-controller-support",
    "updated": "2026-12-01",
    "playerWorkflow": true
  },
  {
    "title": "Aniimo System Requirements: PC, Android & iPhone Specs",
    "description": "Check official Aniimo PC, Android and iPhone requirements: RAM, chipsets, 40GB PC and 18GB mobile storage, with performance verification limits.",
    "intro": "The official configuration chart lists 8GB RAM and a GTX 970 or RX 5600 as the PC minimum, iPhone 11 as the iOS minimum, and Snapdragon 855 or Dimensity 1000 as the Android minimum. Compare your device below before downloading. These are published requirements, not measured frame-rate guarantees.",
    "comparison": {
      "caption": "Official Aniimo configuration chart — observed December 1, 2026",
      "headers": [
        "Platform",
        "Minimum",
        "Recommended",
        "Listed storage"
      ],
      "rows": [
        [
          "PC",
          "64-bit Windows 10; i7-4770 / Ryzen 7 2700; 8GB RAM; GTX 970 / RX 5600",
          "64-bit Windows 10 or later; i7-10700 / Ryzen 5 5600 or better; 16GB RAM; RTX 3060 / RX 6700 or better",
          "40GB; SSD recommended"
        ],
        [
          "iOS",
          "iPhone 11 (A13); iOS 16; 4GB RAM",
          "iPhone 14 Pro (A16) or newer; iOS 16 or later; 6GB RAM or more",
          "18GB"
        ],
        [
          "Android",
          "Snapdragon 855 / Dimensity 1000; Android 10; 6GB RAM; Vulkan 1.1",
          "Snapdragon 8 Gen 2 / Dimensity 9200 or better; Android 10; 8GB RAM or more; Vulkan 1.1 or later",
          "18GB"
        ]
      ]
    },
    "points": [
      [
        "Check the whole device, not only RAM",
        "Compare the processor or chipset, graphics support, operating system and available space together. A phone with enough RAM can still fall below the chipset requirement. The chart lists PC DirectX 11/12; meeting minimum specifications does not promise a particular resolution or frame rate."
      ],
      [
        "Storage and update headroom",
        "The chart lists 40GB for PC and 18GB for each mobile platform. Free space needed for unpacking or an update can exceed the installed footprint. Follow the current installer message. Historical October iOS temporary-space notices are not a universal current requirement."
      ],
      [
        "If the store says incompatible",
        "Open the official store on the intended device and account. Store availability and supported-device checks remain separate from these hardware figures. Do not install a modified package to bypass the store decision."
      ],
      [
        "If performance is poor on supported hardware",
        "Update through the official client, restart and record the scene, settings, device and build where the issue repeats. Check the Known Issues guide for dated platform fixes. No FPS benchmarks or optimal settings have been independently tested for this guide."
      ]
    ],
    "faq": [
      [
        "How much RAM does Aniimo need?",
        "The official chart lists PC 8GB minimum / 16GB recommended, Android 6GB / 8GB or more, and iOS 4GB / 6GB or more. Check the chipset and OS requirements too."
      ],
      [
        "How much storage does Aniimo need?",
        "The official chart lists 40GB PC and 18GB iOS/Android. Leave room for updates and follow current installer prompts; these figures do not guarantee the maximum temporary space needed."
      ],
      [
        "Can Aniimo run on iPhone 11?",
        "The official chart lists iPhone 11 (A13), iOS 16 and 4GB RAM as the iOS minimum. Current App Store compatibility and available space still matter."
      ]
    ],
    "source": "https://www.aniimo.com/main",
    "checked": "2026-12-01",
    "sourceType": "Official configuration chart on the Aniimo website; no performance benchmarks",
    "links": [
      [
        "Official configuration chart",
        "https://www.aniimo.com/main",
        "Open Recommended specs on the official homepage."
      ],
      [
        "Official downloads",
        "/download/",
        "Choose your device store."
      ],
      [
        "Performance and storage issues",
        "/troubleshooting/aniimo-known-issues/",
        "Separate dated fixes from device requirements."
      ]
    ],
    "slug": "aniimo-system-requirements",
    "updated": "2026-12-01",
    "playerWorkflow": true
  },
  {
    "title": "Is Aniimo on PS4? PS5 Support & Platform Alternatives",
    "description": "Check Aniimo PS4 status: the official FAQ lists PS5 and PS5 Pro, with no confirmed PS4 version. Read console support and account-linking guidance.",
    "intro": "No PS4 release is confirmed in the official sources reviewed here. The official website links PC, PS5, Xbox and mobile destinations. The official console FAQ names PS5 and PS5 Pro. A PlayStation listing or a PS4 controller in the PC support chart does not establish a PS4 game version.",
    "points": [
      [
        "What you can play on",
        "Start with the official website’s platform links for PC, PS5, Xbox, iOS or Android. Check the live store on your device and in your region before downloading. The website destinations were observed December 1; account-region availability can differ."
      ],
      [
        "Release date and port rumors",
        "No PS4 release date is verified in this source set. A community request, trailer comment or third-party download page is not a platform announcement. Watch official news for a named platform and its official store destination."
      ],
      [
        "Controller names are not console versions",
        "The official configuration chart lists Nintendo Switch Pro and Switch 2 Pro controllers for PC, alongside PS4 controllers. Those entries concern input devices connected to PC. They do not confirm a Nintendo or PS4 build."
      ],
      [
        "Before switching to another platform",
        "The official support FAQ says different servers have independent progress. Console linking to an existing Aniimo Pass is offered at first login; skipping it creates a new Pass and prevents later linking to the existing one under that FAQ. Read the account guide before starting on another device."
      ]
    ],
    "faq": [
      [
        "Is Aniimo on PS4?",
        "No PS4 version is confirmed in the official sources reviewed. Use the official website’s platform destinations rather than third-party port claims."
      ],
      [
        "Is there a PS4 release date?",
        "No verified PS4 release date is available in the sources reviewed for this guide."
      ],
      [
        "Does controller support confirm a console release?",
        "No. The official PC list includes PS4 and Nintendo controllers, but that describes PC input compatibility rather than those consoles running the game."
      ]
    ],
    "source": "https://www.aniimo.com/main",
    "checked": "2026-12-01",
    "sourceType": "Official website platform destinations and September 14 console/account FAQ",
    "links": [
      [
        "Official platform destinations",
        "https://www.aniimo.com/main",
        "Check the current platform buttons and news."
      ],
      [
        "Official console FAQ",
        "https://aniimo.com/newslist/detail/100089",
        "PS5/PS5 Pro support and first-login linking rules."
      ],
      [
        "Platform hub",
        "/download/",
        "Choose a supported device."
      ],
      [
        "Account linking guide",
        "/aniimo-reroll-guide/",
        "Check the account and server before a fresh start."
      ],
      [
        "Controller compatibility",
        "/topics/aniimo-controller-support/",
        "Separate input-device support from console availability."
      ]
    ],
    "slug": "aniimo-ps4",
    "updated": "2026-12-01",
    "playerWorkflow": true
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
    "title": "Aniimo Discord: Official Invite, News and Help",
    decision: {title: "Choose the right help path", headers: ["Need", "Open", "Check first"], rows: [["Official Discord invite", "discord.gg/aniimo via the button above", "Same invite in the official website Follow Us section"], ["Maintenance or Season 2 timing", "Official website news and official announcements", "Your server zone; an activity cutoff is not a maintenance-end time"], ["Gameplay discussion", "Community help or the Reddit weekly Q&A", "Exact mode, creature form and client build"], ["Private account investigation", "Official game support", "A public chat reply cannot inspect your account"]], note: "Invite verified on the official website December 3; Discord channel layout and admission were not inspected."},
    "description": "Open the Aniimo Discord invite linked by the official website. Find announcement, maintenance, code and player-help paths without confusing fan servers.",
    "intro": "The official Aniimo website links to discord.gg/aniimo. Use the official server button below to open that invite, or verify it from the website’s Follow Us section. This independent guide site does not operate the server or provide Discord account support.",
    "quickLinks": [
      [
        "Open official Aniimo Discord",
        "https://discord.gg/aniimo"
      ],
      [
        "Verify on official website",
        "https://www.aniimo.com/main"
      ]
    ],
    "points": [
      [
        "Find announcements and maintenance",
        "The December 2 website wrap-up says Season 2 starts December 10 after update maintenance, without an exact completion hour. Follow the website news link while checking official Discord announcements for any newer schedule. After joining, read the server rules; no particular channel name or support-ticket system has been verified here. Match Europe, Americas or APAC and its stated UTC offset. A report that Egg Heist has closed does not establish that every game server is down."
      ],
      [
        "Look up codes without mixing code types",
        "Use the current codes guide and official announcements to check redemption requirements and expiry. RV Park sharing codes, friend invites and account-link codes are not interchangeable with item redeem codes. A repost does not prove a reward is still claimable."
      ],
      [
        "Ask a question someone can answer",
        "Include your platform, server, client build and exact symptom. For a creature question, include its official name and the quest or region involved. Search existing discussions first and check the date before following launch-week advice."
      ],
      [
        "If the invite will not open",
        "Open Discord normally and retry the invite linked from the official website. An expired link, moderation restriction or Discord login problem needs the relevant official channel; this site cannot restore access. Do not use a fan server as evidence that an official invitation changed."
      ],
      [
        "Protect account access",
        "Never post passwords, verification codes or account recovery information in a public help thread. For a missing character or account-link problem, use official support rather than a person offering to log in for you."
      ]
    ],
    "faq": [
      [
        "What is the official Aniimo Discord link?",
        "The official Aniimo website links to https://discord.gg/aniimo in its Follow Us section, verified December 3, 2026."
      ],
      [
        "Is this website the official Discord owner?",
        "No. Aniimo.games is an independent guide site. The invite above leads to the community linked by the official game website."
      ],
      [
        "Where can I find Aniimo Discord codes?",
        "Check official announcements and the current codes guide. Verify the reward, expiry and eligibility before assuming a shared code works."
      ]
    ],
    "source": "https://www.aniimo.com/main",
    "checked": "2026-12-03",
    "sourceType": "Discord invite directly linked by the official Aniimo website",
    "links": [
      ["December 2 season wrap-up", "https://www.aniimo.com/newslist/detail/100359", "Activity cutoffs and December 10 start after maintenance."],
      [
        "Official website",
        "https://www.aniimo.com/main",
        "Verify the invitation through Follow Us."
      ],
      [
        "Current codes",
        "/codes/",
        "Separate reward codes from sharing codes."
      ],
      [
        "Server status help",
        "/troubleshooting/aniimo-server-status/",
        "Compare regional announcements."
      ],
      [
        "Player discussions",
        "/topics/aniimo-reddit/",
        "Find the separate Reddit community."
      ]
    ],
    "slug": "aniimo-discord",
    "updated": "2026-12-03",
    "playerWorkflow": true
  },
  {
    "slug": "aniimo-reddit",
    decision: {title: "Where should I ask?", headers: ["Your task", "Best starting point", "Include"], rows: [["Short gameplay question", "Weekly Q&A linked above", "Exact Aniimo/form, quest or menu and what you tried"], ["Find friends or a community", "December recruitment linked above", "Server, platform, language and activity"], ["Cannot log in", "Official notice, then matching player reports", "Server, exact error and time zone"], ["Missing reward or account", "Official support for private investigation", "Public posts should omit private account details"]], note: "Community destinations observed December 3; discussions are not official incident confirmations."},
    quickLinks: [["Open r/Aniimo", "https://www.reddit.com/r/Aniimo/"], ["Weekly Q&A · Dec 2", "https://www.reddit.com/r/Aniimo/comments/1ybchkl/megathread_raniimo_weekly_qa_december_02_2026/"], ["December recruitment", "https://www.reddit.com/r/Aniimo/comments/1ybchk8/megathread_monthly_community_recruitment_december/"]],
    "title": "Aniimo Reddit: r/Aniimo, Weekly Q&A and Player Help",
    "description": "Open r/Aniimo, the December weekly Q&A and community recruitment thread. Find where to ask about locations, login errors and playing with friends.",
    "intro": "Looking for the Aniimo community on Reddit? Open r/Aniimo below, or search the community for your creature name, platform or exact error. For account linking, maintenance and rewards, compare any reply with the official rule before acting; the community is separate from this independent guide site.",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "source": "https://www.reddit.com/r/Aniimo/",
    "sourceType": "Community navigation and editorial advice; account rules linked to the official September 14 FAQ",
    "points": [
      [
        "Find a useful thread",
        "On December 3, r/Aniimo highlights a Weekly Q&A titled December 02, 2026 and Monthly Community Recruitment for December 2026. Use Q&A for a short gameplay question; check existing replies first and expect possible spoilers. Use recruitment for finding community spaces. The sidebar prohibits user-to-user transactions, so do not treat recruitment as permission to buy or sell Aniimo or accounts. These are observed thread titles, not a promise that they stay pinned. Return to the community home for newer replacements."
      ],
      [
        "Restarting and account linking",
        "Restart discussions can mix missing characters with deliberate fresh starts. The official FAQ says different servers keep independent progress and console linking to an existing Aniimo Pass is a first-login decision. Check those rules in the linked reroll guide before following an unlink or reset suggestion."
      ],
      [
        "Login errors and maintenance",
        "Compare reports from the same server, platform and time. A group of matching reports can help you describe the symptom, but cannot establish a global outage. Use the server-status guide for the official announcement path and include your exact error when asking for help."
      ],
      [
        "Creature locations and builds",
        "Include the Aniimo name and form, region, weather/time if relevant and a screenshot of the in-game record. A route for one form does not prove another form spawns there. Our database links form-specific Wiki records; community map markers should still be confirmed in the client."
      ],
      [
        "Codes and rewards",
        "Ask for the original announcement and expiry rather than relying on a reposted code image. Typed codes, event rewards and pre-registration mail have different claim paths. Do not enter account credentials on a page linked by an unknown commenter."
      ],
      [
        "Write a question others can answer",
        "State what you tried, your platform, server, client build and exact symptom. For multiplayer, name the activity rather than asking whether the whole game is co-op. Remove private account details from screenshots before posting. We have not posted on your behalf."
      ]
    ],
    "faq": [
      [
        "Where can I find Aniimo on Reddit?",
        "Use r/Aniimo, linked below, and search within the community for the exact creature, platform or error. This page is an independent navigation guide, not the subreddit."
      ],
      [
        "Can Reddit tell me whether Aniimo is down?",
        "Reports are clues. Check whether they match your server and time, then verify current official notices. This site does not provide a real-time outage monitor."
      ],
      [
        "Which account-linking advice should I follow?",
        "Use the official platform-specific FAQ. Its console first-login rule differs from the Steam beta Email Link case; a comment about one platform may not apply to yours."
      ]
    ],
    "links": [
      [
        "Open r/Aniimo",
        "https://www.reddit.com/r/Aniimo/",
        "Community discussions; not a substitute for official support."
      ],
      [
        "Restart and account rules",
        "/aniimo-reroll-guide/",
        "Check before creating another character."
      ],
      [
        "Server status and maintenance help",
        "/troubleshooting/aniimo-server-status/",
        "Match the region, notice date and error."
      ],
      [
        "Creature database",
        "/aniimo/",
        "Find the reviewed form and habitat."
      ],
      [
        "Codes and claim rules",
        "/codes/",
        "Separate codes from campaign rewards."
      ],
      [
        "Multiplayer activity guide",
        "/compare/aniimo-multiplayer/",
        "Check the activity you want to play."
      ],
      [
        "Official account FAQ",
        "https://aniimo.com/newslist/detail/100089",
        "Original platform-specific linking rules."
      ]
    ]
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
    "slug": "aniimo-torrent",
    "source": "https://aniimo.com/newslist/detail/100089",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Aniimo Download: Official Free Client & Torrent Alternatives",
    "description": "Aniimo is free to play through official stores. Find the current client, replace old beta files and diagnose install problems without unofficial archives.",
    "intro": "Aniimo is free to play through official storefronts, so an unofficial torrent is unnecessary for obtaining the public release. Start with the official site or Steam listing to get the current client and normal update path.",
    "points": [
      [
        "Use the current release",
        "The official launch FAQ says old beta clients cannot be reused. A compressed archive labelled beta, unlocked or preinstalled may therefore be the wrong build even if its filename looks plausible. Start from the current official listing."
      ],
      [
        "If download size is the problem",
        "The PC FAQ and Steam requirements list 40 GB of storage, with SSD recommended in the FAQ. That storage requirement is not a verified network download size or a promise that temporary update space is included. Check the launcher’s displayed download and free-space requirements."
      ],
      [
        "If files seem broken",
        "For the official PC launcher, the FAQ provides Settings then Quick Repair for applicable black-screen, loading and resource-verification problems. Store clients have their own supported repair paths; a torrent is not an account-link or server-maintenance fix."
      ],
      [
        "Keep the account and update path intact",
        "Use the intended platform account and follow official linking instructions. If a current official install fails, record the client version, platform, error and time zone, then compare known issues or contact official support."
      ]
    ],
    "faq": [
      [
        "Is Aniimo free to download?",
        "Official Steam and Xbox descriptions call Aniimo free to play, with optional in-app purchases. Use the official store for your supported platform and region."
      ],
      [
        "Should I replace a failed download with a torrent?",
        "Use the official client’s supported download or repair path instead. Check storage, version and the exact error; old beta files cannot replace the live client."
      ]
    ],
    "links": [
      [
        "Official Steam download",
        "https://store.steampowered.com/app/4126040/Aniimo/"
      ],
      [
        "Official launcher FAQ",
        "https://aniimo.com/newslist/detail/100089"
      ],
      [
        "Platform download guide",
        "/download/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "Need the full game",
          "Use an official free-to-play listing",
          "No paid historical key is required"
        ],
        [
          "Still have beta files",
          "Install the current release",
          "Old beta clients cannot be reused"
        ],
        [
          "Official launcher reports file trouble",
          "Use Settings → Quick Repair where applicable",
          "Repair does not change accounts or server availability"
        ]
      ]
    }
  },
  {
    "slug": "aniimo-gameplay",
    "source": "https://www.xbox.com/games/store/aniimo/9pk8phlcqdf6",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Aniimo Gameplay: Catching, Twine, Homeland & Multiplayer",
    "description": "See what you do in Aniimo: catch creatures, transform with Twine, explore, build a Homeland and choose a multiplayer mode with current season limits.",
    "intro": "Aniimo combines creature catching, exploration and combat with Twine: you can become collected Aniimo to use their traits. The official Xbox description also presents Homeland building and online activities. Choose the system you want to learn below, then check its current guide rather than assuming every advertised mode is always open.",
    "points": [
      [
        "Catching and exploration",
        "Find a target in the world, inspect its form and conditions, then use Aniipods, traps and timed catching. Official text says environment, weather, phenomena and time of day can affect unique encounters. Exact routes remain specific to the creature and current evidence."
      ],
      [
        "Twine and combat",
        "Twine turns collected Aniimo into playable options for traversal, puzzles and battles. Use the exact form’s traits, element and role to plan a task. A trailer showing an ability is not a complete cooldown, damage or evolution requirement table."
      ],
      [
        "Homeland and collection",
        "Official descriptions include crops, decorations and a personal home space. Use the current Homeland guide for access and season settlement details, especially when a limited exchange or reward has a closing date."
      ],
      [
        "Choose the online activity carefully",
        "Egg Heist, Spar, Team Mode and ordinary co-op are distinct activities. The December 2 notice closes the fair PvP test for further development and sets an early Egg Heist season cutoff; it does not announce closure of all multiplayer."
      ]
    ],
    "faq": [
      [
        "What do you do in Aniimo?",
        "Catch and collect Aniimo, use Twine for exploration and combat, develop a Homeland and join supported online activities. Individual activities have their own access and schedule rules."
      ],
      [
        "Is every multiplayer mode available all the time?",
        "No. Check the relevant mode guide and dated official notices. The December season transition includes activity cutoffs and closure of the fair PvP test."
      ]
    ],
    "links": [
      [
        "Official gameplay description",
        "https://www.xbox.com/games/store/aniimo/9pk8phlcqdf6"
      ],
      [
        "Catching guide",
        "/how-to-catch-aniimo/"
      ],
      [
        "Twine explained",
        "/what-is-twine/"
      ],
      [
        "Current multiplayer guide",
        "/compare/aniimo-multiplayer/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "Want a creature",
          "Start with catching and the exact dex form",
          "Do not infer a universal encounter route"
        ],
        [
          "Stuck on a puzzle",
          "Check Twine traits",
          "Match the collected form"
        ],
        [
          "Want online play",
          "Choose the exact mode",
          "Season notices can override old marketing schedules"
        ]
      ]
    },
    "image": "/images/media/aniimo-exploration-footage.webp"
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
    "slug": "aniimo-mmo",
    "title": "Is Aniimo an MMO? Online Modes, Solo Options and Server Rules",
    "description": "Aniimo is described as a creature-catching open-world RPG. Compare its published Spar, Egg Heist and Interlink modes, solo options and same-server progress rules.",
    "intro": "Aniimo has online multiplayer, but online play alone does not establish MMO-scale shared worlds. The official description calls it a free-to-play creature-catching open-world RPG; the published modes below explain what playing with others actually involves.",
    "checked": "2026-11-29",
    "updated": "2026-11-29",
    "playerWorkflow": true,
    "sourceType": "Official developer letter, October update and platform support FAQ",
    "source": "https://aniimo.com/newslist/detail/100244",
    "points": [
      [
        "Start with the published description",
        "The developer letter presents exploration, catching, Twine abilities and Home activities as core experiences. The reviewed sources do not specify a persistent shared-world population cap, a raid size or a universal MMO server structure."
      ],
      [
        "Spar: players duel with Aniimo lineups",
        "The October 27 notice allows players to send duel invitations for 4V4 real-time PvP in Twine state, initially opening Fair Mode. The four-versus-four lineup should not be read as four human players per side."
      ],
      [
        "Egg Heist is a separate mode",
        "The fair PvP test described in the October notice has three teams competing for one Legendary Giga-Egg. This match objective does not establish the number of players sharing the open world or a global MMO-scale battle. Read the mode-specific entry rules before queuing."
      ],
      [
        "Interlink offers a solo option",
        "The same notice makes the left, middle and right paths independent gameplay instances. Each can be matched, played with a team or played solo, with its own highest star rating. That is a mode-specific solo option, not a promise that every activity works offline."
      ],
      [
        "Pick the same server before planning together",
        "The September 14 support FAQ says progress is shared across platforms within one server, while different servers keep independent data. PS5 server assignment follows the PSN account’s registered region. Shared progress does not by itself prove every cross-platform matchmaking combination."
      ],
      [
        "Choose by the activity you want",
        "For invited battles, start with Spar. For a team objective, read Egg Heist rules. For a published solo-or-team activity, check Interlink. If your priority is large persistent crowds, guild systems or raids, these sources do not establish those features."
      ]
    ],
    "faq": [
      [
        "Is Aniimo an MMO?",
        "The reviewed official sources describe an open-world creature-catching RPG and several online modes, but do not establish MMO-scale shared-world architecture."
      ],
      [
        "Is Aniimo online multiplayer?",
        "Yes. Published activities include invited Spar duels, Egg Heist team competition and Interlink matching or team play. Their rules differ."
      ],
      [
        "Can I play Aniimo solo?",
        "The October notice explicitly permits solo play on each independent Interlink path. This does not establish offline support or solo access to every mode."
      ],
      [
        "Can I move my progress between servers?",
        "The reviewed support FAQ says different servers keep independent data; shared cross-platform progress applies within the same server."
      ]
    ],
    "links": [
      [
        "October 27 mode rules",
        "https://aniimo.com/newslist/detail/100244",
        "Spar, fair Egg Heist and independent Interlink paths."
      ],
      [
        "Official account and console FAQ",
        "https://aniimo.com/newslist/detail/100089",
        "Same-server progress and PSN region rules."
      ],
      [
        "Developer letter",
        "https://aniimo.com/newslist/detail/100064",
        "The core exploration and creature experience."
      ],
      [
        "Multiplayer guide",
        "/compare/aniimo-multiplayer/",
        "Compare activity formats."
      ],
      [
        "Solo guide",
        "/topics/aniimo-solo/",
        "Review mode-specific solo boundaries."
      ],
      [
        "Egg Heist rules",
        "/mechanics/egg-heist-rules/",
        "Check eligibility and victory conditions."
      ]
    ]
  },
  {
    slug: "aniimo-evolution-list",
    title: "Aniimo Evolution List: Forms, Stages & Creature Families",
    description: "Browse the Aniimo evolution list with forms, Lumin/Gamma/Nova stages, creature families and requirements awaiting official verification.",
    intro: "Evolution-list searches come from players trying to understand forms and progression. Aniimo.games can support this intent through current stages and evolution notes while avoiding unverified requirements.",
    points: [
      ["Current database path", "Use the database for source-linked descriptions and listed variants. The November 27 review withdrew unsupported stage and family assignments; variants are not an evolution chain."],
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
      ["What is already tracked", "The reviewed database tracks exact names, form-specific elements and roles, listed variants, habitat fields and source status. Stages, evolution links and unlock requirements remain unverified."],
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
    slug: "egg-heist-rules",
    title: "Aniimo Egg Heist Rules",
    description: "Check Aniimo Egg Heist team rules, Chaos Mode and the Season 1 Part 2 fair PvP test without mixing their entry gates or rewards.",
    image: "/images/mechanics/mechanic-egg-heist.webp",
    intro: "Egg Heist now has the established Chaos Mode and a separate Season 1 Part 2 fair PvP test. This page records published entry requirements and reward wording while keeping unlisted scoring, matchmaking and exact reward tables out of scope.",
    points: [
      ["Chaos Mode entry", "Chaos Mode requires Tier IV: Elite Egg Seeker and a Chaos Ticket. The official update recommends teaming up because strict escape conditions apply."],
      ["Published reward wording", "The update lists higher Prismana Aniimo Egg and Prismatic Collectible drop rates plus a chance at Secret Collectibles. It does not provide a complete reward table here."],
      ["Season 1 Part 2 PvP test", "Three teams compete for one Legendary Giga-Egg. The official notice describes adjusted Aniimo stats and no carried equipment or items; verify the current mode screen for the opening window and eligibility."],
      ["Rules to verify", "Scoring, extraction conditions, exact drop rates, penalties, matchmaking and event cadence still need official or live-game confirmation."],
      ["Internal links", "Egg Heist pages should connect to Twine, roles, best Aniimo watchlists, codes and launch verification."],
    ],
    faq: [
      ["What do I need for Egg Heist Chaos Mode?", "The Version 1.1 update lists Tier IV: Elite Egg Seeker and a Chaos Ticket. Team play is recommended because escape conditions are strict."],
      ["How does Egg Heist PvP differ?", "The Season 1 Part 2 test uses three teams competing for one Legendary Giga-Egg, with adjusted Aniimo stats and no carried equipment or items. Do not apply Chaos Mode reward or strategy assumptions to it."],
      ["Are Egg Heist rewards confirmed?", "The official update confirms higher-drop wording for Chaos Mode, but not a complete reward table or exact odds. Aniimo.games keeps those details unverified until sourced."],
    ],
  },
  {
    slug: "egg-heist-rewards",
    title: "Aniimo Egg Heist Rewards",
    description: "Track Aniimo Egg Heist Chaos Mode and Season 1 Part 2 PvP rewards without inventing unconfirmed drops or code rewards.",
    image: "/images/mechanics/mechanic-egg-heist.webp",
    intro: "Reward searches can attract users, but they are also easy to mislead. Chaos Mode officially advertises higher drops for certain categories; this page keeps that wording separate from an exact reward table, pre-registration rewards and redeem codes.",
    points: [
      ["Published Chaos Mode rewards", "The Version 1.1 update lists higher Prismana Aniimo Egg and Prismatic Collectible drop rates and a chance at Secret Collectibles. Exact probabilities and item quantities are not published here."],
      ["PvP test reward boundary", "The official Season 1 Part 2 announcement confirms the fair PvP test and its Legendary Giga-Egg objective. Keep the winning reward details separate until the current mode notice or a reproducible session confirms them."],
      ["Check before a run", "Confirm item name, mode requirement, weekly limits and client version before relying on a reward table. The October 13 feedback discusses future collectible paths, not a newly available drop table."],
      ["Related rewards", "Keep Egg Heist rewards separate from pre-registration milestones, launch event gifts and active redeem codes."],
    ],
    faq: [
      ["Does Egg Heist give rewards?", "The official Chaos Mode notice lists Prismana Aniimo Eggs and Prismatic Collectibles with higher-drop wording, plus a chance at Secret Collectibles. Exact odds and quantities are not verified here."],
      ["Where will Egg Heist rewards be updated?", "Update this page, the codes page, rewards page and launch verification page once verified."],
    ],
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
  // Official December 18 AMA responses: feedback -> response -> status, plans undated.
  eggHeistAmaTopic,
  // Season 2 Part I event pages: Tempestra and Starfrost Wishes (December 18).
  tempestraTopic,
  starfrostWishesTopic,
  // Season 2 Egg Heist new maps: live tide mechanics vs. undated AMA plans.
  eggHeistMapTopic,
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
    "slug": "aniimo-launch-countdown",
    "source": "https://aniimo.com/newslist/detail/100089",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Aniimo Release Time: Launch Has Passed & Season 2 Timing",
    "description": "Aniimo launched September 16, 2026 at 10:00 UTC+8. Check equivalent regional launch times and keep the December 10 Season 2 update separate.",
    "intro": "Aniimo’s original global launch has passed. The official September 14 notice gives September 16, 2026 at 10:00 UTC+8, equivalent to September 16 at 02:00 UTC and September 15 at 22:00 UTC−4. Use the live official client now rather than waiting on an old release countdown.",
    "points": [
      [
        "Why stores may show a different date",
        "September 15 in an Americas store can describe the same instant as September 16 in UTC+8. Compare the time zone before interpreting two dates as a delay or a separate launch. The original notice’s preload dates are historical, not a current installation deadline."
      ],
      [
        "Download the live version",
        "Use the official storefront for your platform and region. The official launch FAQ says previous beta clients cannot be reused; install the latest launcher if an old test shortcut still requests access."
      ],
      [
        "Keep Season 2 separate",
        "Season 2 opens December 10 after update maintenance according to the December 2 wrap-up. That notice does not supply an exact maintenance completion hour. The original September launch clock must not be reused as the December update countdown."
      ],
      [
        "If the game is unavailable to you",
        "A missing store page, a maintenance message and an account/server mismatch require different checks. Confirm the platform and country eligibility first, then follow the exact error instead of assuming the original launch has not happened."
      ]
    ],
    "faq": [
      [
        "When did Aniimo launch?",
        "The official launch notice states September 16, 2026 at 10:00 UTC+8: September 16 at 02:00 UTC or September 15 at 22:00 UTC−4."
      ],
      [
        "Is December 10 the original release date?",
        "No. December 10 is the announced Season 2 opening after maintenance. The original global launch was in September; an exact December maintenance completion hour is not supplied by the wrap-up."
      ]
    ],
    "links": [
      [
        "Official September 14 launch notice",
        "https://aniimo.com/newslist/detail/100089"
      ],
      [
        "Season 2 timing",
        "/guides/aniimo-season-2/"
      ],
      [
        "Download the live client",
        "/download/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "UTC+8 original launch",
          "September 16, 2026 · 10:00",
          "Historical launch, already passed"
        ],
        [
          "UTC original launch",
          "September 16, 2026 · 02:00",
          "Same instant"
        ],
        [
          "UTC−4 original launch",
          "September 15, 2026 · 22:00",
          "Same instant"
        ],
        [
          "Season 2 update",
          "December 10 after maintenance",
          "Exact completion hour not announced in the wrap-up"
        ]
      ]
    }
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
    slug: "aniimo-server-status",
    decision: {title: "December transition: which clock applies?", headers: ["Server / UTC zone", "Egg Heist closes", "Season 1 ends"], rows: [["Europe · UTC+0", "Dec 9 · 22:30", "Dec 9 · 23:00"], ["Americas · UTC−4", "Dec 9 · 18:30", "Dec 9 · 19:00"], ["APAC · UTC+8", "Dec 10 · 06:30", "Dec 10 · 07:00"]], note: "2026 dates from the December 2 wrap-up. These activity deadlines describe the same two instants in different zones. Season 2 opens December 10 after maintenance; no maintenance start/end interval is published in this source."},
    quickLinks: [["Check official news", "https://www.aniimo.com/newslist"], ["Known issues by platform", "/troubleshooting/aniimo-known-issues/"]],
    title: "Aniimo Server Status: Is It Down? December Maintenance",
    description: "Check Aniimo server status sources and December 10 season transition times. Separate Egg Heist closure from server downtime and troubleshoot login errors.",
    intro: "Is Aniimo down right now? Live availability has not been independently tested here. The December 2 notice confirms Season 2 begins December 10 after update maintenance, but gives no exact maintenance completion hour. Season-end and Egg Heist closing times below are activity deadlines, not a published server maintenance duration.",
    checked: "2026-12-03", updated: "2026-12-03", playerWorkflow: true, source: "https://www.aniimo.com/newslist/detail/100359",
    sourceType: "December 2 season wrap-up reviewed December 3; older maintenance records retain their dates; no live login test",
    points: [
      ["1. Check the notice and your server", "Open official news or the in-game notice and check its publication date. The latest reviewed wrap-up announces a December 10 update but no exact maintenance completion hour. The old November 26 window is historical. Reservation reward distribution at 19:00 UTC+8 is a separate campaign clock, not a server reopening promise."],
      ["Companion Mode not currently available", "If normal login works but this message appears when joining a friend, record the activity, both players’ servers, invitation settings and exact error. Check the mode screen and official notices before repeating the invitation. The reviewed source does not publish a universal fix or unlock requirement for this exact message; reinstalling is not established as a solution."],
      ["2. Update and restart", "The maintenance notice asks players to restart the game client afterward. Confirm the installed version before repeated sign-in attempts."],
      ["3. Separate network and account symptoms", "If you can reach the Function Menu, check its new network-status display. Record server, platform, exact error, local time with time zone and client build. Do not change accounts or reinstall as the first response."],
      ["Missing character after login", "If you can sign in but see a new or empty character, compare the Aniimo Pass and server with your old save. The official FAQ says server progress is independent; reinstalling or creating another character will not merge it. Use the linked account guide before changing your setup."],
      ["4. Follow the matching symptom", "For black screens, device performance, storage or rewards, use the Known Issues page. Platform-specific fix records help identify the relevant next step."],
    ],
    links: [["Official Aniimo news", "https://www.aniimo.com/newslist", "Check the newest notice for your server; this is not a live status API."], ["Known issues by platform", "/troubleshooting/aniimo-known-issues/", "Match black screens, crashes and reward problems to dated fix records."], ["Account and server rules", "/aniimo-reroll-guide/", "A missing character can be an account/server mismatch rather than an outage."], ["Official support", "mailto:support_en@aniimo.com", "Send server, platform, client build, error and local time with time zone."]],
    faq: [
      ["What time does December 10 maintenance end?", "The December 2 wrap-up says Season 2 begins December 10 after update maintenance, without an exact completion hour. Egg Heist and Season 1 closing times are separate activity deadlines. Check the newest official notice for a full maintenance schedule."],
      ["Are Aniimo servers down right now?", "Current availability has not been independently tested here. Check official news and in-game notices for your server. A past maintenance schedule or one player's failed login cannot establish the live global state."],
      ["When was the latest reviewed maintenance window?", "November 26, 2026: Europe 06:00–11:00 UTC+0, Americas 02:00–07:00 UTC−4, APAC 14:00–19:00 UTC+8. The notice says duration may vary. These are historical scheduled times, not a current downtime countdown."],
      ["What should I do after maintenance?", "Restart and update the client. If login still fails, save the error text, server, platform, client build and time, then compare the latest official notice and relevant known-issue entry."],
      ["Where is the network-status display?", "The November 26 update adds it to the Function Menu. It can help document a multiplayer connection problem if you can access the menu; it does not measure every server's availability."],
    ],
  },
  {
    slug: "aniimo-known-issues",
    title: "Aniimo Known Issues: Black Screens, Crashes & Party Bugs",
    description: "Check Aniimo bug and fix status by symptom: PS5/Xbox black screens, mobile crashes, missing progress and controller issues, with dated official records.",
    intro: "Start with your symptom and platform below. Official November fix claims are listed separately from troubleshooting cases whose cause is still unconfirmed. The linked patch sources were reviewed November 28, 2026; fixes have not been retested on every device. This symptom workflow was expanded December 1.",
    checked: "2026-11-28", updated: "2026-12-01", playerWorkflow: true, source: officialLinks.novemberTwentySixUpdate,
    sourceType: "Official November 12 / 26 patch notices and dated post-update fix entries",
    points: [
      ["Aniimo missing from a battle party", "First distinguish a changed party slot from a creature missing from your collection. Note the creature name, form, team, mode and the action immediately before it disappeared. A missing character after login is a separate account/server case. This guide has not verified a cause or official fix for the reported party-disappearance symptom; avoid releasing creatures or resetting progress as a workaround."],
      ["Character or progress missing after login", "Compare the Aniimo Pass and selected server with your previous session. The official support FAQ says progress on different servers is independent. Do not create a replacement character or unlink an account while diagnosing a mismatch. Use the account guide below."],
      ["Update before retesting", "Restart the updated client, reproduce the same action once and note whether the symptom persists. A patch listing a fix is not a guarantee that every similar failure has the same cause."],
      ["Keep platform paths separate", "PS5 invitation/login fixes, Xbox/PS5 menu performance and Android background downloads are different cases. Record the device and action instead of applying a workaround from another platform."],
      ["Send a useful support report", "Include the platform/device, OS, client build, server, time with time zone, exact error, reproduction steps and a screenshot. For network problems, include the Function Menu network status when accessible. Keep passwords and private account details out of public reports."],
      ["Read historical notices by date", "The October 29 issues page contains November 12, 13 and 17 updates. Its opening issue list alone does not establish whether a symptom is unresolved today."],
    ],
    links: [["Account and server checks", "/aniimo-reroll-guide/", "Resolve a missing-character mismatch before starting over."], ["Official account FAQ", "https://aniimo.com/newslist/detail/100089", "Different servers keep independent progress."], ["Device requirements", "/topics/aniimo-system-requirements/", "Compare official PC and mobile minimums."], ["Controller compatibility", "/topics/aniimo-controller-support/", "Check the model and platform before diagnosing input."], ["Official November 26 fixes", "https://www.aniimo.com/newslist/detail/100312", "Read the dated patch record, not a live incident list."]],
    faq: [
      ["Which black-screen issues does the November 26 patch list?", "A prolonged RV interface black screen on PS5/Xbox and video freezing after returning to login on PS5. These are specific official fix claims; other black screens need separate diagnosis."],
      ["Were the Android problems fixed?", "November 26 lists Galaxy S25 Ultra stutter/frame-drop improvements and a fix for unexpected Android restarts during background downloads. That does not establish a fix for every Android device or crash."],
      ["Does iOS still need more than 40 GB free?", "That figure came from an October temporary-space notice. November 12 improved iOS storage checks and messages. Follow the current official client requirement; a universal present-day space figure has not been verified here."],
      ["Is every item in the October 29 issue list still active?", "No such conclusion follows from the list. The same page contains later dated fixes, including November 12 and 13 entries. Compare the exact symptom and date with your current client."],
      ["Should I download a third-party fix?", "Use official storefront updates and official support. Avoid modified installers or unofficial fix files."],
    ],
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
    "slug": "aniimo-store-page-not-visible",
    "source": "https://aniimo.com/newslist/detail/100089",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Aniimo Store Page Missing? Region, Account & Device Checks",
    "description": "Find the official Aniimo store page and diagnose a missing listing separately from download errors, unsupported devices and server maintenance.",
    "intro": "A missing Aniimo listing does not by itself mean the game is offline. First follow the official website’s platform link, then read the exact store message for your account, country and device. A store-visibility problem is different from an installed client failing to connect.",
    "points": [
      [
        "Open the verified listing",
        "Use the official website or platform hub rather than a reposted store URL. If the page opens in a browser but the store application cannot find it, compare which account and country each surface is using. Do not assume visibility in another country establishes your own eligibility."
      ],
      [
        "Read the reason shown by the store",
        "Not available in your region, incompatible device and account restriction are different messages. Capture the wording and check the platform requirements. A supported controller or enough storage alone does not prove the device or operating system is supported."
      ],
      [
        "Separate visibility from installation trouble",
        "If you can see the listing but cannot install, inspect storage and download errors. If installation succeeds but login fails, use the server-status and known-issues pages. Changing the store search term will not resolve a server activity cutoff."
      ],
      [
        "Escalate with useful details",
        "For an unresolved listing issue, provide the platform, country/store region, device model, operating system, exact official URL and displayed message to the relevant store or game support. Do not change country settings merely because a page works elsewhere."
      ]
    ],
    "faq": [
      [
        "Does a missing store page mean Aniimo was canceled?",
        "No. A missing listing alone does not establish cancellation or a server outage. Check the official platform link and the store’s exact regional or device message."
      ],
      [
        "What if the page is visible but I cannot log in?",
        "That is a different problem. Check the client version, account/server and current official notices rather than treating it as a missing listing."
      ]
    ],
    "links": [
      [
        "Official Aniimo website",
        "https://www.aniimo.com/"
      ],
      [
        "Platform download hub",
        "/download/"
      ],
      [
        "System requirements",
        "/topics/aniimo-system-requirements/"
      ],
      [
        "Server and maintenance checks",
        "/troubleshooting/aniimo-server-status/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "No search result",
          "Follow the official website’s platform link",
          "Search visibility is not service status"
        ],
        [
          "Region or device message",
          "Check the named restriction",
          "Availability elsewhere does not prove local access"
        ],
        [
          "Listing visible, login fails",
          "Check client and server notices",
          "This is no longer a store-discovery issue"
        ]
      ]
    }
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
    "slug": "aniimo-region-availability",
    "source": "https://aniimo.com/newslist/detail/100089",
    "sourceType": "Official sources linked below; observed December 3, 2026, with editorial interpretation",
    "playerWorkflow": true,
    "checked": "2026-12-03",
    "updated": "2026-12-03",
    "title": "Aniimo Region Availability: Store Access vs Game Servers",
    "description": "Check Aniimo availability for your store account and device, distinguish it from server selection and avoid creating progress on the wrong server.",
    "intro": "Aniimo storefront availability and in-game server selection are separate checks. A listing visible in one country does not prove availability for every store account, and choosing a different game server does not unlock a missing store listing.",
    "points": [
      [
        "Check the store for your account",
        "Follow the official platform link and read its country, device or account restrictions. This guide does not provide a verified exhaustive list of supported countries. An English-language page is not proof that every English-speaking country is eligible."
      ],
      [
        "Confirm the intended game server",
        "The official account FAQ states that progress on different servers is independent, even when the same account is used. Check the original server before creating another character or assuming cross-platform progress was lost."
      ],
      [
        "Read console linking rules before starting",
        "The launch FAQ describes one-time first-login linking for console accounts and says PSN account region determines the assigned server. Read those platform-specific instructions rather than using a generic account-switching recipe."
      ],
      [
        "Use server-local event times",
        "Once in the correct server, use the matching zone in event notices. The December season guide separates Europe UTC+0, Americas UTC−4 and APAC UTC+8. A deadline shown in a different zone is not necessarily a longer event or different storefront availability."
      ]
    ],
    "faq": [
      [
        "Is Aniimo available in every country?",
        "This guide has not verified a complete country list. Check the current official store message for your account, device and country."
      ],
      [
        "Does selecting another server transfer my character?",
        "No. The official FAQ says different servers keep independent progress. Confirm your original server before creating a replacement character."
      ]
    ],
    "links": [
      [
        "Official account and server FAQ",
        "https://aniimo.com/newslist/detail/100089"
      ],
      [
        "Official platform links",
        "/download/"
      ],
      [
        "Missing store listing checklist",
        "/troubleshooting/aniimo-store-page-not-visible/"
      ],
      [
        "Regional Season 2 deadlines",
        "/guides/aniimo-season-2/"
      ]
    ],
    "decision": {
      "title": "Choose your next step",
      "headers": [
        "Situation",
        "What to do",
        "Important limit"
      ],
      "rows": [
        [
          "Cannot open a local store listing",
          "Check store country and device eligibility",
          "Game server selection does not unlock a listing"
        ],
        [
          "Character missing after switching",
          "Select the original account and server",
          "Different servers keep independent progress"
        ],
        [
          "Comparing event deadlines",
          "Use the notice’s server time zone",
          "Store country and server clock are different concepts"
        ]
      ]
    }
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
  ["Season 2 improvements and fixes", officialLinks.seasonTwoKnownIssues, "Aniipod Ultra, Quick Twine, controller, Steam Deck, macOS and platform changes; version-scoped fixes.", "2026-12-12"],
  ["Season 2 launch-day issues (December 10, 2026)", officialLinks.seasonTwoLaunchIssues, "Prawn Punch Hat, quest tracker, high-wind effects and PC stutter; separate from earlier fixes.", "2026-12-12"],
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

for (const topics of [officialPitchTopics, mechanicDeepDiveTopics, searchSuggestionTopics, troubleshootingTopics, conversionTopics]) topics.forEach(applyNovemberReview);

sourceArchiveItems.unshift(...[
  ["November 26 patch — reviewed November 28", officialLinks.novemberTwentySixUpdate, "Progression, activities, rewards, RV and platform fix announcements."],
  ["November 12 patch — reviewed November 28", officialLinks.novemberTwelveUpdate, "Affinity, Dash and Snapshots rules and regional deadlines."],
  ["Season 2 reservation and preview", "https://www.aniimo.com/en/version-reservation?activity_entry_source=official", "Upcoming December 10 content and reservation/mail rules; not current-client confirmation."],
  ["Co-Dev Contest rules", "https://www.aniimo.com/newslist/detail/100323", "Entry steps, original-art requirements, eligibility, prizes and license."],
  ["Co-Dev Contest FAQ", "https://www.aniimo.com/newslist/detail/100322", "Process records, traditional art, resubmission and no-AI rule."],
].map(([title, url, scope]) => ({ title, url, scope, lastChecked: "2026-11-28" })));

// Fully reviewed player workflows replace earlier editorial placeholders.
for (const topics of [officialPitchTopics, mechanicDeepDiveTopics]) topics.forEach(applyPlayerTopicReview);

for (const topics of [beginnerTopics, searchSuggestionTopics, mechanicDeepDiveTopics]) topics.forEach(applySystemGuideReview);

// Current exploration and combat workflows supersede the old launch placeholders.
for (const topics of [beginnerTopics, searchSuggestionTopics, officialPitchTopics]) topics.forEach(applyExplorationGuideReview);

// Dated player-facing entries replace remaining prelaunch templates.
for (const topics of [socialIntentTopics, glossaryTopics, conversionTopics, searchSuggestionTopics, troubleshootingTopics, mechanicDeepDiveTopics, mediaDetailTopics, officialPitchTopics, localizedTopics]) topics.forEach(applyEntryReview);

// Publication quality pass: supersedes old launch/search planning copy.
for (const topics of [searchSuggestionTopics, troubleshootingTopics]) topics.forEach(applyPublicationReview);
localizedTopics.forEach(applyLocalizedPublicationReview);
localizedTopics.forEach(applyIberianPlayerReview);

// Final resolved search-intent review; applies only to the six selected English guides.
for (const topics of [searchSuggestionTopics, officialPitchTopics]) topics.forEach(applySearchIntentReview);

for (const topics of [searchSuggestionTopics, officialPitchTopics, mechanicDeepDiveTopics, troubleshootingTopics]) topics.forEach(applyRankingTaskReview);

// Additional existing task pages; retain original source review timestamps.
for (const topics of [beginnerTopics, searchSuggestionTopics, officialPitchTopics, troubleshootingTopics]) topics.forEach(applyTaskExpansionReview);

// December 2 discovery, traversal and role choices supersede older summaries.
for (const topics of [beginnerTopics, searchSuggestionTopics, mechanicDeepDiveTopics, officialPitchTopics]) topics.forEach(applyDiscoveryReview);

// Apply current season settlement after earlier review layers.
for (const topics of [officialPitchTopics, mechanicDeepDiveTopics, troubleshootingTopics, socialIntentTopics]) topics.forEach(applyDecemberReview);

for (const topics of [beginnerTopics, officialPitchTopics, mechanicDeepDiveTopics, searchSuggestionTopics, troubleshootingTopics, socialIntentTopics]) topics.forEach(applySeasonTwoReview);

// December 18 issue notice is the newest dated support record.
for (const topics of [troubleshootingTopics, mechanicDeepDiveTopics, officialPitchTopics]) topics.forEach(applyDecemberEighteenReview);

// December 19 search analysis: answer-first SERP/first-screen copy for the three
// high-impression, zero-click pages. Applied last so it wins over earlier layers.
for (const topics of [searchSuggestionTopics, troubleshootingTopics]) topics.forEach(applySearchCtrReview);

// December 21-25 official updates: confirmed December 24 event openings and
// December 23-25 issue status. Applied last so newer dated facts win.
for (const topics of [mechanicDeepDiveTopics, troubleshootingTopics]) topics.forEach(applyDecemberTwentySixReview);
