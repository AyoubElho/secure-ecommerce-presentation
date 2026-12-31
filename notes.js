const oralContent = {
  accueil: [
    "Développé une boutique fictive dotée d’une API REST.",
    "Le projet sert de terrain pour étudier la sécurité des comptes, commandes et du stock.",
    "Annoncer le fil de la soutenance, du développement à la validation ASVS."
  ],
  contexte: [
    "Défini trois objectifs sur les données privées, les droits et les règles métier.",
    "Un catalogue public et une commande privée imposent des règles différentes.",
    "L’audit relie chaque défaut confirmé à une correction et à une preuve."
  ],
  boutique: [
    "Montré la liste des produits et les filtres du catalogue.",
    "Le catalogue doit rester disponible pour les visiteurs.",
    "La consultation est publique. L’API réserve la gestion des produits à ADMIN."
  ],
  "panier-demo": [
    "Montré l’ajout de produits, les quantités et le total avant commande.",
    "Le panier appartient au compte connecté et les valeurs de la commande doivent rester fiables.",
    "L’API vérifie le propriétaire, contrôle les quantités et calcule le total avec les prix en base."
  ],
  "compte-demo": [
    "Montré le profil et l’accès aux commandes du compte connecté.",
    "Les informations du compte et les commandes contiennent des données privées.",
    "Le serveur vérifie l’identité et les droits avant de retourner les données."
  ],
  architecture: [
    "Déployé React, Spring Boot et PostgreSQL, avec Spring Security sur l’API.",
    "Suivre une commande. React envoie seulement l’adresse et le JWT, jamais le prix. L’entrée de l’API vérifie la signature et relit le rôle en base. Le contrôleur refuse tout champ inconnu. Le service vérifie le propriétaire, verrouille le stock et calcule le total. PostgreSQL enregistre tout dans une seule transaction.",
    "Le navigateur n’est jamais cru, le serveur vérifie et recalcule tout. La base est accessible sur le réseau interne, sans port publié."
  ],
  stride: [
    "Classé 16 menaces potentielles selon les six familles STRIDE : Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.",
    "La méthode guide le choix des contrôles avant les tests. Une menace décrit ce qui pourrait arriver, ce n’est pas une faille trouvée. Actifs sensibles : identifiants, jetons, commandes, prix et stock. Surfaces : formulaires, panier et routes REST publiques, privées et ADMIN.",
    "Choisir une menace par famille et la raconter. Exemple IDOR : Bob change le numéro dans l’adresse pour lire la commande d’Alice. L’API cherche la commande par numéro et par propriétaire, et répond 404 pour ne pas révéler qu’elle existe."
  ],
  priorites: [
    "Donné à chaque menace une vraisemblance et un impact de 1 à 3. Le score est leur produit, calculé sans les protections.",
    "Une vraisemblance de 3 veut dire sans compte et immédiatement, 2 avec un compte USER, 1 avec un accès rare. Un impact de 3 touche toute l’application. Le jeton falsifié obtient 3 × 3 = 9. La priorité est haute à partir de 6.",
    "9 menaces hautes, 6 moyennes et 1 basse. Après les protections, le risque restant est moyen pour quatre d’entre elles et faible pour les autres. La survente, classée moyenne, s’est révélée réelle pendant l’audit."
  ],
  methodologie: [
    "Combiné l’audit manuel, l’analyse dynamique, l’analyse statique et les tests du contrat.",
    "Chaque outil observe une partie différente du comportement de l’application.",
    "Le groupe a documenté 9 scénarios et 57 contrôles, puis a mesuré les corrections."
  ],
  burp: [
    "Observé les réponses de l’API dans Burp Suite. La capture montre le résultat 404 enregistré.",
    "Les codes permettent d’établir quels accès le serveur autorise.",
    "Le contrôle manuel archivé concerne la version finale. Le propriétaire obtient 200 et les cinq cas non autorisés obtiennent les refus attendus. Burp ne détecte aucun des quatre défauts confirmés."
  ],
  zap: [
    "Analysé le serveur en fonctionnement avec OWASP ZAP. Les rapports distinguent les passes.",
    "Une alerte signale un comportement à examiner. La vérification du panier explique le faux positif SQL.",
    "La passe 1 contribue à identifier VULN-02 et VULN-04. Après correction, la passe 3 rapporte zéro alerte de gravité faible ou supérieure. La passe 4 a détecté un HTTP 500 de concurrence, corrigé puis testé séparément."
  ],
  semgrep: [
    "Appliqué les règles d’analyse statique aux fichiers du backend, du frontend et de l’infrastructure.",
    "Les règles identifient des motifs à examiner dans leur contexte.",
    "La passe 1 et le dernier scan signalent zéro résultat. La dernière analyse applique 315 règles sur 101 fichiers. Aucun des quatre défauts confirmés ne vient de Semgrep. Le chiffre décrit la couverture de cette exécution."
  ],
  schemathesis: [
    "Comparé les réponses à OpenAPI. La passe 1 révèle les erreurs serveur avec ZAP. La passe 2 signale l’acceptation de caractères Unicode de contrôle. Le graphique suit les écarts par profil.",
    "Un écart indique une différence avec le contrat. Il faut lire la réponse et la règle métier avant de conclure.",
    "Le journal du 30 décembre confirme 21 opérations sur 21 et 25 cas fonctionnels réussis. Les codes et les réponses ont été comparés à OpenAPI. Cette campagne ne mesure pas la résistance à une attaque. Dans les campagnes historiques, les écarts restants comprennent les quantités non entières, les mots de passe courants refusés et l’ordre des contrôles HTTP."
  ],
  vulnerabilites: [
    "Présenté les quatre défauts du rapport initial avec leur catégorie OWASP, leur gravité et leur correction.",
    "La catégorie décrit la nature du défaut. La gravité indique son importance dans le périmètre du projet.",
    "La survente et la gestion des requêtes mal formées sont classées moyennes. Les défauts Unicode et d’isolation sont classés bas. Schemathesis a découvert le défaut Unicode en passe 2. Après correction, les 1 365 essais de caractères de contrôle sont refusés et les 28 témoins valides sont acceptés."
  ],
  corrections: [
    "Ajouté un verrou pessimiste à la lecture du stock effectuée dans la transaction.",
    "Avant, les produits étaient chargés avant la prise du verrou. Même si B attendait le verrou, Hibernate pouvait réutiliser le stock de 6 déjà chargé. Après correction, la première lecture se fait sous verrou, ce qui force B à lire le stock à jour de 2.",
    "La seconde relit un stock de deux unités et reçoit HTTP 409. Ailleurs, le serveur normalise les erreurs 400, filtre les caractères dangereux et ajoute CORP et COEP."
  ],
  validation: [
    "Comparé les résultats avant et après pour chaque défaut avec les preuves ciblées du dépôt.",
    "Une série de résultats mesure le comportement précis qui posait problème.",
    "Survente : 30 séries avec survente sur 30 avant, zéro sur 30 après. Panier : sur 1 200 séries par version, les erreurs 500 passent de 711 à zéro, avec 617 réponses 409 après correction. Les 18 tests JUnit réussis figurent dans le journal archivé ; les 20 réussis sont documentés par le README après les ajouts. "
  ],
  asvs: [
    "Comparé 28 exigences de la matrice ASVS 5.0.0 aux protections et aux preuves du projet.",
    "La matrice mesure la conformité des exigences sélectionnées. Les tests ciblés complètent ces preuves.",
    "24 exigences sur 28 sont conformes, soit 85,7 %. Les quatre écarts concernent TLS, HSTS, le second facteur et les adresses déjà inscrites."
  ],
  conclusion: [
    "Relié les menaces, les constats, les corrections et leurs preuves.",
    "Le périmètre est local. Le stockage du jeton et les compteurs en mémoire restent des risques à traiter selon le contexte de déploiement.",
    "Conclure sur les protections vérifiées et préparer l’explication de sa contribution réelle."
  ]
};

const chapterNotes = Object.fromEntries(
  Object.entries(oralContent).map(([id, content]) => [
    id,
    ["Qu’avons-nous fait ?", "Pourquoi ?", "Quel résultat ?"].map((label, index) => [label, content[index]])
  ])
);
