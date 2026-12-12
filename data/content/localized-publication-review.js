import { officialLinks } from "./sources.js";
const revisions = {
  "fr": {
    "aniimo-codes": [
      "Codes Aniimo : vérification et récompenses",
      "Aucune chaîne de code n'est vérifiée pour publication dans nos sources examinées au 30 novembre 2026. Cela décrit nos vérifications, sans affirmer qu'aucun code n'existe ailleurs.",
      [
        [
          "Avant de saisir un code",
          "Retrouvez l'annonce originale sur le site officiel ou un compte auquel ce site renvoie. Vérifiez la chaîne exacte, la date limite et son fuseau horaire, le serveur, la plateforme et les conditions du compte. Une ancienne clé bêta ne prouve pas qu'une récompense fonctionne dans le jeu actuel."
        ],
        [
          "Procédure de saisie",
          "Suivez les instructions de la campagne et l'option affichée dans votre client. Nous n'avons pas confirmé de chemin de menu universel. N'entrez pas votre mot de passe sur un formulaire tiers et n'installez pas de fichier pour obtenir un cadeau."
        ],
        [
          "Code refusé ou objet absent",
          "Conservez le message exact, l'annonce et l'heure. Distinguez une erreur de saisie, une échéance dépassée et une livraison par courrier encore attendue. Les récompenses de réservation et les achats console suivent leurs propres règles ; ils n'ont pas nécessairement de code."
        ],
        [
          "Demander de l'aide",
          "Le support publié dans la FAQ officielle est support_en@aniimo.com. Indiquez plateforme, serveur et campagne sans communiquer de mot de passe ni de code de récupération. Notre équipe éditoriale ne peut ni accéder à votre compte ni distribuer des objets."
        ]
      ]
    ],
    "aniimo-date-de-sortie": [
      "Date de sortie d'Aniimo : PC, consoles et mobile",
      "Aniimo est sorti sur PC et consoles le 16 septembre 2026, puis sur iOS et Android le 23 septembre 2026. Ce sont des dates historiques de lancement, pas une promesse de disponibilité dans tous les pays.",
      [
        [
          "Quelle version installer ?",
          "Utilisez Steam ou Epic Games Store sur PC, les boutiques PlayStation 5 et Xbox sur console, puis App Store ou Google Play sur mobile. Ouvrez la fiche avec le compte et l'appareil prévus pour jouer afin de vérifier la compatibilité et la disponibilité locale."
        ],
        [
          "Ne pas confondre les calendriers",
          "Une ancienne inscription à une bêta ou une campagne de réservation ne remplace pas l'accès au jeu actuel. La réservation d'une nouvelle saison concerne cette campagne et ses conditions, sans modifier les dates du lancement initial."
        ],
        [
          "Retrouver une partie existante",
          "La FAQ officielle décrit une progression partagée entre plateformes avec le même compte sur le même serveur. Les serveurs restent indépendants. Sur console, vérifiez la liaison du compte au premier écran de connexion avant de créer un nouveau compte."
        ],
        [
          "Si le téléchargement manque",
          "Notez le pays de la boutique, l'appareil, la version du système et le message exact. Une date de sortie passée ne garantit pas que chaque appareil soit compatible. Évitez les APK et les installateurs modifiés."
        ]
      ]
    ],
    "aniimo-telecharger": [
      "Télécharger Aniimo : boutique, compte et installation",
      "Choisissez la boutique officielle adaptée à votre appareil, puis vérifiez le compte et le serveur de votre personnage avant de lancer une nouvelle partie.",
      [
        [
          "PC et consoles",
          "Sur PC, passez par Steam ou Epic Games Store. Sur console, utilisez la fiche PlayStation 5 ou Xbox. Le nom du jeu dans un résultat de recherche ne suffit pas à authentifier un installateur : partez des liens du site officiel."
        ],
        [
          "iPhone et Android",
          "Ouvrez App Store ou Google Play sur votre appareil avec le compte de boutique habituel. Vérifiez pays, compatibilité et espace requis. Une fiche absente, une erreur d'installation et un échec de connexion sont trois problèmes différents ; conservez le message exact."
        ],
        [
          "Compte et serveur",
          "La FAQ du 14 septembre précise que les serveurs ont des progressions indépendantes. Sur console, la liaison à un Aniimo Pass existant doit se faire dans la fenêtre de première connexion. Ne transposez pas à la console l'option de liaison ultérieure décrite pour les comptes bêta Steam."
        ],
        [
          "Installation bloquée",
          "Utilisez les outils de réparation officiels. La FAQ PC indique qu'une vérification des ressources à 94 % n'est pas à elle seule une preuve de blocage. Vérifiez l'espace et l'activité du disque, sans désactiver les protections ni télécharger un client modifié."
        ]
      ]
    ],
    "aniimo-site-officiel": [
      "Site officiel d'Aniimo : reconnaître la bonne destination",
      "Aniimo.games est un guide indépendant. Pour un téléchargement, une connexion ou une récompense, commencez par le site Aniimo officiel et les destinations qu'il référence.",
      [
        [
          "Actualités et campagnes",
          "Le site aniimo.com publie les annonces. Ouvrez les règles originales pour connaître la période, le serveur, les conditions et le mode de livraison. Une capture recopiée peut omettre une date limite ou provenir d'une campagne terminée."
        ],
        [
          "Wiki et fiches de créatures",
          "Le Wiki officiel sert aux noms, formes et descriptions publiées. Une description de compétence ne prouve pas un lieu de capture précis ni un classement de puissance. Comparez la forme et les conditions de la compétence avant de choisir un membre d'équipe."
        ],
        [
          "Boutiques et assistance",
          "Utilisez les liens du site officiel pour rejoindre Steam, Epic Games Store, PlayStation, Xbox, App Store ou Google Play. Le support support_en@aniimo.com est publié dans la FAQ PC et consoles ; notre adresse éditoriale sert aux corrections de ce guide."
        ],
        [
          "Liens suspects",
          "Un logo, le mot officiel ou une promesse de cadeau ne suffit pas. Ne saisissez pas de mot de passe ou de code de récupération sur une page tierce. Un guide indépendant ne peut pas récupérer votre personnage ni attribuer une récompense."
        ]
      ]
    ],
    "aniimo-jeu": [
      "Aniimo : créatures, exploration et choix de plateforme",
      "Aniimo associe exploration et créatures de compagnie. Pour préparer votre partie, distinguez les descriptions officielles des systèmes, les règles des campagnes et les performances réellement mesurées.",
      [
        [
          "Choisir une créature",
          "Consultez la forme exacte, les éléments, le rôle et les conditions de compétence dans la base sourcée. Deux formes portant le même nom ne doivent pas être considérées comme interchangeables. Une description officielle ne constitue pas un classement de combat testé."
        ],
        [
          "Explorer avec Twine",
          "Twine permet de s'associer à une créature pour des actions d'exploration ou de combat. Le besoin dépend de la capacité et du terrain. Les guides de régions servent à planifier une exploration ; ils ne garantissent pas un point de capture ni une apparition à une heure précise."
        ],
        [
          "Choisir la plateforme",
          "Les chemins officiels couvrent PC, PS5, Xbox, iOS et Android. Vérifiez la boutique avec votre appareil et votre pays. Une version PC ne prouve ni une validation Steam Deck ni un niveau de performance sur votre machine."
        ],
        [
          "Reprendre sa progression",
          "La FAQ officielle exige le même compte et le même serveur pour partager la progression entre plateformes. Les serveurs restent indépendants. Avant une première connexion console, lisez la fenêtre de liaison à votre Aniimo Pass existant."
        ]
      ]
    ]
  },
  "de": {
    "aniimo-codes": [
      "Aniimo-Codes: Prüfung, Einlösung und fehlende Belohnungen",
      "In unseren bis zum 30. November 2026 geprüften Unterlagen ist keine Code-Zeichenfolge zur Veröffentlichung bestätigt. Das beschreibt unseren Nachweisstand und bedeutet nicht, dass anderswo keine Codes existieren.",
      [
        [
          "Originalquelle prüfen",
          "Öffne die ursprüngliche Ankündigung auf der offiziellen Website oder einem dort verlinkten Konto. Prüfe Schreibweise, Frist samt Zeitzone, Server, Plattform und Kontobedingungen. Ein alter Beta-Zugangsschlüssel ist kein Beleg für eine Belohnung im aktuellen Spiel."
        ],
        [
          "Code eingeben",
          "Befolge die Anleitung der jeweiligen Aktion und die in deinem aktuellen Client sichtbare Option. Einen universellen Menüpfad haben wir nicht unabhängig bestätigt. Gib kein Passwort auf fremden Einlöseseiten ein und installiere keine Dateien für ein Geschenk."
        ],
        [
          "Fehler unterscheiden",
          "Sichere die genaue Fehlermeldung, die Ankündigung und den Zeitpunkt. Tippfehler, abgelaufene Fristen, fehlende Berechtigung und ausstehende Postzustellung brauchen unterschiedliche Prüfungen. Vorregistrierung und Konsolenkäufe haben eigene Regeln und benötigen nicht automatisch einen Code."
        ],
        [
          "Hilfe anfordern",
          "Die offizielle PC-/Konsolen-FAQ nennt support_en@aniimo.com. Nenne Aktion, Plattform und Server, aber keine Passwörter oder Wiederherstellungscodes. Diese unabhängige Website kann keine Spielkonten öffnen oder Gegenstände verteilen."
        ]
      ]
    ],
    "wann-kommt-aniimo": [
      "Wann erschien Aniimo? PC, Konsolen und Mobile",
      "Aniimo erschien am 16. September 2026 für PC und Konsolen und am 23. September 2026 für iOS und Android. Diese historischen Startdaten garantieren keine Verfügbarkeit in jedem Land oder auf jedem Gerät.",
      [
        [
          "Passenden Store wählen",
          "Nutze Steam oder Epic Games Store am PC, die offiziellen PS5- und Xbox-Angebote auf Konsolen sowie App Store oder Google Play auf Mobilgeräten. Prüfe das Angebot mit dem Store-Konto und Gerät, mit denen du spielen möchtest."
        ],
        [
          "Alte Termine einordnen",
          "Ein vergangener Betatest und eine Vorregistrierungsaktion sind nicht mit dem Zugang zum veröffentlichten Spiel gleichzusetzen. Eine Saisonreservierung folgt ihren eigenen Teilnahme- und Zustellregeln und ändert das ursprüngliche Veröffentlichungsdatum nicht."
        ],
        [
          "Bestehenden Charakter behalten",
          "Die offizielle FAQ beschreibt plattformübergreifenden Fortschritt mit demselben Konto auf demselben Server. Verschiedene Server bleiben unabhängig. Auf Konsolen muss die Verknüpfung mit einem bestehenden Aniimo Pass im ersten Anmeldefenster geprüft werden."
        ],
        [
          "Fehlender Download",
          "Notiere Store-Land, Gerät, Systemversion und genaue Meldung. Ein vergangenes Startdatum beweist keine Gerätekompatibilität. Verwende keine APK-Spiegel, veränderten Clients oder gekauften Konten als Ersatz."
        ]
      ]
    ],
    "aniimo-herunterladen": [
      "Aniimo herunterladen: Store, Konto und Installation",
      "Wähle den offiziellen Store für dein Gerät. Prüfe vor dem ersten Start auf einer weiteren Plattform das Konto und den Server deines bestehenden Charakters.",
      [
        [
          "PC und Konsolen",
          "Steam und Epic Games Store sind offizielle PC-Wege. Verwende auf Konsolen das PS5- oder Xbox-Angebot. Starte bei der offiziellen Aniimo-Website, statt einen Installer nur wegen des Spielnamens in einem Suchtreffer als echt einzustufen."
        ],
        [
          "iOS und Android",
          "Öffne App Store oder Google Play mit dem vorgesehenen Store-Konto auf deinem Gerät. Prüfe Land, Kompatibilität und Speicherbedarf. Eine fehlende Store-Seite, ein Installationsfehler und ein fehlgeschlagener Login sind getrennte Probleme."
        ],
        [
          "Konto vor Installation planen",
          "Laut offizieller FAQ vom 14. September ist die Verknüpfung eines bestehenden Aniimo Pass auf Konsole nur beim ersten Login vorgesehen. Die spätere Email-Link-Option für Steam-Betakonten ist eine gesonderte Regel und darf nicht auf Konsolen übertragen werden."
        ],
        [
          "Update hängt scheinbar",
          "Nutze offizielle Reparaturwerkzeuge. Die PC-FAQ erklärt, dass eine Ressourcenprüfung bei 94 Prozent nicht allein einen Stillstand beweist. Prüfe freien Speicher und Datenträgeraktivität. Deaktiviere keine Schutzsoftware und verwende keinen veränderten Client."
        ]
      ]
    ],
    "aniimo-offizielle-website": [
      "Offizielle Aniimo-Website: Nachrichten, Wiki und Support",
      "Aniimo.games ist ein unabhängiger Guide. Für Downloads, Konten und Belohnungen solltest du bei der offiziellen Aniimo-Website und ihren verlinkten Diensten beginnen.",
      [
        [
          "Ankündigungen",
          "Auf aniimo.com findest du offizielle Nachrichten und Aktionsregeln. Prüfe Teilnahmezeitraum, Server, Berechtigung und Zustellweg im Original. Ein kopierter Screenshot kann eine Frist auslassen oder zu einer beendeten Aktion gehören."
        ],
        [
          "Kreaturen im Wiki",
          "Das offizielle Wiki liefert veröffentlichte Namen, Formen und Beschreibungen. Eine Fähigkeit erklärt noch keinen garantierten Fangort und keine getestete Rangliste. Vergleiche die genaue Form und die Bedingungen der Fähigkeit, bevor du ein Team zusammenstellst."
        ],
        [
          "Stores und Hilfe",
          "Folge den offiziellen Links zu Steam, Epic Games Store, PlayStation, Xbox, App Store oder Google Play. Die offizielle PC-/Konsolen-FAQ nennt support_en@aniimo.com. Unsere redaktionelle Kontaktadresse ist für Korrekturen dieser Website gedacht, nicht für Kontowiederherstellung."
        ],
        [
          "Verdächtige Angebote",
          "Ein Logo oder das Wort offiziell beweist keine Echtheit. Gib Passwörter und Wiederherstellungscodes nicht auf fremden Seiten ein. Ein unabhängiger Guide kann keine Charaktere wiederherstellen oder Gegenstände auf ein Spielkonto buchen."
        ]
      ]
    ],
    "aniimo-spiel": [
      "Aniimo: Kreaturen, Erkundung und Plattformwahl",
      "Aniimo verbindet Erkundung mit Kreaturenbegleitern. Unterscheide veröffentlichte Systembeschreibungen, Bedingungen einer Aktion und tatsächlich gemessene Spielergebnisse, wenn du deine nächsten Schritte planst.",
      [
        [
          "Kreatur auswählen",
          "Vergleiche die genaue Form, Elemente, Rolle und Bedingungen ihrer Fähigkeit in der quellenbasierten Datenbank. Unterschiedliche Formen desselben Namens sind nicht automatisch austauschbar. Ein offizieller Fähigkeitstext ist keine getestete Kampfrangliste."
        ],
        [
          "Mit Twine erkunden",
          "Twine verbindet dich mit einer Kreatur für Erkundungs- oder Kampfaktionen. Welche Fähigkeit hilft, hängt von Gelände und Aufgabe ab. Regionsguides dienen der Routenplanung und garantieren keinen festen Fangpunkt oder eine genaue Erscheinungszeit."
        ],
        [
          "Plattform prüfen",
          "Offizielle Wege bestehen für PC, PS5, Xbox, iOS und Android. Prüfe das Store-Angebot mit deinem Gerät und Land. Eine PC-Version beweist weder Steam-Deck-Verifizierung noch eine bestimmte Leistung auf deiner Hardware."
        ],
        [
          "Fortschritt übertragen",
          "Die offizielle FAQ verlangt dasselbe Konto auf demselben Server für gemeinsamen Fortschritt zwischen Plattformen. Server bleiben unabhängig. Lies vor der ersten Konsolenanmeldung den Dialog zur Verknüpfung eines vorhandenen Aniimo Pass."
        ]
      ]
    ],
    "aniimo-controller-support": [
      "Aniimo mit Controller: Eingaben getrennt prüfen",
      "Eine bestätigte Plattform bedeutet nicht automatisch, dass jedes Eingabegerät und jedes Menü gleich funktioniert. Wir veröffentlichen hier keine unabhängig gemessene Controller- oder Steam-Deck-Zertifizierung.",
      [
        [
          "PC-Controller",
          "Prüfe im aktuellen offiziellen Store-Angebot die Eingabehinweise. Ein erkanntes Gamepad am Titelbildschirm beweist nicht, dass Menüs, Texteingabe, Kamera und Kampf vollständig bedienbar sind. Notiere Client-Version, Controller-Modell und Verbindungstyp."
        ],
        [
          "Konsole",
          "PS5 und Xbox sind offizielle Plattformwege. Bevor du Eingaben untersuchst, prüfe bei einem bestehenden Charakter Aniimo Pass und Server. Die FAQ beschreibt die Verknüpfung eines vorhandenen Kontos auf Konsole als Entscheidung beim ersten Login."
        ],
        [
          "Mobile und Steam Deck",
          "Untersuche Touch-Eingabe, Bluetooth-Controller und Deck-Layout getrennt. Ein PC-Controller-Bericht ist kein Beleg für ein bestimmtes Smartphone. Beim Deck gehören Textlesbarkeit und alle Menüs ebenso zum Test wie die Steuerung im Kampf."
        ],
        [
          "Nützlicher Fehlerbericht",
          "Beschreibe ein reproduzierbares Menü oder eine Aktion, das erwartete Verhalten, die tatsächliche Reaktion und deine Systemversion. Verwende offizielle Clients und Supportwege. Fremde Konfigurationsdateien oder modifizierte Installer sind keine verifizierte Fehlerbehebung."
        ]
      ]
    ]
  }
};
const decemberDateUpdates = {
 'aniimo-date-de-sortie': [
  ['Saison 2 : mise à jour le 10 décembre, pas un nouveau lancement', 'La présentation officielle du 3 décembre annonce Echoes of the Singing Sea après la maintenance du 10 décembre, sans heure exacte de fin confirmée ici. Prismana Frostwingel figure dans Companion Handbook et Prismana Malevsera dans Season Achievement du 10 décembre au 20 janvier. Ces périodes sont encore futures au moment de cette vérification. Aucun palier précis ni taux d’obtention n’est établi par cette présentation.'],
  ['Conchkid et Tempestra ouvrent le 18 décembre', 'Conchkid est annoncé dans Starfrost Wishes du 18 décembre au 20 janvier. Tempestra figure dans Legendary Journey du 18 décembre au 3 mars. Le début de la saison ne rend donc pas automatiquement toutes les récompenses disponibles. Ces canaux ne prouvent ni une évolution entre espèces ni un lieu de capture sauvage.'],
  ['À réclamer avant le changement de saison', 'La saison 1 se termine le 9 décembre à 23:00 UTC+0 / 19:00 UTC−4, soit le 10 décembre à 07:00 UTC+8. Egg Heist ferme trente minutes plus tôt. Réclamez manuellement Holo-Battle Sim et vérifiez les pièces jointes des courriers qui expirent ; Interlink suit une règle distincte d’envoi par courrier. Vérifiez votre serveur avant de convertir l’heure.']
 ],
 'wann-kommt-aniimo': [
  ['Season 2 am 10. Dezember: Update statt erneutem Spielstart', 'Die offizielle Vorschau vom 3. Dezember kündigt Echoes of the Singing Sea für den 10. Dezember nach der Wartung an. Eine genaue Endzeit der Wartung ist hier nicht bestätigt. Prismana Frostwingel ist für Companion Handbook und Prismana Malevsera für Season Achievement vom 10. Dezember bis 20. Januar aufgeführt. Das sind zum Prüfdatum zukünftige Zeiträume; genaue Belohnungsstufen und Chancen fehlen.'],
  ['Conchkid und Tempestra starten später', 'Conchkid ist für Starfrost Wishes vom 18. Dezember bis 20. Januar angekündigt, Tempestra für Legendary Journey vom 18. Dezember bis 3. März. Der Saisonbeginn öffnet nicht automatisch jede Belohnung. Die genannten Bezugswege sind keine bestätigten Entwicklungsrezepte oder Fangkoordinaten.'],
  ['Vor dem Wechsel die richtigen Belohnungen abholen', 'Season 1 endet am 9. Dezember um 23:00 UTC+0 / 19:00 UTC−4 beziehungsweise am 10. Dezember um 07:00 UTC+8: derselbe Zeitpunkt. Egg Heist schließt dreißig Minuten früher. Holo-Battle Sim muss manuell abgeholt werden; prüfe auch ablaufende Postanhänge. Für Interlink gilt eine eigene Postregel. Prüfe vor einer lokalen Zeitumrechnung deinen Server.']
 ]
};
export function applyLocalizedPublicationReview(topic) {
 const record = revisions[topic.locale]?.[topic.slug];
 if (!record) return;
 const [title, intro, points] = record;
 const fr = topic.locale === 'fr';
 Object.assign(topic, { title, intro, description: intro, points, faq: [[({
    'aniimo-codes': fr ? 'Y a-t-il des codes vérifiés ici ?' : 'Sind hier bestätigte Codes veröffentlicht?',
    'aniimo-date-de-sortie': "Quand Aniimo est-il sorti ?",
    'wann-kommt-aniimo': 'Wann erschien Aniimo?',
    'aniimo-telecharger': 'Où commencer le téléchargement sur PC ou console ?',
    'aniimo-herunterladen': 'Wo beginnt der offizielle PC- oder Konsolendownload?',
    'aniimo-site-officiel': 'Où trouver les règles originales des campagnes ?',
    'aniimo-offizielle-website': 'Wo stehen die ursprünglichen Aktionsregeln?',
    'aniimo-jeu': 'Que vérifier avant de choisir une créature ?',
    'aniimo-spiel': 'Was sollte ich vor der Auswahl einer Kreatur prüfen?',
    'aniimo-controller-support': 'Beweist ein erkanntes Gamepad vollständige Bedienbarkeit?',
   })[topic.slug], /codes|date-de-sortie|wann-kommt/.test(topic.slug) ? intro : points[0][1]]], playerWorkflow: true,
   checked: '2026-11-30', updated: '2026-11-30', source: officialLinks.pcConsoleSupport,
   sourceType: fr ? 'Sources officielles et explication éditoriale' : 'Offizielle Quellen und redaktionelle Einordnung',
   links: [
    [fr ? 'Site officiel' : 'Offizielle Website', officialLinks.website, fr ? 'Annonces et liens de plateforme.' : 'Nachrichten und Plattformlinks.'],
    [fr ? 'FAQ officielle PC et consoles' : 'Offizielle PC- und Konsolen-FAQ', officialLinks.pcConsoleSupport, fr ? 'Publié le 14 septembre 2026 ; consulté le 30 novembre.' : 'Veröffentlicht am 14. September 2026; geprüft am 30. November.'],
    [fr ? 'Annonce du lancement' : 'Startankündigung', officialLinks.liveLaunch, fr ? 'Dates historiques du lancement PC, consoles et mobile.' : 'Historische Startdaten für PC, Konsolen und Mobile.'],
   ]
 });
 if (decemberDateUpdates[topic.slug]) {
  topic.points = [...decemberDateUpdates[topic.slug], ...topic.points];
  topic.updated = '2026-12-03';
  topic.links.unshift([fr ? 'Présentation officielle du 3 décembre' : 'Offizielle Vorschau vom 3. Dezember', 'https://www.aniimo.com/newslist/detail/100372'], [fr ? 'Fin de saison · actualisation du 3 décembre' : 'Saisonabschluss · aktualisiert am 3. Dezember', 'https://www.aniimo.com/newslist/detail/100359']);
 }

}
