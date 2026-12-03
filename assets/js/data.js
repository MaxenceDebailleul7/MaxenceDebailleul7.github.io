/* =====================================================================
   DONNÉES DU PORTFOLIO — Maxence Debailleul
   ---------------------------------------------------------------------
   Tout le contenu des pages « compétences » vient de ce fichier.
   Pour mettre à jour le portfolio, il suffit de modifier ce fichier :
   les pages, les compteurs et la page d'accueil se mettent à jour seuls.

   ▸ anneeEnCours : l'année de BUT en cours (1, 2 ou 3).
       - années < anneeEnCours  → affichées « Validée »
       - année  = anneeEnCours  → affichée  « En cours »
       - années > anneeEnCours  → affichées « À venir »

   ▸ Pour documenter un apprentissage critique (AC), compléter :
       reflexif: {
         fait:        "Ce que j'ai fait",
         pourquoi:    "Pourquoi je l'ai fait",
         comment:     "Comment je l'ai fait",
         difficultes: "Mes difficultés",
         appris:      "Ce que j'en ai appris",
         autrement:   "Ce que je ferais autrement"
       },
       traces: [
         { type: "pdf", fichier: "assets/traces/AC21.01_CR_TP_OSPF.pdf",
           categorie: "Compte-rendu TP R3.01", titre: "Routage dynamique OSPF" },
         { type: "img", fichier: "assets/traces/AC21.01_topologie.png",
           categorie: "Capture", titre: "Topologie du réseau" }
       ]

   Les intitulés des AC sont ceux du Programme National du BUT R&T (2022),
   parcours Réseaux Opérateurs et Multimédia (ROM).
   ===================================================================== */

window.PORTFOLIO = {
  anneeEnCours: 2,

  competences: [
    {
      id: "administrer",
      page: "Administrer-details.html",
      nom: "Administrer",
      titre: "Administrer les réseaux et l’Internet",
      icone: "bi-hdd-network",
      couleur: "admin",
      resume: "Gérer et maintenir des infrastructures réseau en garantissant leur disponibilité, leurs performances et leur sécurité : configuration, supervision et dépannage des équipements.",
      composantes: [
        "En choisissant les solutions et technologies réseaux adaptées",
        "En respectant les principes fondamentaux de la sécurité informatique",
        "En utilisant une approche rigoureuse pour la résolution des dysfonctionnements",
        "En respectant les règles métiers",
        "En assurant une veille technologique",
      ],
      situations: [
        "Conception et administration de l’infrastructure du réseau informatique d’une entreprise",
        "Installation et administration des services réseau informatique d’une entreprise",
        "Déploiement et administration des solutions fixes pour les clients d’un opérateur de télécommunication",
      ],
      niveaux: [
        {
          annee: 1,
          niveau: 1,
          intitule: "Assister l’administrateur du réseau",
          acs: [
            {
              code: "AC11.01",
              titre: "Maîtriser les lois fondamentales de l’électricité afin d’intervenir sur des équipements de réseaux et télécommunications",
              reflexif: {
                fait: "J’ai appris les bases de l’électricité : comment fonctionne le courant, comment mesurer une tension ou une résistance avec des appareils de mesure, et comment analyser de petits circuits électriques.",
                pourquoi: "Tous les équipements informatiques fonctionnent grâce à l’électricité. Comprendre ces bases permet d’intervenir dessus sans risque et de comprendre pourquoi un appareil ne s’allume plus.",
                comment: "En cours et en TP avec le module R1.04, en manipulant des appareils de mesure et en réalisant des petits montages électriques pour vérifier les formules vues en cours.",
                difficultes: "Lire correctement les appareils de mesure et comprendre pourquoi les résultats ne correspondaient pas toujours aux calculs théoriques m’a demandé plusieurs essais.",
                appris: "J’ai compris le lien entre les grandeurs électriques et le fonctionnement concret d’un équipement, ce qui me sera utile pour diagnostiquer une panne d’alimentation.",
                autrement: "Je prendrais plus de temps à bien lire les schémas avant de brancher quoi que ce soit, pour éviter les erreurs de câblage.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC11.01_cours_electricite_R104.pdf", categorie: "Cours R104", titre: "Lois fondamentales de l’électricité" },
              ],
            },
            {
              code: "AC11.02",
              titre: "Comprendre l’architecture et les fondements des systèmes numériques, les principes du codage de l’information, des communications et de l’Internet",
              reflexif: {
                fait: "J’ai découvert comment les ordinateurs communiquent entre eux : comment l’information est transformée en 0 et en 1, comment les données voyagent d’un appareil à un autre, et quels sont les protocoles qui organisent ces échanges.",
                pourquoi: "Pour travailler dans les réseaux, il faut d’abord comprendre comment fonctionne Internet et les réseaux d’entreprise. C’est la base sur laquelle tout le reste s’appuie.",
                comment: "Via les modules R1.02 et R1.06, avec des exercices de conversion de nombres (binaire, hexadécimal) et des analyses de communications réseau avec le logiciel Wireshark.",
                difficultes: "Comprendre les différentes couches qui composent une communication réseau (le modèle OSI) et savoir à quelle couche appartient chaque protocole a nécessité beaucoup de révisions.",
                appris: "J’ai une vision globale du chemin parcouru par une donnée : depuis l’application sur l’écran jusqu’au câble physique, en passant par tous les intermédiaires.",
                autrement: "Je ferais plus d’analyses concrètes dès le début avec Wireshark pour relier la théorie à ce qu’on voit vraiment sur le réseau.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC11.02_TD_R102_cablage_protocoles.pdf", categorie: "TD R102", titre: "Câblage et protocoles réseau" },
              ],
            },
            {
              code: "AC11.03",
              titre: "Configurer les fonctions de base du réseau local",
              reflexif: {
                fait: "J’ai configuré des équipements réseau (switchs et routeurs Cisco) pour faire communiquer des ordinateurs entre eux. J’ai tapé des commandes pour leur donner des adresses, créer des réseaux séparés et définir les chemins que les données doivent emprunter.",
                pourquoi: "Dans une entreprise, quelqu’un doit configurer tous les équipements réseau pour que les employés puissent se connecter. C’est exactement le cœur du métier d’administrateur réseau.",
                comment: "En TP avec les modules R1.03 et R2.01, sur un logiciel de simulation (Cisco Packet Tracer) qui permet de reproduire un réseau d’entreprise sans matériel réel.",
                difficultes: "Les commandes à taper sont très précises : une seule erreur et ça ne fonctionne pas. J’ai dû apprendre à bien vérifier ma configuration après chaque étape.",
                appris: "J’ai développé une méthode rigoureuse : tester après chaque modification et sauvegarder la configuration pour ne pas tout perdre en cas de redémarrage.",
                autrement: "Je dessinerais toujours le schéma du réseau avec les adresses avant de commencer à configurer, pour avoir une vue d’ensemble claire.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC11.03_CR_TP_R201_switchs_routeurs.pdf", categorie: "Compte-rendu TP R201", titre: "Switchs et routeurs Cisco" },
                { type: "img", fichier: "assets/traces/AC11.03_topologie_packet_tracer.png", categorie: "Capture", titre: "Topologie Packet Tracer" },
              ],
            },
            {
              code: "AC11.04",
              titre: "Maîtriser les rôles et les principes fondamentaux des systèmes d’exploitation afin d’interagir avec ceux-ci pour la configuration et l’administration des réseaux et services fournis",
              reflexif: {
                fait: "J’ai pris en main Linux (Ubuntu) en ligne de commande via VirtualBox : installation depuis ISO, gestion des fichiers et permissions, configuration réseau, installation de services, et administration de machines virtuelles (snapshots, disques VDI, dossiers partagés).",
                pourquoi: "La grande majorité des serveurs et équipements réseau tournent sous Linux. Maîtriser la ligne de commande Linux est indispensable pour administrer une infrastructure professionnelle.",
                comment: "Via les TPs R1.08 (Base des systèmes d’exploitation) et R2.02 (Administration système et virtualisation) : installation Ubuntu dans VirtualBox, commandes bash, gestion des permissions chmod/chown, configuration du proxy IUT, et redimensionnement de disques avec GParted.",
                difficultes: "Venir d’un environnement Windows et devoir tout faire en ligne de commande sans interface graphique a été déroutant au début.",
                appris: "J’ai acquis une autonomie réelle en ligne de commande Linux et compris le fonctionnement des VMs (disques dynamiques, snapshots), ce qui est directement applicable en administration système.",
                autrement: "Je noterais toutes les commandes utilisées au fur et à mesure pour constituer un guide personnel réutilisable.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC11.04_CR_TP_VirtualBox_Linux.pdf", categorie: "Compte-rendu TP", titre: "VirtualBox et administration Linux" },
              ],
            },
            {
              code: "AC11.05",
              titre: "Identifier les dysfonctionnements du réseau local et savoir les signaler",
              reflexif: {
                fait: "J’ai appris à trouver l’origine d’une panne réseau : quand deux ordinateurs n’arrivent plus à communiquer, j’ai suivi une méthode étape par étape pour identifier si le problème venait du câble, de la configuration, ou du service concerné.",
                pourquoi: "Dans une entreprise, quand Internet ne fonctionne plus ou qu’un service est inaccessible, quelqu’un doit trouver rapidement d’où vient le problème. Plus on est méthodique, plus on va vite.",
                comment: "En TP avec R1.03 et R2.01, sur des réseaux volontairement en panne dans Cisco Packet Tracer, en utilisant des commandes de diagnostic comme ping et traceroute.",
                difficultes: "Apprendre à ne pas sauter directement à une conclusion et à vérifier chaque hypothèse dans l’ordre demande beaucoup de rigueur.",
                appris: "J’ai développé un réflexe : toujours commencer par vérifier le plus simple (le câble, l’adresse IP) avant de chercher une cause complexe.",
                autrement: "Je noterais chaque panne rencontrée et sa solution pour construire une base de connaissance utile à l’avenir.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC11.05_CR_TP_administration_Windows.pdf", categorie: "Compte-rendu TP", titre: "Administration Windows Server" },
              ],
            },
            {
              code: "AC11.06",
              titre: "Installer un poste client, expliquer la procédure mise en place",
              reflexif: {
                fait: "J’ai installé et configuré un système d’exploitation Linux sur une machine virtuelle en partant de zéro, et j’ai rédigé une procédure pour que n’importe qui puisse reproduire les mêmes étapes.",
                pourquoi: "En entreprise, on installe régulièrement de nouveaux postes ou serveurs. Savoir le faire de façon propre et documentée est une compétence de base.",
                comment: "Via les TPs R1.08 et R2.02 sur VirtualBox, en suivant un processus complet : installation depuis un fichier ISO, configuration du réseau et rédaction d’une procédure pas à pas.",
                difficultes: "Configurer l’accès à Internet depuis la machine virtuelle via le proxy de l’IUT a demandé plusieurs manipulations avant de fonctionner.",
                appris: "J’ai compris l’importance d’une procédure écrite claire : elle permet à quelqu’un d’autre de refaire exactement la même installation sans avoir à demander de l’aide.",
                autrement: "Je préparerais une liste de vérification avant l’installation pour ne rien oublier et gagner du temps.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC11.06_CR_TP_installation_poste_client.pdf", categorie: "Compte-rendu TP", titre: "Installation et configuration poste client" },
              ],
            },
          ],
        },
        {
          annee: 2,
          niveau: 2,
          intitule: "Administrer un réseau",
          acs: [
            {
              code: "AC21.01",
              titre: "Configurer et dépanner le routage dynamique dans un réseau",
              reflexif: {
                fait: "J’ai conçu sur Packet Tracer le réseau d’un campus de plusieurs bâtiments, avec une architecture en 3 niveaux (accès, distribution, cœur) : 8 PC répartis dans les VLAN 10, 20, 50 et 60, des liens trunk, une passerelle redondante avec HSRP et du routage dynamique OSPF, jusqu’à rendre un serveur web accessible depuis tous les postes.",
                pourquoi: "Un réseau d’entreprise doit rester disponible même quand un équipement tombe en panne. Le routage dynamique et la redondance de passerelle sont la base des réseaux de campus qu’un administrateur réseau doit savoir mettre en place et dépanner.",
                comment: "En TP de R3.01 (Réseaux de campus), sur Cisco Packet Tracer, en configurant les switchs et les routeurs en ligne de commande, puis en testant l’accès au serveur web depuis chaque poste. J’ai ensuite regroupé toutes les commandes et les vérifications dans une fiche de synthèse.",
                difficultes: "", // À rédiger
                appris: "", // À rédiger
                autrement: "", // À rédiger
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC21.01_fiche_synthese_R301_campus_QoS_WiFi.pdf", categorie: "Fiche de synthèse R3.01", titre: "Réseau de campus, QoS et WiFi : commandes et vérifications" },
              ],
            },
            {
              code: "AC21.02",
              titre: "Configurer et expliquer une politique simple de QoS et les fonctions de base de la sécurité d’un réseau",
              reflexif: {
                fait: "J’ai mis en place une politique de QoS : marquage du trafic d’un bâtiment en IP Precedence 5 sur un routeur (class-map, policy-map, service-policy), réservation de 20 % de la bande passante pour ce trafic sur le routeur de sortie vers Internet, et marquage du trafic HTTP en DSCP. J’ai aussi sécurisé des réseaux WiFi sur du matériel Cisco réel : une borne autonome C887VAW en WPA2-PSK avec un filtrage par adresses MAC, puis un WiFi centralisé avec un contrôleur Cisco 2504 (un WLAN ouvert et un WLAN en WPA2). Enfin, j’ai capturé des trames 802.11 avec Wireshark en mode monitor pour observer la connexion d’un client.",
                pourquoi: "Sur un réseau partagé, tous les flux n’ont pas la même importance : la QoS permet de garantir de la bande passante au trafic prioritaire. Un réseau sans fil mal protégé est, lui, une porte d’entrée directe sur le réseau de l’entreprise.",
                comment: "En TP de R3.01 : la QoS sur Cisco Packet Tracer, en vérifiant le marquage des paquets en mode simulation ; le WiFi sur les routeurs et le contrôleur de la salle, configurés en console (minicom) puis par l’interface web.",
                difficultes: "", // À rédiger
                appris: "", // À rédiger
                autrement: "", // À rédiger
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC21.01_fiche_synthese_R301_campus_QoS_WiFi.pdf", categorie: "Fiche de synthèse R3.01", titre: "QoS (partie 2) et WiFi autonome / centralisé (parties 3 et 4)" },
              ],
            },
            {
              code: "AC21.03",
              titre: "Déployer des postes clients et des solutions virtualisées adaptées à une situation donnée",
              reflexif: {
                fait: "J’ai créé un domaine Active Directory (adlab.test) : une VM Windows Server 2016 promue contrôleur de domaine avec le rôle DNS, puis deux postes Windows 10 joints au domaine. J’ai exploré l’annuaire (OU, groupes, SID, schéma, requêtes LDAP avec ldp.exe), ajouté un attribut au schéma, et créé des utilisateurs avec PowerShell. J’ai aussi limité à 0 le nombre de machines qu’un simple utilisateur peut joindre au domaine (ms-DS-MachineAccountQuota).",
                pourquoi: "En entreprise, les comptes et les postes sont gérés de façon centralisée : avec Active Directory, un utilisateur peut ouvrir sa session sur n’importe quel poste et l’administrateur gère les droits à un seul endroit.",
                comment: "En TP, sur des machines virtuelles VirtualBox reliées par un réseau interne : Windows Server pour le contrôleur de domaine, Windows 10 pour les postes clients.",
                difficultes: "Au début, le poste client ne joignait pas le contrôleur : les deux VM n’étaient pas sur le même réseau interne dans VirtualBox. Ensuite, le poste ne s’enregistrait pas dans le DNS du domaine, car son suffixe DNS était resté celui de l’image de la fac (univ-artois.fr). Enfin, l’activation d’un compte a été refusée parce que son mot de passe contenait le nom de l’utilisateur, ce que la règle de complexité interdit.",
                appris: "", // À rédiger
                autrement: "", // À rédiger
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC21.03_CR_TP_Active_Directory.pdf", categorie: "Compte-rendu TP", titre: "Active Directory : création du domaine adlab.test" },
              ],
            },
            {
              code: "AC21.04",
              titre: "Déployer des services réseaux avancés",
              reflexif: {
                fait: "J’ai mis en place un service DNS complet avec BIND9 : un serveur DNS cache, une zone directe et une zone inverse pour le domaine monDomaine.lan, et deux sites web Apache (hôtes virtuels) associés à des noms de ce domaine. J’ai ensuite ajouté un service de messagerie au même domaine : enregistrement MX, serveur SMTP Postfix avec stockage en Maildir, serveurs IMAP et POP3 avec Dovecot, puis un client Thunderbird.",
                pourquoi: "Le DNS est un service dont dépendent presque tous les autres : sans lui, les utilisateurs ne peuvent plus joindre les sites ni les serveurs par leur nom. La messagerie, elle, s’appuie directement sur le DNS (enregistrement MX). Ce sont des services incontournables en entreprise comme chez un opérateur.",
                comment: "En TP de R3.03 (Services réseaux avancés), sur des VM Ubuntu. J’ai vérifié le cache et les zones avec dig et nslookup, puis j’ai testé les protocoles de messagerie à la main en telnet (SMTP sur le port 25, IMAP sur le 143, POP3 sur le 110) avant de configurer le client.",
                difficultes: "Postfix utilisait par défaut un mauvais nom d’hôte, que j’ai dû corriger. Le paquet « imap » prévu par le sujet n’existe plus sur les versions récentes d’Ubuntu : je l’ai remplacé par Dovecot. Enfin, Dovecot refusait l’authentification en clair : je l’ai autorisée temporairement pour pouvoir faire les tests en telnet.",
                appris: "", // À rédiger
                autrement: "", // À rédiger
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC21.04_CR_TP2_R303_messagerie.pdf", categorie: "Compte-rendu TP2 R3.03", titre: "Serveur de messagerie : Postfix, Dovecot (IMAP / POP3)" },
              ],
            },
            {
              code: "AC21.05",
              titre: "Identifier les réseaux opérateurs et l’architecture d’Internet",
              reflexif: {
                fait: "J’ai étudié comment les réseaux s’interconnectent sur Internet. Avec BGP, j’ai placé chaque routeur dans son propre système autonome (AS) et observé comment un préfixe se propage d’un AS à l’autre, avec l’AS_PATH qui garde la trace des AS traversés et empêche les boucles. Avec MPLS, j’ai reproduit le cœur de réseau d’un opérateur : routeurs de cœur (P), routeurs de bordure (PE) et routeurs des clients (CE).",
                pourquoi: "Internet n’est pas un seul réseau, mais des milliers de réseaux d’opérateurs reliés entre eux. Pour travailler chez un opérateur, il faut comprendre comment ces réseaux s’échangent leurs routes et comment un opérateur organise son propre réseau.",
                comment: "En TP, sur GNS3 avec des routeurs Cisco : un TP sur BGP (eBGP et iBGP) et un TP sur MPLS, en analysant les tables BGP, les tables de labels et des traceroutes.",
                difficultes: "", // À rédiger
                appris: "", // À rédiger
                autrement: "", // À rédiger
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC24.04_CR_TP1_BGP.pdf", categorie: "Compte-rendu TP1", titre: "Border Gateway Protocol (BGP)" },
                { type: "pdf", fichier: "assets/traces/AC22.03_CR_TP2_MPLS_VPN.pdf", categorie: "Compte-rendu TP2 R3.02", titre: "Backbone MPLS et VPN clients" },
              ],
            },
            {
              code: "AC21.06",
              titre: "Travailler en équipe pour développer ses compétences professionnelles",
              reflexif: null,
              traces: [],
            },
          ],
        },
        {
          annee: 3,
          niveau: 3,
          intitule: "Concevoir un réseau",
          acs: [
            {
              code: "AC31.01",
              titre: "Concevoir un projet de réseau informatique d’une entreprise en intégrant les problématiques de haute disponibilité, de QoS, de sécurité et de supervision",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC31.02",
              titre: "Réaliser la documentation technique de ce projet",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC31.03",
              titre: "Réaliser une maquette de démonstration du projet",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC31.04",
              titre: "Défendre/argumenter un projet",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC31.05",
              titre: "Communiquer avec les acteurs du projet",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC31.06",
              titre: "Gérer le projet et les différentes étapes de sa mise en œuvre en respectant les délais",
              reflexif: null,
              traces: [],
            },
          ],
        },
      ],
    },
    {
      id: "connecter",
      page: "Connect-details.html",
      nom: "Connecter",
      titre: "Connecter les entreprises et les usagers",
      icone: "bi-broadcast",
      couleur: "connect",
      resume: "Concevoir et déployer des solutions d’accès réseau fiables pour les entreprises et les usagers : supports de transmission, technologies filaires et sans fil, téléphonie sur IP.",
      composantes: [
        "En communiquant avec le client et les différents acteurs impliqués, parfois en anglais",
        "En faisant preuve d’une démarche scientifique",
        "En choisissant les solutions et technologies adaptées",
        "En proposant des solutions respectueuses de l’environnement",
      ],
      situations: [
        "Déploiement des supports et systèmes de transmission",
        "Mise en service et administration des équipements d’accès fixe ou mobile d’un opérateur de télécommunications",
        "Déploiement et administration des accès sans fil pour l’entreprise",
        "Déploiement des systèmes de communications",
      ],
      niveaux: [
        {
          annee: 1,
          niveau: 1,
          intitule: "Découvrir les transmissions et la ToIP",
          acs: [
            {
              code: "AC12.01",
              titre: "Mesurer, analyser et commenter les signaux",
              reflexif: {
                fait: "J’ai appris à mesurer et analyser des signaux électriques avec un oscilloscope numérique : lire l’amplitude (la hauteur d’un signal), sa fréquence (sa vitesse), et observer comment il se comporte dans le temps.",
                pourquoi: "Avant de transmettre des informations sur un réseau, il faut comprendre ce qu’est un signal électrique et savoir le mesurer. C’est la base de tout ce qui touche aux transmissions.",
                comment: "En TP avec l’Analog Discovery et le logiciel WaveForms, dans le cadre des modules R1.04, R1.13 et R2.05.",
                difficultes: "Régler l’oscilloscope pour que le signal s’affiche de façon stable m’a demandé plusieurs essais avant de comprendre la logique.",
                appris: "J’ai acquis une méthode pour lire et interpréter un signal, et compris que même une mesure simple peut être faussée si l’appareil est mal réglé.",
                autrement: "Je prendrais des captures d’écran de chaque mesure au fur et à mesure pour garder une trace sans avoir à tout refaire.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC12.01_TP_signaux_transmission.pdf", categorie: "Compte-rendu TP", titre: "Signaux et transmission" },
              ],
            },
            {
              code: "AC12.02",
              titre: "Caractériser des systèmes de transmissions élémentaires et découvrir la modélisation mathématique de leur fonctionnement",
              reflexif: {
                fait: "J’ai étudié comment décomposer mathématiquement un signal : n’importe quel signal peut être vu comme une somme de signaux simples. J’ai vérifié cette théorie en pratique avec un analyseur de spectre.",
                pourquoi: "Comprendre de quoi est composé un signal permet de prévoir comment il va se comporter quand on le fait passer dans un câble ou un filtre, et d’éviter les déformations.",
                comment: "En TP avec l’Analog Discovery et WaveForms dans le cadre de R2.05 et R2.14, en observant les composantes d’un signal et en les comparant aux calculs théoriques.",
                difficultes: "Faire le lien entre les formules mathématiques vues en cours et ce qu’on voit sur l’écran de l’analyseur a demandé beaucoup d’allers-retours entre théorie et pratique.",
                appris: "J’ai compris qu’un signal carré contient plein de fréquences cachées, et c’est pour ça qu’un câble de mauvaise qualité peut le déformer.",
                autrement: "Je rédigerais mes calculs de façon plus propre pendant les TPs pour pouvoir les retrouver facilement lors des révisions.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC12.02_CR_TP_analyse_spectrale_Fourier.pdf", categorie: "Compte-rendu TP", titre: "Analyse spectrale et séries de Fourier" },
              ],
            },
            {
              code: "AC12.03",
              titre: "Déployer des supports de transmission",
              reflexif: {
                fait: "J’ai étudié et manipulé les câbles réseau : les différents types (Cat5e, Cat6, Cat7, fibre optique), leurs caractéristiques, et j’ai fabriqué moi-même des câbles RJ45.",
                pourquoi: "Même à l’ère du Wi-Fi, la grande majorité des réseaux d’entreprise restent câblés. Savoir choisir le bon câble et le fabriquer correctement est une compétence de base.",
                comment: "En TP avec le module R1.05, en utilisant une pince à sertir pour fabriquer des câbles RJ45 et un testeur pour vérifier qu’ils fonctionnent.",
                difficultes: "Respecter l’ordre précis des fils dans le connecteur RJ45 et obtenir un contact propre avec la pince à sertir a demandé plusieurs essais.",
                appris: "J’ai compris que la qualité physique d’un câble a un impact direct sur les performances du réseau, et que tester après le câblage est indispensable.",
                autrement: "Je m’exercerais d’abord sur des chutes de câble avant de réaliser les vrais câbles, pour éviter le gaspillage.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC12.03_fiche_revision_R205_signaux.pdf", categorie: "Fiche de révision", titre: "R205 – Signaux et systèmes" },
              ],
            },
            {
              code: "AC12.04",
              titre: "Connecter les systèmes de ToIP",
              reflexif: {
                fait: "J’ai mis en place un système de téléphonie d’entreprise sur Internet : j’ai configuré un serveur qui gère les appels et enregistré de vrais téléphones IP pour qu’ils puissent s’appeler entre eux.",
                pourquoi: "Les entreprises n’utilisent plus de lignes téléphoniques classiques : les appels passent maintenant par Internet. Un administrateur réseau doit savoir gérer ce type de système.",
                comment: "Via le module R2.04, en installant et configurant le logiciel Asterisk (un standard téléphonique open source) dans une machine virtuelle Linux, puis en enregistrant les téléphones.",
                difficultes: "Les fichiers de configuration d’Asterisk sont très sensibles : une seule erreur de syntaxe empêche tous les téléphones de se connecter, sans message d’erreur clair.",
                appris: "J’ai compris comment fonctionne concrètement un appel téléphonique sur Internet et quel rôle joue le serveur dans l’établissement de la communication.",
                autrement: "Je testerais la configuration avec un seul téléphone avant d’en connecter plusieurs, pour isoler les problèmes dès le départ.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC12.04_CR_CTP_telephonie_Asterisk_SIP.pdf", categorie: "Compte-rendu CTP", titre: "Téléphonie IP – Asterisk / SIP" },
              ],
            },
            {
              code: "AC12.05",
              titre: "Communiquer avec un tiers (client, collaborateur...) et adapter son discours et sa langue à son interlocuteur",
              reflexif: {
                fait: "J’ai travaillé sur ma façon de communiquer : rédiger des comptes rendus techniques clairs, faire des présentations orales, et adapter mon explication selon que je parle à un technicien ou à quelqu’un qui ne connaît pas le domaine.",
                pourquoi: "Savoir expliquer clairement un problème technique est aussi important que de savoir le résoudre. En entreprise, on communique autant avec des collègues techniques qu’avec des utilisateurs ou des managers.",
                comment: "Via le module R1.11 (Communication) et les différentes SAE, en rédigeant des rapports et en faisant des exposés oraux sur nos projets.",
                difficultes: "Trouver le bon niveau de détail selon l’interlocuteur est difficile : trop technique on perd l’autre, pas assez on manque de crédibilité.",
                appris: "J’ai appris à structurer mon discours (contexte, problème, solution) et à utiliser des analogies simples pour expliquer des notions complexes.",
                autrement: "Je demanderais d’emblée à mon interlocuteur ce qu’il connaît du sujet pour adapter mon niveau de langage dès le début.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC12.05_CR_SAE12_routage_inter_VLAN.pdf", categorie: "Compte-rendu SAÉ12", titre: "Routage inter-VLAN" },
                { type: "img", fichier: "assets/traces/AC12.05_capture_docker_compose.png", categorie: "Capture", titre: "Infrastructure Docker Compose" },
              ],
            },
          ],
        },
        {
          annee: 2,
          niveau: 2,
          intitule: "Maîtriser les différentes composantes des solutions de connexion des entreprises et des usagers",
          acs: [
            {
              code: "AC22.01",
              titre: "Déployer et caractériser des systèmes de transmissions complexes",
              reflexif: null, // Masqué en attendant une trace : supprimer cette ligne-ci et décommenter le bloc ci-dessous.
              /* reflexif: {
                fait: "J’ai utilisé une radio logicielle (SDR) ADALM-Pluto pour observer des signaux dans le domaine fréquentiel. J’ai comparé le spectre d’un signal réel, qui donne deux raies symétriques (+10 kHz et −10 kHz), à celui d’un signal complexe formé des voies I et Q, qui n’en donne qu’une seule. J’ai aussi vu que le Pluto déplace le spectre autour de sa fréquence porteuse.",
                pourquoi: "Les transmissions radio modernes (WiFi, 4G, 5G) reposent sur des signaux I/Q : séparer les fréquences positives et négatives double la bande utilisable et permet de coder l’information dans la phase (PSK, QAM).",
                comment: "En TP de R3.05, avec le Pluto relié à un PC, en relevant la position et le niveau des raies et en les reliant à la formule d’Euler.",
                difficultes: "", // À rédiger
                appris: "", // À rédiger
                autrement: "", // À rédiger
              } */
              traces: [],
            },
            {
              code: "AC22.02",
              titre: "Mettre en place un accès distant sécurisé",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC22.03",
              titre: "Mettre en place une connexion multi-site via un réseau opérateur",
              reflexif: {
                fait: "En groupe de 3, nous concevons et sécurisons l’infrastructure réseau d’une entreprise répartie sur deux sites : un siège et une succursale. La maquette est réalisée sur des machines virtuelles. En TP, j’ai aussi mis en place le côté opérateur d’une telle liaison : un backbone MPLS qui transporte les VPN de deux clients (BLUE et RED) entre deux sites, en les gardant isolés grâce aux VRF et à MP-BGP.",
                pourquoi: "Beaucoup d’entreprises ont plusieurs sites qui doivent communiquer de façon fiable et sécurisée. Relier ces sites est typiquement le genre de service qu’un opérateur fournit à ses clients entreprise.",
                comment: "Dans le cadre de la SAÉ 3.03 : après des premiers essais sur Packet Tracer puis sur des VMs en local, nous avons hébergé la maquette sur EVE-NG, dans Google Cloud. Le TP MPLS (R3.02) a été fait sur GNS3 : OSPF et LDP dans le cœur, une VRF par client avec son Route Distinguisher et sa Route Target, puis des pings et des traceroutes pour vérifier que chaque client joint son autre site mais pas l’autre client.",
                difficultes: "Trouver une plateforme sur laquelle les 3 membres du groupe pouvaient travailler ensemble, et qui fonctionnait aussi depuis un Mac, a demandé plusieurs essais.",
                appris: "", // À rédiger
                autrement: "", // À rédiger
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC22.03_CR_TP2_MPLS_VPN.pdf", categorie: "Compte-rendu TP2 R3.02", titre: "Backbone MPLS et VPN clients (VRF, MP-BGP)" },
              ],
            },
            {
              code: "AC22.04",
              titre: "Déployer des réseaux d’accès des opérateurs",
              reflexif: null, // Masqué en attendant une trace : supprimer cette ligne-ci et décommenter le bloc ci-dessous.
              /* reflexif: {
                fait: "En alternance chez Orange comme technicien d’intervention client entreprise, je réalise des installations de fibre optique chez des clients : je raccorde le client au réseau, je contrôle le signal avant la mise en service, puis j’installe et je vérifie le routeur. J’interviens aussi sur les points de mutualisation (PM), notamment pour leur nettoyage. En TP de R3.06, j’ai mesuré en photométrie l’atténuation des éléments d’un réseau PON : fibres de plusieurs kilomètres à 1310 et 1550 nm, coupleur 1 vers 8, circulateur et multiplexeur WDM.",
                pourquoi: "Le déploiement de la fibre optique est au cœur du métier des opérateurs : c’est ce qui permet de raccorder les entreprises au réseau. Le pratiquer sur le terrain complète directement ce que j’apprends en cours sur les réseaux d’accès et la fibre.",
                comment: "Sur le terrain, depuis septembre 2026, aux côtés de mon tuteur, lui-même technicien d’intervention client entreprise chez Orange.",
                difficultes: "", // À rédiger
                appris: "", // À rédiger
                autrement: "", // À rédiger
              } */
              traces: [],
            },
            {
              code: "AC22.05",
              titre: "Capacité à questionner un cahier des charges RT",
              reflexif: null,
              traces: [],
            },
          ],
        },
        {
          annee: 3,
          niveau: 3,
          intitule: "Déployer une solution de connexion ou de communication sur IP",
          acs: [
            {
              code: "AC32.01",
              titre: "Déployer un système de communication pour l’entreprise",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC32.02",
              titre: "Déployer un réseau d’accès sans fil pour le réseau d’entreprise en intégrant les enjeux de la sécurité",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC32.03",
              titre: "Déployer un réseau d’accès fixe ou mobile pour un opérateur de télécommunications en intégrant la sécurité",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC32.04",
              titre: "Permettre aux collaborateurs de se connecter de manière sécurisée au système d’information de l’entreprise",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC32.05",
              titre: "Collaborer en mode projet en français et en anglais",
              reflexif: null,
              traces: [],
            },
          ],
        },
      ],
    },
    {
      id: "programmer",
      page: "Code-details.html",
      nom: "Programmer",
      titre: "Créer des outils et applications informatiques pour les R&T",
      icone: "bi-code-slash",
      couleur: "code",
      resume: "Développer des outils et applications adaptés aux métiers des réseaux et télécoms : conception, développement, documentation et mise en production.",
      composantes: [
        "En étant à l’écoute des besoins du client",
        "En documentant le travail réalisé",
        "En utilisant les outils numériques à bon escient",
        "En choisissant les outils de développement adaptés",
        "En intégrant les problématiques de sécurité",
      ],
      situations: [
        "Conception, déploiement et maintenance du système d’information d’une entreprise",
        "Automatisation du déploiement et de la maintenance des outils logiciels",
        "Développement d’outils informatiques à usage interne d’une équipe",
      ],
      niveaux: [
        {
          annee: 1,
          niveau: 1,
          intitule: "S’intégrer dans un service informatique",
          acs: [
            {
              code: "AC13.01",
              titre: "Utiliser un système informatique et ses outils",
              reflexif: {
                fait: "J’ai appris à utiliser les outils informatiques essentiels de la formation : le terminal Linux (une fenêtre où on tape des commandes), l’éditeur de code VS Code, et les outils Python pour écrire et tester des programmes.",
                pourquoi: "Avant de pouvoir créer des programmes ou automatiser des tâches, il faut maîtriser les outils qu’on va utiliser. Un mauvais environnement de travail fait perdre beaucoup de temps.",
                comment: "Via les modules R1.07, R1.08 et R2.08, en utilisant ces outils quotidiennement pour les TPs et les SAE.",
                difficultes: "S’adapter à de nouveaux outils régulièrement a demandé une veille constante et beaucoup d’auto-formation.",
                appris: "J’ai compris qu’un bon environnement de travail bien configuré dès le départ fait gagner beaucoup de temps sur la durée.",
                autrement: "Je prendrais le temps en début de semestre de tout configurer proprement plutôt que de le faire au fil de l’eau.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC13.01_CR_TP_R108_commandes_Linux.pdf", categorie: "Compte-rendu TP R108", titre: "Commandes Linux – find et permissions" },
              ],
            },
            {
              code: "AC13.02",
              titre: "Lire, exécuter, corriger et modifier un programme",
              reflexif: {
                fait: "J’ai appris à lire, comprendre et modifier des programmes existants en Python et en Bash : trouver ce qui ne fonctionne pas (les bugs), corriger les erreurs et ajouter de nouvelles fonctionnalités.",
                pourquoi: "En entreprise, on travaille rarement sur un code tout neuf. Le plus souvent, on reprend et améliore des scripts déjà existants.",
                comment: "Via les modules R1.07 et R2.08, en utilisant le débogueur de VS Code et en lisant la documentation officielle Python.",
                difficultes: "Comprendre la logique d’un code écrit par quelqu’un d’autre, surtout sans commentaires, demande du temps et une lecture très attentive.",
                appris: "J’ai compris l’importance de bien commenter son code pour que les autres puissent le comprendre rapidement.",
                autrement: "Avant de modifier du code inconnu, je commenterais d’abord chaque ligne pour m’assurer de bien comprendre ce qu’il fait.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC13.02_memo_Python_R107.pdf", categorie: "Mémo R107", titre: "Python – Structures, fichiers, web et regex" },
              ],
            },
            {
              code: "AC13.03",
              titre: "Traduire un algorithme, dans un langage et pour un environnement donné",
              reflexif: {
                fait: "J’ai écrit des programmes Python à partir d’un algorithme : traduire une suite d’étapes logiques en code exécutable, par exemple des scripts pour calculer des adresses réseau ou traiter des données automatiquement.",
                pourquoi: "Automatiser des tâches répétitives avec un script fait gagner énormément de temps. Un administrateur réseau qui sait programmer peut automatiser des dizaines de tâches manuelles.",
                comment: "Via les modules R1.07, R2.08 et les SAE, en décomposant chaque problème en petites étapes avant d’écrire le code.",
                difficultes: "Gérer les cas particuliers (une saisie incorrecte, un fichier manquant) sans que le programme plante a été le point le plus difficile à maîtriser.",
                appris: "J’ai compris que la qualité d’un programme ne se mesure pas seulement au fait qu’il fonctionne dans le cas normal, mais aussi à sa robustesse face aux imprévus.",
                autrement: "J’écrirais d’abord quelques exemples de ce que le programme doit faire avant de coder, pour mieux définir ce qu’on attend de lui.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC13.03_CR_TP1_R209_developpement_web.pdf", categorie: "Compte-rendu TP1 R209", titre: "Développement web – Flask / HTML" },
              ],
            },
            {
              code: "AC13.04",
              titre: "Connaître l’architecture et les technologies d’un site Web",
              reflexif: {
                fait: "J’ai conçu et développé ce portfolio sous forme de site web : création des pages en HTML et CSS, personnalisation du design, et intégration des sections par compétences avec la visionneuse de documents.",
                pourquoi: "Ce portfolio est à la fois un livrable de la SAE 1.04 et un outil pour me présenter professionnellement. Créer soi-même son site est aussi une façon de montrer ses compétences techniques.",
                comment: "Via les modules R1.09 et R2.09, en partant d’un template et en le personnalisant avec du HTML, CSS et JavaScript.",
                difficultes: "Faire fonctionner toutes les animations et s’assurer que le site s’affiche correctement sur différentes tailles d’écran a nécessité de nombreux ajustements.",
                appris: "J’ai acquis une vision complète de la création d’un site web : de la conception au déploiement en ligne via GitHub Pages.",
                autrement: "Je définirais le design sur papier avant de commencer à coder pour éviter de tout refaire plusieurs fois.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC13.04_veille_technologique_reseaux.pdf", categorie: "Veille technologique", titre: "Infrastructures et réseaux de demain" },
              ],
            },
            {
              code: "AC13.05",
              titre: "Choisir les mécanismes de gestion de données adaptés au développement de l’outil et argumenter ses choix",
              reflexif: {
                fait: "J’ai comparé différentes façons de stocker des données dans un programme : dans des fichiers simples (texte, CSV, JSON) ou dans une base de données, et j’ai choisi la solution la plus adaptée selon le besoin.",
                pourquoi: "Choisir comment stocker les données est une décision importante : le mauvais choix peut rendre un programme lent ou difficile à maintenir.",
                comment: "Via les modules R2.07 et R2.08, en manipulant des fichiers CSV et JSON en Python et en écrivant des requêtes SQL sur une base de données SQLite.",
                difficultes: "Comparer objectivement des technologies que je ne maîtrisais pas toutes au même niveau a été difficile.",
                appris: "J’ai appris à choisir une technologie selon les besoins réels du projet plutôt que par habitude.",
                autrement: "Je ferais un tableau comparatif dès le début pour formaliser le choix avant de commencer à coder.",
              },
              traces: [
                { type: "img", fichier: "assets/traces/AC13.05_capture_vscode_developpement.png", categorie: "Capture", titre: "Environnement de développement VS Code" },
              ],
            },
            {
              code: "AC13.06",
              titre: "S’intégrer dans un environnement propice au développement et au travail collaboratif",
              reflexif: {
                fait: "J’ai appris à travailler en équipe sur du code avec Git et GitHub : enregistrer chaque modification, revenir en arrière en cas de problème, travailler en parallèle sans écraser le travail des autres, et publier ce portfolio en ligne automatiquement.",
                pourquoi: "Git est l’outil de collaboration standard dans tous les métiers du numérique. Ne pas le maîtriser serait un handicap majeur en stage ou en alternance.",
                comment: "Via la SAE 1.04 et les projets en groupe, en utilisant Git en ligne de commande et via VS Code, et GitHub pour partager le code et déployer le site.",
                difficultes: "Quand deux personnes modifient le même fichier en même temps, Git ne sait pas quelle version garder. Résoudre ces conflits sans perdre le travail de l’autre demande de la méthode.",
                appris: "J’ai compris que Git n’est pas qu’un outil de sauvegarde : c’est un outil de coordination qui permet à une équipe de travailler efficacement sur le même projet.",
                autrement: "Je définirais avec l’équipe dès le départ des règles claires sur qui travaille sur quoi pour éviter les conflits inutiles.",
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC13.06_CR_TP_Docker_conteneurisation.pdf", categorie: "Compte-rendu TP", titre: "Docker et conteneurisation" },
                { type: "img", fichier: "assets/traces/AC13.06_capture_github_repository.png", categorie: "Capture", titre: "Dépôt GitHub du projet" },
              ],
            },
          ],
        },
        {
          annee: 2,
          niveau: 2,
          intitule: "Développer une application R&T",
          acs: [
            {
              code: "AC23.01",
              titre: "Automatiser l’administration système avec des scripts",
              reflexif: {
                fait: "J’ai écrit un script PowerShell qui crée automatiquement des comptes Active Directory à partir d’un fichier CSV (nom, téléphone, mot de passe) : les comptes sont placés dans une OU dédiée, activés, et l’utilisateur doit changer son mot de passe à la première connexion. Sur Linux, j’ai automatisé la sauvegarde d’une base PostgreSQL avec cron : une sauvegarde chaque nuit à 2 h et la suppression des sauvegardes de plus de 7 jours.",
                pourquoi: "Créer des dizaines de comptes un par un à la souris est long et source d’erreurs, et une sauvegarde qu’il faut penser à lancer à la main finit toujours par être oubliée. Un script fait le travail de la même façon à chaque fois.",
                comment: "Dans le TP Active Directory, avec PowerShell ISE et le module ActiveDirectory (New-ADUser) ; j’ai comparé la syntaxe avec Python (table de hachage et dictionnaire, boucle foreach et for). Dans le TP2 de R3.10, avec pg_dump, un fichier ~/.pgpass et la crontab.",
                difficultes: "Dans la crontab, le caractère % doit être échappé, sinon il est lu comme un saut de ligne. Le pg_dump lancé sans mot de passe échouait aussi : il a fallu un fichier ~/.pgpass protégé en chmod 600 pour que cron puisse se connecter seul.",
                appris: "", // À rédiger
                autrement: "", // À rédiger
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC23.04_CR_TP2_PostgreSQL.pdf", categorie: "Compte-rendu TP2 R3.10", titre: "Sauvegarde automatisée avec cron (partie 4)" },
                { type: "pdf", fichier: "assets/traces/AC21.03_CR_TP_Active_Directory.pdf", categorie: "Compte-rendu TP", titre: "Création d’utilisateurs depuis un CSV en PowerShell (partie 7)" },
              ],
            },
            {
              code: "AC23.02",
              titre: "Développer une application à partir d’un cahier des charges donné, pour le Web ou les périphériques mobiles",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC23.03",
              titre: "Utiliser un protocole réseau pour programmer une application client/serveur",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC23.04",
              titre: "Installer, administrer un système de gestion de données",
              reflexif: {
                fait: "Sur une VM Ubuntu, j’ai sécurisé et supervisé un serveur PostgreSQL : configuration réseau et authentification (postgresql.conf, pg_hba.conf), gestion des rôles et des privilèges, sauvegarde automatisée avec pg_dump et cron, supervision avec pg_stat_statements et les journaux, puis vérification finale de la sécurité.",
                pourquoi: "Une base de données contient souvent les informations les plus sensibles d’une entreprise : il faut contrôler qui y accède, la sauvegarder régulièrement et surveiller son activité.",
                comment: "En TP2 de R3.10 (Gestion d’un système de bases de données), en adaptant les fichiers de configuration et les commandes du sujet à la version de PostgreSQL installée.",
                difficultes: "Le sujet était écrit pour PostgreSQL 14 alors que la version installée était la 18.6. J’ai dû adapter les chemins de configuration, ajouter un GRANT sur une séquence, utiliser -h localhost avec un fichier ~/.pgpass, et m’adapter à des colonnes de pg_stat_statements et à un format de journaux différents.",
                appris: "", // À rédiger
                autrement: "", // À rédiger
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC23.04_CR_TP2_PostgreSQL.pdf", categorie: "Compte-rendu TP2 R3.10", titre: "Sécurisation et supervision d’un service PostgreSQL" },
              ],
            },
            {
              code: "AC23.05",
              titre: "Accéder à un ensemble de données depuis une application et/ou un site web",
              reflexif: null,
              traces: [],
            },
          ],
        },
        {
          annee: 3,
          niveau: 3,
          intitule: "Piloter un projet de développement d’une application R&T",
          acs: [
            {
              code: "AC33.01",
              titre: "Élaborer les spécifications techniques et le cahier des charges d’une application informatique",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC33.02",
              titre: "Mettre en place un environnement de travail collaboratif",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC33.03",
              titre: "Participer à la formation des utilisateurs",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC33.04",
              titre: "Déployer et maintenir une solution informatique",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC33.05",
              titre: "S’informer sur les évolutions et les nouveautés technologiques",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC33.06",
              titre: "Sécuriser l’environnement numérique d’une application",
              reflexif: null,
              traces: [],
            },
          ],
        },
      ],
    },
    {
      id: "rapprocher",
      page: "Rapprocher-details.html",
      nom: "Rapprocher",
      titre: "Gérer les infrastructures et les services des réseaux opérateurs",
      icone: "bi-router",
      couleur: "operateur",
      resume: "Gérer les infrastructures et les services d’un opérateur de télécommunications : réseaux d’accès fixes et mobiles, routage et interconnexions, virtualisation et automatisation des équipements.",
      composantes: [
        "En respectant les règles métiers et les délais",
        "En assurant une communication optimale avec le client",
        "En mettant en place des processus opérationnels de gestion d’incidents",
        "En pilotant les acteurs terrain",
      ],
      situations: [
        "Gestion des services d’un ensemble de clients entreprises d’un opérateur",
        "Gestion du déploiement de nouvelles infrastructures",
      ],
      niveaux: [
        {
          annee: 2,
          niveau: 1,
          intitule: "Gérer les infrastructures des réseaux opérateurs",
          acs: [
            {
              code: "AC24.01ROM",
              titre: "Administrer les réseaux d’accès fixes et mobiles",
              reflexif: null, // Masqué en attendant une trace : supprimer cette ligne-ci et décommenter le bloc ci-dessous.
              /* reflexif: {
                fait: "Lors de mes interventions chez Orange, je participe à des migrations et à des dépannages chez des clients entreprise. Pour une migration, par exemple du cuivre vers la fibre, il faut préparer l’intervention, basculer le client en coupant le service le moins longtemps possible, puis vérifier que tout fonctionne comme avant. En dépannage (SAV), le client signale une coupure, une connexion lente ou un équipement qui ne répond plus : je cherche si la panne vient de la liaison, du routeur ou de l’installation du client, puis je rétablis le service. Après chaque intervention, je rédige un compte rendu pour garder l’historique du client et informer les autres équipes.",
                pourquoi: "Quand l’accès d’un client entreprise tombe, c’est souvent toute son activité qui s’arrête. Savoir diagnostiquer et rétablir rapidement le service est essentiel pour un opérateur.",
                comment: "En intervention sur le terrain, dans le cadre de mon alternance chez Orange (technicien d’intervention client entreprise) depuis septembre 2026.",
                difficultes: "", // À rédiger
                appris: "", // À rédiger
                autrement: "", // À rédiger
              } */
              traces: [],
            },
            {
              code: "AC24.02ROM",
              titre: "Virtualiser des services réseaux",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC24.03ROM",
              titre: "Décrire/comprendre l’architecture et les offres des opérateurs",
              reflexif: {
                fait: "J’ai reproduit sur GNS3 l’architecture d’un réseau d’opérateur qui vend des VPN MPLS à ses clients entreprise : un cœur de réseau (routeurs P) qui commute uniquement des labels, des routeurs de bordure (PE) qui accueillent les clients, et deux clients (BLUE et RED) qui partagent le même cœur sans jamais voir les réseaux l’un de l’autre.",
                pourquoi: "Le VPN MPLS est une offre classique des opérateurs pour relier les sites d’une entreprise. Comprendre comment elle fonctionne à l’intérieur du réseau aide à comprendre ce qui est vendu au client et ce qu’on installe chez lui.",
                comment: "En TP2 de R3.02 : OSPF et LDP dans le cœur avec une plage de labels par routeur, une VRF par client sur les PE, puis MP-BGP entre les PE. J’ai suivi le chemin des paquets dans les tables de labels et avec des traceroutes.",
                difficultes: "", // À rédiger
                appris: "", // À rédiger
                autrement: "", // À rédiger
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC22.03_CR_TP2_MPLS_VPN.pdf", categorie: "Compte-rendu TP2 R3.02", titre: "Backbone MPLS et VPN clients" },
              ],
            },
            {
              code: "AC24.04ROM",
              titre: "Gérer le routage/commutation et les interconnexions",
              reflexif: {
                fait: "Sur GNS3, j’ai monté une topologie de 4 routeurs Cisco et 3 VPCS : OSPF en area 0, eBGP entre les AS 65100 à 65103, iBGP en full mesh dans l’AS 65101 (peering sur les loopbacks, next-hop-self), filtrage avec une route-map, choix du chemin avec la local-preference, puis simulation d’une panne.",
                pourquoi: "BGP est le protocole qui relie les opérateurs entre eux sur Internet. Le comprendre est indispensable dans le parcours ROM pour savoir comment le trafic circule d’un opérateur à l’autre et comment on influence ces échanges.",
                comment: "En TP, sur GNS3 avec des routeurs Cisco C3640, en configurant chaque routeur en ligne de commande puis en testant la connectivité entre les VPCS avant et après la panne.",
                difficultes: "C’était ma première utilisation de GNS3. Mon premier essai d’iBGP a échoué (règle du split-horizon, next-hop inchangé) : je l’ai corrigé en ajoutant un lien et OSPF comme IGP. Après la simulation de panne, une boucle de routage est apparue ; je l’ai résolue en limitant la local-preference au seul préfixe concerné.",
                appris: "", // À rédiger
                autrement: "", // À rédiger
              },
              traces: [
                { type: "pdf", fichier: "assets/traces/AC24.04_CR_TP1_BGP.pdf", categorie: "Compte-rendu TP1", titre: "Border Gateway Protocol (BGP)" },
              ],
            },
            {
              code: "AC24.05ROM",
              titre: "Automatiser la gestion des équipements réseaux",
              reflexif: null,
              traces: [],
            },
          ],
        },
        {
          annee: 3,
          niveau: 2,
          intitule: "Administrer les services des opérateurs de télécommunications",
          acs: [
            {
              code: "AC34.01ROM",
              titre: "Administrer/superviser les infrastructures et les services télécom",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC34.02ROM",
              titre: "Administrer et déployer des fonctions réseaux virtualisées et programmer le réseau",
              reflexif: null,
              traces: [],
            },
          ],
        },
      ],
    },
    {
      id: "unifier",
      page: "Unifier-details.html",
      nom: "Unifier",
      titre: "Gérer les communications unifiées et la vidéo sur Internet",
      icone: "bi-camera-video",
      couleur: "unifie",
      resume: "Déployer et administrer les communications de l’entreprise : téléphonie sur IP, communications unifiées, services vidéo et qualité de service.",
      composantes: [
        "En automatisant la gestion réseau des communications",
        "En sécurisant les infrastructures",
        "En gérant les interconnexions",
        "En assurant une communication optimale avec le client",
        "En respectant les règles métiers et les délais",
      ],
      situations: [
        "Déploiement et administration des services de communication",
        "Administration des services multimédia",
      ],
      niveaux: [
        {
          annee: 2,
          niveau: 1,
          intitule: "Mettre en œuvre le système de téléphonie de l’entreprise",
          acs: [
            {
              code: "AC25.01ROM",
              titre: "Choisir une architecture et déployer des services de ToIP",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC25.02ROM",
              titre: "Administrer un service de téléphonie pour l’entreprise",
              reflexif: null,
              traces: [],
            },
            {
              code: "AC25.03ROM",
              titre: "Mettre en place une politique de QoS pour les applications",
              reflexif: null,
              traces: [],
            },
          ],
        },
        {
          annee: 3,
          niveau: 2,
          intitule: "Administrer les communications unifiées et les services vidéo de l’entreprise",
          acs: [
            {
              code: "AC35.01ROM",
              titre: "Administrer les services multimédias pour une entreprise",
              reflexif: null,
              traces: [],
            },
          ],
        },
      ],
    }
  ]
};
