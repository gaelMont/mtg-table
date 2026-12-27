# Simulateur MTG : ce qu'il reste à faire

État au 18 novembre 2026 : environ 71 % des règles applicables automatisées (étapes 1 et 2 terminées, deux points reportés) (audit de l'onglet Règles), 20 505 cartes sur 34 479 entièrement automatiques.

## Étape 1 : Commander

- [x] Désigner un commandant (attribut de la carte, pas une caractéristique : 903.3)
- [x] Zone de commandement par joueur, commandant lancé depuis la zone (903.6, 903.8)
- [x] Taxe de commandant : +{2} par lancement précédent depuis la zone de commandement (903.8)
- [x] Retour dans la zone de commandement : au choix depuis le cimetière ou l'exil, action basée sur un état (903.9a, 704.6d) ; à la place de la main ou de la bibliothèque, effet de remplacement (903.9b)
- [x] Blessures de commandant : 21 blessures de combat d'un même commandant font perdre la partie (903.10a, 704.6c)
- [x] Identité couleur affichée et vérifiée (903.4), partenaires (702.124)

## Étape 2 : règles de base encore simplifiées

- [x] Ordre des effets de remplacement choisi par le joueur concerné (616.1)
- [x] Mise hors phase (702.26)
- [x] Fin de tour forcée (724)
- [ ] Contrôle du tour d'un autre joueur (723) : reporté, voir note
- [x] Mana à usage restreint des permanents (106.6)
- [x] Réserve de mana par couleur et restriction, capacités de mana activables une par une (Signets, terrains filtres, Jeweled Lotus)
- [ ] Paiement automatique qui enchaîne les sources à coût (Signet payé par un terrain) : aujourd'hui à activer à la main
- [x] Changer les cibles (115.7), copier un sort avec de nouvelles cibles (707.10c)

## Étape 3 : familles de cartes encore manuelles

- [x] Exil « jusqu'à ce que » et cartes exilées par une carte précise (Oblivion Ring, Banisher Priest) (607.2a, 610.3)
- [x] Partage en deux piles, votes (701.38)
- [x] Effets répétés : « pour chaque… », « répète X fois », boucles interactives (Ad Nauseam, Eureka, Hypergenesis, Primal Surge, Tainted Pact) ; restent une cinquantaine de répétitions uniques
- [x] Échange de contrôle (701.12b)
- [x] Échanges de points de vie, de force et de textes (701.12) ; échange de zones (1 carte, ante) hors périmètre
- [x] Renfort / backup (702.165)
- [x] Mutation (702.140, 730) : copies complètes, commandant dans la pile, faces transformées/retournées/cachées, cartes suivies ensemble
- [x] Rejet (702.47), warp (702.185), lien d'âme (702.95)
- [x] Enrôlement (702.154) : choix et engagement à la déclaration des attaquants (508.1g)
- [x] Artisanat (702.167) : X matériaux, plusieurs types, cartes liées (702.167c) ; reste « deux qui partagent un type »
- [x] Tentation de l'Anneau (701.54) ; reste « si c'est ton porteur de l'Anneau » et « quand l'Anneau te tente, si tu as choisi… »
- [x] Donjons, Undercity, initiative complète (309, 701.49, 726)
- [x] Classes (716), prototypes (718)
- [x] Enquêtes (719), cartes à retourner (710)
- [x] Correction : propriétaire des jetons (« l'adversaire ciblé crée… », 111.2) et 526 cartes qui plantaient dans le traducteur

## Étape 4 : confort d'utilisation

- [ ] Plusieurs situations sauvegardées
- [ ] Partage d'une situation par lien
- [ ] Import d'une liste de deck
- [ ] Vue « pourquoi » pour chaque verdict
- [ ] Annuler la dernière action

## Étape 5 : fiabilité

- [ ] Batterie de tests sur des interactions connues, vérifiées à la source (règles complètes, rulings Gatherer)
- [ ] Relecture des cartes classées automatiques pour repérer les traductions fausses

## Hors périmètre

- Planechase, Archenemy, cartes Un-, ante
- Cartes Arena qui créent ou cherchent des cartes hors du jeu

## Revue systématique (en cours)

- [x] Audit des mots-clés calculé à partir des cartes (et plus d'une liste écrite à la main)
- [x] Paiement réel des coûts « sauf si » / « tu peux payer »
- [x] Choix de plusieurs cibles pour les capacités déclenchées, seconde cible
- [x] Lot 1 : exploitation, extorsion, renommée, mentor, fabrication, soif de sang, modulaire, transfert d'âme, arme vivante, émeute, intrépidité, « ne se dégage pas » des auras, « peut attaquer malgré défenseur », déclencheurs « au début de l'entretien du contrôleur de la créature enchantée »
- [x] Lot 2 : embaumement, éternisation, rappel, perturbation, conséquence, myriade, improvisation, sursaut, multikicker, réplique, effort, cadeau, progéniture, sacrifice, marchandage, escouade, selle, reconfiguration, ascension, rayonnement, convergence
- [x] Lot 3 : nommer une carte, choisir un joueur, marqueurs supplémentaires pour les autres créatures, convergence, nombre de kickers
- [x] Lot 3 restant : choix de mode, nombre, dé à l'arrivée
- [x] Bandes (702.22), stations (721), « commencer la partie avec » (103.6a) ; autocollants classés hors périmètre (cartes « acorn »)
- [x] Le sort reste sur la pile pendant une boucle ; coûts « sauf si » avec choix de cartes ; capacités déclenchées depuis le cimetière, l'exil, la zone de commandement
- [x] Révélations depuis la main de départ (Chancellors, Providence)
- [x] Répétitions : « pour chaque » sur cartes ciblées, détruites ou exilées ; Atraxa, Grist, Scalpelexis, Rally the Horde, Helm of Obedience
- [x] Les 33 répétitions uniques restantes (Maelstrom Archangel Avatar classé hors périmètre : Vanguard)
- [x] Chancellor of the Annex et Gemstone Caverns (le joueur de départ n'est pas suivi : à vérifier toi-même pour Gemstone Caverns)
- [x] Tale of Tamiyo IV, Dance with Calamity, Portent of Calamity : les copies et cartes se lancent pendant la résolution (608.2g), copies non lancées supprimées (707.12)

## Étape 6 : mode partie (de 2 à 4 joueurs, façon Arena)

Principe : une table de jeu complète où tu contrôles seul tous les joueurs. Le moteur actuel (verdicts, layers, déclencheurs, actions d'état, paiements, boucles) reste le seul arbitre ; le mode partie est une nouvelle vue posée dessus, plus le suivi de ce qu'une vraie partie demande en plus.

### 6.1 Decks
- [ ] Coller la liste exportée en texte depuis Archidekt ou Moxfield (format « 1 Nom (SET) 123 », sections Commander / Deck / Sideboard, lignes « *F* », « *CMDR* » et catégories ignorées proprement)
- [ ] Résolution des noms sur la base locale (cartes doubles « A // B », accents, noms Alchemy « A- »), liste des cartes non trouvées ou hors périmètre avant de valider
- [ ] Détection du commandant (section Commander, sinon choix manuel), contrôle d'identité couleur, singleton et 100 cartes (avertissement, pas blocage)
- [ ] Decks enregistrés et réutilisables (stockage persistant de la page)
- [ ] Le lien Archidekt ou Moxfield est gardé comme simple référence : la page ne peut pas lire ces sites (voir contraintes)

### 6.2 Mise en place
- [ ] 2, 3 ou 4 joueurs, nom et deck par place, 40 points de vie et zone de commandement en Commander (20 en duel classique)
- [ ] Mélange, joueur de départ (tirage au sort ou choix), main de départ
- [ ] Mulligan réel (103.5 : mulligan de Londres, premier mulligan gratuit en multijoueur), cartes « commencer la partie avec » déjà gérées
- [ ] Le joueur de départ ne pioche pas en duel (103.8) ; suivi du joueur de départ, ce qui complète Gemstone Caverns

### 6.3 Plateau
- [ ] Une place par joueur : champ de bataille rangé en terrains / créatures / autres, cimetière, exil, bibliothèque, zone de commandement, compteurs de vie, poison, énergie, dégâts de commandant
- [ ] Ta main en éventail en bas ; les mains des autres en dos de carte ou visibles (au choix)
- [ ] Pile au centre, lisible, avec la cible de chaque sort ou capacité
- [ ] Barre des phases et étapes, indicateur du joueur actif et de celui qui a la priorité
- [ ] Combat : attaquants et bloqueurs désignés au toucher, flèches vers le joueur ou le planeswalker attaqué, ordre des bloqueurs
- [ ] Ciblage en touchant la carte ou le joueur ; menu d'actions sur appui (lancer, activer, mana)
- [ ] Cartes dessinées par la page (cadre aux couleurs, nom, coût, type, texte, force et endurance modifiées par les layers en couleur), zoom au toucher
- [ ] Mise en page téléphone d'abord : la place du joueur qui a la priorité en grand, les autres en bandeaux repliables ; vue complète sur grand écran

### 6.4 Contrôle des joueurs
- [ ] « Passer la priorité » fait tourner la priorité dans l'ordre des tours (117), la pile se résout quand tout le monde a passé
- [ ] Bascule automatique de la vue vers le joueur qui doit agir ou choisir (blocages, défausses, choix pendant la résolution)
- [ ] Passage automatique optionnel pour les joueurs sans action possible
- [ ] Journal de la partie, verdict de chaque action consultable

### 6.5 Ce que la partie doit suivre en plus
- [ ] Fin de partie (104) : défaite à 0 point de vie, pioche dans une bibliothèque vide, 10 poisons, 21 dégâts d'un même commandant ; un joueur qui perd quitte la partie avec ses objets (800.4a)
- [ ] Taxe de commandant, renvoi en zone de commandement
- [ ] Multijoueur : « chaque adversaire », attaque de plusieurs joueurs, portée des effets

### 6.6 Ensuite
- [ ] Annuler la dernière action (instantané de l'état avant chaque action)
- [ ] Sauvegarde et reprise d'une partie
- [ ] Batterie de parties tests (étape 5)

### Contraintes vérifiées
- La page ne peut appeler aucun autre site : pas de lecture directe d'Archidekt, Moxfield ou Scryfall, et aucune image distante ne s'affiche. D'où le collage de liste et les cartes dessinées par la page.
- Le stockage persistant de la page existe (decks et parties enregistrés).
- Une option « salle » permettrait plus tard que chaque joueur joue depuis son propre appareil ; non prévue pour l'instant puisque tu gères seul la table.

## Revue des 5 decks Archidekt (Meeko, Nissa, Codie, Tom Bert et William, Chulane)

- [x] Cartes communes : Path to Exile et Assassin's Trophy (recherche du contrôleur de la cible), Exotic Orchard, Reflecting Pool, Fellwar Stone (106.7), Akroma's Will et Jeska's Will (deux modes si tu contrôles un commandant), Dawn's Truce, Teferi's Protection (mots-clés de joueur, PV figés, phasing, exil du sort), Reprieve et Bilbo's Gambit (retour en main sans contrer), Esper Sentinel (premier sort non-créature du tour)
- [x] Préparation (722) : sort préparé traduit ou copié d'une autre carte, « devient / arrive préparé », copie en exil lançable, Codie copie les sorts préparés
- [x] Statiques : Grand Abolisher, Seedborn Muse, Elesh Norn et Veyran (déclenchements supplémentaires ou empêchés), Sakashima (règle des légendes), Yasharn (sacrifice et PV comme coût), Darksteel Angel (marqueurs), Electro (mana conservé), Drannith Magistrate et Kellan (lieu de lancement), The One Ring (« si tu l'as lancé »)
- [x] Mots-clés de joueur : défense talismanique, linceul, protection (Leyline of Sanctity, Shalai, Crystal Barricade, Absolute Virtue)
- [x] Valeurs : main la plus grande d'un adversaire, créatures mortes ce tour, sorts lancés ce tour, vie gagnée ce tour, couleurs parmi tes permanents, plus grande endurance, valeurs mémorisées (Reanimate, Disciple of Bolas)
- [x] Déclencheurs : lancer ou copier, regard (scry) et surveillance, mana déclenché (Leyline of Abundance)
- [x] Bibliothèque : Ponder, Sensei's Divining Top, Scroll Rack
- [x] Copies avec exceptions : Spark Double, Sakashima, Cursed Mirror, Astral Dragon
- [x] Divers : Spelunking, Darksteel et Blightsteel Colossus, Command Beacon, Urza's Saga, Champion of Lambholt, Martial Coup
- [ ] Restent une cinquantaine de cas particuliers (liste dans la réponse du 18/11)

### Passe « tout selon les règles » (v0.4.0, 19/11/2026)
- Coûts des capacités déclenchées (« tu peux [coût]. Si tu le fais… », 118.12, et « Mandatory » quand le coût n'est pas optionnel) : mana, piocher, sacrifier (avec filtre : autre créature, jeton…), défausser, exiler la carte déclenchante du cimetière, flétrir N, butiner, remettre une carte exilée au cimetière, cimetière vers bibliothèque, dégager des créatures, engager la source. Les choix se font avec la même mécanique que les coûts des capacités activées.
- Résolution rejouable (608.2c) : quand un choix dépend de ce qui s'est passé plus tôt dans la même résolution (défausser après avoir pioché, choisir parmi les cartes qu'on vient d'exiler, regarder le dessus après une pioche, « chacun garde une créature »), la question est posée au bon moment avec les bonnes options, puis la résolution est rejouée avec les mêmes tirages au hasard. Avant, le choix se faisait sur la main d'avant la pioche.
- Lancer un sort de sa main sans payer son coût pendant la résolution (608.2g) : Kellan, Buster Sword et 42 autres cartes. X vaut 0 (107.3b). Kellan propose ensuite un terrain si aucun sort n'est lancé (305.4).
- Cartes des decks passées en automatique : Party Thrasher, Kellan, Buster Sword, Nissa et Ashling (« la Nième fois que cette capacité se résout ce tour-ci »), Nykthos (capacité de mana avec choix de couleur et dévotion, 700.5), The Ozolith (marqueurs en dernière information connue, déplacement 122.5), Divine Reckoning, Selvala, Halo Fountain, Zopandrel (doubler force et endurance, 701.10b), Stensian Sanguinist, Kogla (joueur défenseur), Reconnaissance (retirer du combat, 506.4).
- Corrigé au passage : une capacité de mana avec coût en mana et choix de couleur faisait payer deux fois ; les déclenchements qui déplacent la carte déclenchante ne la retrouvaient pas (événement allégé sans nom).
- Reste à faire dans les decks : Ancient Bronze Dragon, Ojer Kaslem, Radagast, Yasharn, Lavinia, Flickering Hound, Skycoach Conductor, Pigment Wrangler, Fortune Teller's Talent, Naktamun Lorespinner, Chromatic Orrery, Doc Aurlock, Yavimaya Bloomsage, Andúril, Mangara, Shadowspear, Noble Heritage, Éowyn, Forge Anew, Black Market Connections, Nahiri's Lithoforming, Hall of Echoes, Serra's Emissary, Terror of the Peaks, Valgavoth, Bolas's Citadel, Syr Konrad, Animate Dead, Colossal Grave-Reaver, Necromancy, Beseech the Mirror.

## Objectif : 100 % des cartes jouables automatisées (en cours, mis à jour le 19/11/2026)

### Suivi carte par carte
- Fichier `coverage.json` dans le dépôt mtg-table, régénéré par `python3 tools/coverage.py <forge/res> <sim/db> <date> coverage.json`.
- Une entrée par carte imprimée (99 709 au 19/11/2026) : nom, édition et son nom, date de sortie, numéro de collection, rareté, variante (sans bordure, vitrine, promo…), artiste, catégorie (papier, fantaisie, en ligne), coût, types, statut (`automatisee`, `partielle`, `manuelle`, `absente`) et la liste des manques de la carte.
- Les noms imprimés alternatifs (Universes Within) indiquent le nom de la carte dans le simulateur.
- Explorateur en ligne (artefact « Suivi des cartes ») : recherche, filtres par édition, statut, rareté et manque, camemberts, export CSV, et chargement d'un nouveau coverage.json.
- Le périmètre compte maintenant aussi les cartes papier listées seulement dans les sections annexes des éditions de Forge (cartes Jumpstart d'Avatar, decks de planeswalker, etc.).
- Vérifié contre MTGJSON AllPrintings du 18/11/2026 (`tools/mtgjson_extract.py`, puis 5e argument de `coverage.py`) : chaque impression porte un champ `mtgjson`. MTGJSON compte 32 666 cartes papier légales en tournoi ; il n'en manque aucune chez nous à part Wicker Picker (pas de script Forge), les 7 faces fusionnées des cartes Meld (couvertes par leurs paires) et 2 différences d'orthographe. Corrigé grâce à lui : noms Secret Lair comptés deux fois, cartes Shandalar et Arena classées en papier, cartes de test classées en papier, cartes légales d'Unfinity classées en fantaisie.
- Cartes de Forge pas encore sorties, classées « non sortie » et exclues du décompte : les 8 cartes Dune du Secret Lair « My Arrakis, My Superdrop » (sortie annoncée le 30/11/2026) et Borg Queen, One Who Is Many (prévue pour la Beginner Box Star Trek, annulée ; pas de n° 131 dans Star Trek Commander chez MTGJSON). Les 2 différences d'orthographe (Ratonhnhaké:ton, All Good Things...) sont réglées.

### Où on en est (v0.9.0)
- Papier (cartes légales en tournoi selon MTGJSON) :29 754 automatisées sur 32 659 (91,1 %), 1 176 partielles, 1 728 à la main (v0.134.0). Les v0.19.0 à v0.27.0 ont retiré plus de 1 000 cartes comptées à tort comme automatisées (corrigées ou repassées en partielles).
- Fantaisie : 209 sur 464 (45,0 %). En ligne : 93 sur 665 (14,0 %).
- Extensions récentes : Star Trek 77,8 %, Star Trek Commander 82,5 %, Reality Fracture 78,9 %, The Hobbit 76,2 %, Marvel Super Heroes 76,2 %.
- Historique : 69,3 % au début de la passe, 72,1 % en v0.7.0, 72,6 % en v0.8.0, 73,7 % en v0.9.0.

### Pourquoi on n'est pas encore à 100 %
- Les 8 448 cartes restantes butent sur 2 997 manques différents. 2 457 de ces manques touchent trois cartes ou moins.
- 7 593 cartes n'ont qu'un seul manque. Traiter les 30 manques les plus fréquents en débloquerait environ 1 200, les 100 premiers environ 2 600. Au-delà, c'est du cas par cas.
- Certaines cartes comptées « automatisées » ne l'étaient pas vraiment : le traducteur ignorait un détail sans le signaler. Trois groupes trouvés et corrigés en v0.9.0 (restrictions d'activation, « ne peut attaquer que si le défenseur contrôle… », effets « jusqu'à ton prochain tour »). Il peut en rester d'autres.

### Fait en v0.134.0

Lot BK

### Fait en v0.133.0

Lot BJ

### Fait en v0.132.0

Lot BI

### Fait en v0.131.0

Lot BH

### Fait en v0.130.0

Lot BG

### Fait en v0.129.0

Lot BF

### Fait en v0.128.0

Lot BE

### Fait en v0.127.0

Lot BD

### Fait en v0.126.0

Lot BC

### Fait en v0.125.0

Lot BB

### Fait en v0.124.0

Lot BA

### Fait en v0.123.0

Lot AZ

### Fait en v0.122.0

Lot AY

### Fait en v0.121.0

Lot AX

### Fait en v0.120.0

Lot AW

### Fait en v0.119.0

Lot AV

### Fait en v0.118.0

Lot AU

### Fait en v0.117.0

Lot AT

### Fait en v0.116.0

Lot AS

### Fait en v0.115.0

Lot AR

### Fait en v0.114.0

Lot AQ

### Fait en v0.113.0

Lot AP

### Fait en v0.112.0

Lot AO

### Fait en v0.111.0

Lot AN

### Fait en v0.110.0

Lot AM

### Fait en v0.109.0

Lot AL

### Fait en v0.108.0

Lot AK

### Fait en v0.107.0

Lot AJ

### Fait en v0.106.0

Lot AI

### Fait en v0.105.0

Lot AH

### Fait en v0.104.0

Lot AG

### Fait en v0.103.0

Lot AF

### Fait en v0.102.0

Lot AE

### Fait en v0.101.0

Lot AD

### Fait en v0.100.0

Lot AC

### Fait en v0.99.0

Lot AB

### Fait en v0.98.0

Lot AA

### Fait en v0.97.0

Lot Z

### Fait en v0.96.0

Lot Y

### Fait en v0.95.0

Lot X

### Fait en v0.94.0

Lot W

### Fait en v0.93.0

Lot V

### Fait en v0.92.0

Lot U

### Fait en v0.91.0

Lot T

### Fait en v0.90.0

Lot S

### Fait en v0.89.0

Lot R

### Fait en v0.88.0

- Batailles (310) : marqueurs de défense, choix du protecteur, attaque par les adversaires du protecteur, blessures qui retirent la défense, cimetière à 0 (704.5v), Siège vaincu exilé puis lançable transformé ; 31 des 37 batailles en full, 6 avec manques précisés.
- Corrections de cartes full : Body Double, Activated Sleeper, Echoing Deeps, Ezri Dax (copie depuis un cimetière), Kaalia of the Vast.
- 9 cartes : Tawnos's Coffin, Tamiyo Compleated Sage, Syrix, Sygg, Swans of Bryn Argoll, Svella, Superior Spider-Man, Strict Proctor, Strefan.

### Fait en v0.87.0

- Combat : la créature reste attaquante quand le planeswalker attaqué quitte le champ (506.4) ; ondulation native (Surging Flame…).
- 15 cartes : The Spot, The Soul Stone, The Mindskinner, The Great Aurora, The Gitrog Ravenous Ride, The Death of Gwen Stacy, The Book of Vile Darkness, The Biblioplex, Terisian Mindbreaker, Tenuous Truce, Temple Altisaur, Tekuthal, 5 cartes Surging.
- Mécanismes : atteler, déclenchement ∞, prévention remplacée par la meule, jeton héritant des capacités des cartes exilées en coût.

### Fait en v0.86.0

- 12 cartes : Tivit, Titan's Presence, Tishana's Tidebinder, Timestream Navigator, Timely Reinforcements, Tidebinder Mage, Thrumming Stone, Thrasta, Thran Spider, Thief of Blood, The Temporal Anchor, The Stone Brain.
- Mécanismes : ondulation (702.60a), piétinement sur planeswalker (702.19c), vote supplémentaire, coût « mettre au-dessous de la bibliothèque », verrou de dégagement, mana de neige conservé dans la réserve (corrigé), regard « en dessous » ; Tivit corrigé (un seul Indice).

### Fait en v0.85.0

- 12 cartes : Two-Headed Giant, Turn to Slag, Tundra Fumarole, Tsabo's Web, True Polymorph, Triton Tactics, Traveler's Cloak, Transmute Artifact, Transmutation Font, Touch of Moonglove, Torchling, Tom Bombadil.
- Mécanismes : plusieurs pièces à la fois, paiement par sources neigeuses d'abord, historique des blocages du tour, choix d'un type de terrain (205.3i), changement de cible obligatoire, dernier chapitre résolu.

### Fait en v0.84.0

- Marqueurs selon qui les pose (Vorinclex), sagas : Doubling Season double les marqueurs d'arrivée (bulletin Secrets of Strixhaven, 2026) mais pas l'action de tour de la phase principale (505.4) ; complétion avec K'rrik corrigée ; capacités de mana accordées ou reflétées proposées au paiement automatique.
- 19 cartes : Veteran Motorist, Vesuvan Duplimancy, Urza's Armor, Urborg Lhurgoyf, Unpredictable Cyclone, Unexpected Results, Underrealm Lich, Undergrowth Champion, Undercover Operative, Undead Alchemist, Tyrant of Valakut, Vorinclex, Beastbreaker of Bala Ged, Coralhelm Commander, Hedron-Field Purists.

### Fait en v0.83.0

- Capacités accordées : référence à la source qui accorde (coûts « détacher », « sacrifier », blessures venant de l'objet sacrifié) ; 11 cartes repassées full (Shuriken, Heartseeker, Blazing Torch, Ninja's Kunai, Hankyu…) ; bornes de niveau (LEVEL N+) corrigées.
- 10 cartes : Vraska Betrayal's Sting, Vorpal Sword, Voracious Dragon, Volo, Voice of Many, Vodalian Mindsinger, Vizier of Remedies, Vivien Monsters' Advocate, Visions of Phyrexia, Vish Kal.
- Mécanismes : complétion (702.150), remplacements de marqueurs aussi à l'arrivée (122.6), Pierre de puissance limitée aux artefacts.

### Fait en v0.82.0

- 175 cartes full accordaient une capacité activée en texte seul, non activable (slivers, Équipements, Auras, cartes à niveaux…) : 162 corrigées avec leur coût et leur effet, 12 repassées partielles (coûts « détacher l'Équipement qui accorde », source des blessures sacrifiée, emblème).

### Fait en v0.81.0

- verbcheck étendu (dégâts, marqueurs, défausse, recherche, mélange, mana, pump, combat, prolifération, investiguer, explorer, provoquer, Trésor/Indice/Nourriture) : ~25 cartes full corrigées (Brimstone Mage, Toymaker's Trap, Teferi's Response, Green Slime…), quelques-unes repassées partielles.
- Clés de filtre inconnues dans les filtres imbriqués (sub → subtypes…) corrigées sur 11 cartes ; contrôle ajouté à l'audit.
- 11 cartes : Wound Reflection, Wolfcaller's Howl, Wojek Investigator, Witch-king of Angmar, Willowdusk, Wildfire Devils, Wild Dogs, Wall of Diffusion, Heartwood Dryad, Aether Web, Aetherflame Wall.

### Fait en v0.80.0

- Audit verbcheck.py (oracle vs actions) : 80 cartes full qui oubliaient de dégager (famille Threaten : Act of Treason, Threaten, Mob Rule…) corrigées, plus Imperial Edict, Wei Assassins, Varchild's Crusader…
- Cartes sans coût de mana (Living End, Ancestral Vision, Restore Balance, Hypergenesis, Lotus Bloom…) plus lançables gratuitement depuis la main (118.6) ; événement unique de pose de marqueurs (122.6).
- 8 cartes : All Will Be One, Aeon Chronicler, Acererak, Abomination of Llanowar, Abeyance, Zimone, Zagras, Young Necromancer ; suspension X.

### Fait en v0.79.0

- 15 cartes : Asmoranomardicadaistinaculdacar, Ashiok Dream Render, Arena, Arbiter of Knollridge, Anya, Anti-Venom, Angrath the Flame-Chained, Angelic Arbiter, Angel of Destiny, All-Seeing Arbiter, Akoum Hellkite, Akiri, Aeve Progenitor Ooze, Aether Snap, Aerial Extortionist.
- Mécanismes : carte sans coût de mana (noCost), recherche dans sa propre bibliothèque bloquée, copie d'un sort de permanent devenant jeton (608.3f), détachement d'un équipement choisi, prévention à marqueurs via counterReps.

### Fait en v0.78.0

- Permissions « une fois par tour » appliquées (Lurrus, Karador, Kess, Danitha, Gisa and Geralf…) ; Muldrotha un sort par type de permanent ; Serra Paragon terrain ou permanent ; effets « si vous faites ainsi » de Serra, Eighth Doctor, Rivaz corrigés ; Mischievous Lookout repassée partielle.
- 12 cartes : Bloodchief Ascension, Behold the Sinister Six!, Beacon of Immortality, Batwing Brume, Battle Angels of Tyr, Basri Ket, Barrin, Baldin, Autumn Willow, Auratouched Mage, Athreos God of Passage, Astarion.

### Fait en v0.77.0

- 16 cartes : Cemetery Protector, Cemetery Illuminator, Cartel Aristocrat, Calix Destiny's Hand, Bruna, Bronze Horse, Breeches, Bramble Elemental, Braids Conjurer Adept, Boss's Chauffeur, Boreas Charger, Borderland Explorer.
- Corrections : déclencheurs « une ou plusieurs » quand la carte part en coût ; Codie et Tibalt's Trickery exilent avant de remettre en dessous ; Grafdigger's Cage empêche la manifestation depuis bibliothèque ou cimetière (ruling 2019-07-12) ; événement de retrait de marqueurs généralisé ; « n'importe quel mana » des permissions temporaires.
- Mécanismes : mayPlay une fois par tour, Auras attachées en lot, ctlCount, recherche répartie.

### Fait en v0.76.0

- Corrections : rebond, rachat, présage et aventure seulement si le sort se résout (608.2b) ; cartes manifestées directement face cachée ; Dollhouse of Horrors d'après la dernière information connue.
- 12 cartes : Consuming Blob, Conspiracy Theorist, Comeuppance, Coffin Queen, Coercive Portal, Codie, Clone Legion, Circuit Mender, Change of Fortune, Chandra Fire Artisan, Chainer Nightmare Adept, Cemetery Prowler.

### Fait en v0.75.0

- Sorts face cachée vus comme 2/2 incolores sans nom ni coût (708.4) pour les filtres, coûts et restrictions ; échange F/E accordé en cours de partie ; choix Feather/rebond (616.1) ; investiguer marqué sur l'action (138 cartes).
- 12 cartes : Draconic Roar, Dollhouse of Horrors, Distended Mindbender, Desolation Giant, Descendants' Path, Demigod of Revenge, Dazzling Sphinx, Daybreak Coronet, Dance of the Dead, Crystalline Giant, Crashing Boars, Consuming Tide.

### Fait en v0.74.0

- Mots-clés décomposés (Décomposé, prévention, HIDDEN) aussi quand ils sont accordés pendant la partie (613.1f) : Ghouls' Night Out et autres ; marqueurs retirés des joueurs (Price of Betrayal, Etched Slith) ; retours en bibliothèque après « meurt » (position, mélange, choix).
- 12 cartes : Feather, Fall from Favor, Fa'adiyah Seer, Erdwal Illuminator, Endless Detour, Enchantment Alteration, Elspeth Resplendent, Earwig Squad, Dying to Serve, Dwarven Catapult, Duskmantle Seer, Dragonlord Kolaghan.

### Fait en v0.73.0

- 16 cartes : Grafted Exoskeleton, God-Eternal Kefnet, Goblin Rock Sled, Goblin Goon, Glorious Protector, Glorious End, Gilt-Leaf Winnower, Gandalf Friend of the Shire, Frontier Warmonger, Frontier Siege, Fractured Powerstone, Firesong and Sunspeaker, Black Mana Battery, Blue Mana Battery, Starnheim Unleashed.
- Corrections de cartes full : Oketra, Bontu, Frontier Siege, Rise from the Grave, Ever After, Grave Betrayal, Necromantic Selection, Ratadrabik, Ghouls' Night Out… (retours en Zombie noir) ; « retirez N marqueurs » retire N au total (122.1).
- Mécanismes : détachement d'Équipement, dé planaire, lien de vie accordé aux sorts, révélation à la pioche, comparaisons de créatures, ptDiffer, porteur de l'Anneau.

### Fait en v0.72.0

- 16 cartes : Hiveheart Shaman, Hidetsugu's Second Rite, Helm of Kaldra, Heavenly Blademaster, Heartless Act, Heart-Piercer Manticore, Haunting Voyage, Haunting Echoes, Haakon, Gyruda, Guile, Gryff's Boon, Grind // Dust, Grimoire of the Dead, Green Mana Battery, Grave Scrabbler.
- Mécanismes : Équipement-créature non attachable (301.5c), counterExile (Guile, 614.6), exceptFrom, réanimation de cartes meulées, condition foretold, removeCounters upTo, zoneAll becomes, façon de lancer conservée (603.4).

### Fait en v0.71.0

- 15 cartes : Knight of New Alara, Keen Duelist, Kediss, Kaya Bane of the Dead, Karazikar, Jodah the Unifier, Jandor's Ring, Intrepid Adversary, Inspired Idea, Indomitable Creativity, Illusionist's Gambit, Hydra Omnivore, Hope of Ghirapur, Hooded Blightfang, Honored Hierarch.
- Mécanismes : ignoreHexproof, otherOpps, coût « défausse la dernière carte piochée », cascade filtrée (Jodah), combat supplémentaire sans pile, blessures à un planeswalker, selfRenowned.

### Fait en v0.70.0

- 16 cartes : Mycosynth Golem, Muraganda Petroglyphs, Misleading Signpost, Michiko Konda, Martyr's Bond, Maddening Cacophony, Lupine Prototype, Ludevic, Lolth Spider Queen, Living Lore, Light-Paws, Leonin Arbiter, Latchkey Faerie, Knollspine Dragon, Ordeal of Thassa, Ordeal of Heliod.
- Mécanismes : grantAffinity (702.41b), noAbilities après couche 6, changeCombatant, recherche bloquée avec paiement pour l'ignorer, Aura cherchée et attachée, emblème à condition de perte de PV, selfWay, dmgToTgtPlayer.

### Fait en v0.69.0

- 15 cartes : Out of Time, Ordeal of Purphoros, Orator of Ojutai, Once Upon a Time, Omnath Locus of Mana, Obosh, O-Kagachi, Nissa's Judgment, Nimble Obstructionist, Nils, Night Soil, New Perspectives, Necrotic Wound, Nebuchadnezzar, Myriad Construct.
- Mécanismes : firstSpellGame, castSnap (instantané à l'annonce), phaseOut remNum, poolColor, filtre valeur de mana des sources, historique d'attaque du tour précédent, cible de pile non contrôlée, abilAlt (coût de cyclage {0}), défausse révélée au hasard.
- Correctif : plantage de la résolution des capacités activées introduit en cours de lot (détecté par la régression).

### Fait en v0.68.0

- « Do this only once each turn » optionnel : la limite n'est consommée que si l'effet est accepté (turnLimitAccept) ; 23 cartes repassées full.
- Recherche : chooseFromZone bibliothèque + cimetière émet searched et respecte cantSearch (701.23).
- Audit kwcheck.py : mots-clés d'oracle vs fiche, 0 écart sur 28 948 cartes.
- 9 cartes : Professor Onyx, Primal Adversary, Plumb the Forbidden, Phyrexian Furnace, Phylactery Lich, Phelia, Phage the Untouchable, Oversimplify, Light Up the Night.

### Fait en v0.67.0

- Flashback à coût non mana ou mixte (702.34a) : PV, sacrifice, défausse, engager des créatures, exil du cimetière ; 18 cartes repassées full (Deep Analysis, Cabal Therapy, Battle Screech, Dread Return…).
- Audit « une fois par tour » (oncecheck.py) : 117 cartes full corrigées (turnLimit/limit/sorcery), 29 repassées en partiel.
- Règle mayLook : regarder / jouer avec la carte du dessus révélée (Lantern of Insight…).
- Corrections : Escaped Shapeshifter, Liliana's Scorn (noms avec « ; »), Bioshift, Fate Transfer, Fog Bank ; Keruga, Pyromancer Ascension, Whippoorwill, entretiens cumulatifs restants.

### Fait en v0.66.0

- Audit étendu aux mots-clés, règles, filtres, conditions, déclencheurs, who et durées ; 178 mots-clés inconnus du moteur sur des cartes full triés : faux positifs mis en liste blanche, oublis corrigés, cas lourds repassés en partiel.
- Mécanismes : Decayed, Partner with (702.124j), prévention en mot-clé (615), entretien cumulatif à coût non mana (702.24a), MustBeBlockedBy, flashback par sacrifice, Poisonous, Soulshift accordé, formes Forge de landwalk et hexproof, Firebending X.
- Repassées en partiel (honnêteté de la couverture) : ~40 cartes (banding, flashback à coût non mana, Absorb, Companion…).

### Fait en v0.65.0

- 15 cartes : Satoru Umezawa, Sage-Eye Avengers, Ruin Grinder, Rowan Kenrith, Rivals' Duel, Ride Down, Riddle of Lightning, Reverse Polarity, Resourceful Defense, Relic Seeker, Reflector Mage, Red Mana Battery, Reciprocate, Ral Zarek, Raise the Palisade.
- Mécanismes : turnLimit sur déclencheurs, bindPlayer, shareNoCT, blockedByRem, moveCounters entre cibles, événement renowned, sameNameRem.
- Audit étendu (mots-clés, règles, filtres, conditions, déclencheurs, who, durées) : tools/dev/audit_report.txt.

### Fait en v0.64.0

- Correction majeure : les mots-clés Forge « HIDDEN » (ne peut pas bloquer/attaquer, ne se dégage pas au prochain dégagement, F/E échangées, doit être bloquée, toutes les créatures la bloquent) étaient ignorés par le moteur sur ~250 cartes marquées full ; ils sont maintenant normalisés au chargement. Whippoorwill repasse partielle.
- 10 cartes : Spinal Embrace, Soul-Scar Mage, Shield Broker, Shelldock Isle, Sewer Nemesis, Serra's Emissary, Search for Glory, Search Party Captain, Scars of the Veteran, Savior of Ollenbock.
- Sacrifice différé : on ne sacrifie que ce qu'on contrôle (701.21a).

### Fait en v0.63.0

- 11 cartes : Stranglehold, Stitcher's Graft, Standstill, Spectral Adversary, Sorin Grim Nemesis, Sky Hussar, Sin Prodder, Silumgar the Drifting Death, Sigarda's Splendor, Shatter the Sky ; The Legend of Yangchen corrigée.
- Mécanismes : skipExtra (614.10), événement unattached, noUntapNext, highestLife, oppsMayBin, PV notés, limite par joueur des capacités depuis la main, who controls, filtre adversaire du contrôleur de la source.

### Fait en v0.62.0

- Corrections : Tragic Arrogance, Mythos of Snapdax, Chaos Defiler (choix limités aux permanents du joueur itéré) ; Sudden Spoiling.
- 15 cartes : The Deck of Many Things, The Chain Veil, The Celestus, Tezzeret Betrayer of Flesh, Tevesh Szat, Test of Faith, Territorial Hellkite, Teferi Who Slows the Sunset, Tazri, Takklemaggot, Tainted Adversary, Szadek, Surge Engine, Sudden Spoiling.
- Mécanismes : jour/nuit, loyaltyExtra, reanimateAny, payTimes, bouclier à marqueurs, cibles une par type, remplacement blessures en marqueurs + meule, Aura sans hôte revenant en enchantement.

### Fait en v0.61.0

- Mécanisme : lancer un sort / jouer un terrain depuis la bibliothèque ou la main d'un autre joueur (lanceur distinct du détenteur), cantActivate par joueur retenu.
- 14 cartes : Xanathar, Sen Triplets, Vengeful Ancestor, Venerated Loxodon, Vaevictis Asmadi, Unstoppable Slasher, Undiscovered Paradise, Unbound Flourishing, Umori, Timely Ward, Tibalt's Trickery, The Immortal Sun, The Fallen, The Eternal Wanderer.
- Autres : convoked, goaded, doubleX, flash selon cibles, onlyLoyalty, dmgEverDealt.

### Fait en v0.60.0

- 17 cartes : Yusri, Yixlid Jailer, Yennett, Xyris, Write into Being, Worst Fears, World at War, Wilt-Leaf Liege, Obstinate Baloth, Wild Pair, White Mana Battery, Wheel of Misfortune, Wall of Dust, Wake to Slaughter, Visions of Beyond, Vesuvan Shapeshifter ; Kyren Toy corrigé (mana X+1).
- Mécanismes : gyNoAbilities, flipMany, freeHandTurn, pioche hors première de l'étape, manifestLook, discardSelfToBf, ptSum, secretNumbers, maxGraveyard, oppSplit, copie à la face visible (Vesuvan).

### Fait en v0.59.0

- Correction : les capacités de loyauté qui produisent du mana (Chandra Torch of Defiance, Koth, Xenagos, Ugin Eye of the Storms… 16 cartes) payaient pas la loyauté et étaient répétables ; elles suivent maintenant 606.3/606.4.
- 11 cartes : Assault Suit, Archangel of Tithes, Archivist of Oghma, Ancestral Anger, Alms Collector, Akron Legionnaire, Ajani Steadfast, Agitator Ant, Admiral Beckett Brass, Zara, Zabaz.
- Mécanismes : cantSacrifice, événement searched, drawSplit, prévention plafonnée, remplacement de marqueurs par cause, attaque vers défenseur ou planeswalker.

### Fait en v0.58.0

- 14 cartes : Disaster Radius, Dire Fleet Ravager, Demonfire, Declaration in Stone, Damning Verdict, Counterbalance, Commandeer, Chandra Dressed to Kill, Carpet of Flowers, Carnelian Orb of Dragonkind, Bruvac, Avacyn's Judgment, Mindslaver, Sorin Markov.
- Mécanismes : coût revealHand, uncounterableIf/noPrevIf, noCounters, libTopMv, spentHaste (106.12), tsMark/tsNot, millReps (remplacement de meule), wayVal.

### Fait en v0.57.0

- 19 cartes : Havengul Lich, Grove of the Burnwillows, Groundswell, Gift of Estates, Ghost of Ramirez DePietro, Gemstone Caverns, Gather the Townsfolk, Foe-Razer Regent, Lake of the Dead, Heart of Yavimaya, Soldevi Excavations, Faerie Artisans, Extinction Event, Entourage of Trest, Enslave, Emrakul the Promised End, Elkin Bottle, Drown in the Loch, Domri Anarch of Bolas.
- Mécanismes : controlTurn (contrôle du tour d'un joueur), événement fight (701.14), landfall, castGainActs, mana avec marqueur chance, enchantedOwner, copyToken track, mvLeCtlGy.

### Fait en v0.56.0

- 21 cartes : Loyal Sentry, Lazav, Kynaios and Tiro, Kwain, Kjeldoran Outpost, Killing Wave, Kalamax, Jhoira of the Ghitu, Jaya Venerated Firemage, Jaya Ballard, Investigator's Journal, Intet, Embermaw Hellion, Inkshield, Ib Halfheart, Hostility, Heartless Hidetsugu, Patron of the Akki/Kitsune/Moon/Orochi, Blast-Furnace Hellkite.
- Mécanismes : etbSacInstead (terrains « sacrifie ou va au cimetière »), sacUnlessPayLife, remDrawnBy, costExiled (suspend), mostControlled, moteTop keep/faceDown, prévention qui crée des jetons, evBlockers.

### Fait en v0.55.0

- 15 cartes : Pox, Phthisis, Peer into the Abyss, Patron of the Nezumi, Oubliette, Orvar, Ordeal of Nylea, Oran-Rief Hydra, Nantuko Cultivator, Nafs Asp, Mystical Teachings, Moraug, Mind Bomb, Master of the Wild Hunt, Magister of Worth.
- Mécanismes : offrande (702.48a), third/lifeOf, phaseOut jusqu'au départ de la source, copyToken des cibles d'un sort, défausse « n'importe quel nombre », attackedTimes, combat additionnel onBegin, discard dmgMinus, wildHunt.

### Fait en v0.54.0

- 14 cartes : Skullbriar, Skarrgan Firebird, Silent-Blade Oni, Semester's End, Selfless Squire, Seize the Spotlight, Saw in Half, Sarulf, Sarkhan the Masterless, Sanctum Prelate, Render Silent, Rain of Riches, Questing Beast, Psychatog ; Knight of Grace/Malice corrigés (Hexproof from).
- Mécanismes : marqueurs conservés hors main/bibliothèque (122.2), oppDamaged, damagePrevented, destroy lkiCopy + jetons demi-LKI, cantPrevent combatOnly, suivi du mana de Trésor, mvChosen, eachDamage.
- Test Yidaro rendu déterministe.

### Fait en v0.53.0

- 14 cartes : The Royal Scions, Tasha's Hideous Laughter, Tariel, Tamiyo Collector of Tales, Sylvan Offering, Summary Dismissal, Stuffy Doll, Stormtide Leviathan, Stalking Leonin, Staff of the Storyteller ; corrections Garruk's Harbinger, Taigam.
- Mécanismes : digUntil mvTotal, cantDiscardByOpp, who chosenAndYou, counterAll, lot de jetons par créateur, attackingYouOnly, choix des hôtes d'Aura avant arrivée simultanée (303.4f).
- Yidaro : cyclage réel corrigé (retour en bibliothèque).

### Fait en v0.52.0

- Cartes : Archaeomancer's Map, Aminatou, Altered Ego, Aladdin's Lamp, Yorion, Yidaro, Wrexial, Wayward Swordtooth, Warp World, Void Winnower, Veil of Summer, Torbran, Tinder Wall, Tiamat, Thunderstaff, Thryx.
- Mécanismes : valeur de mana paire ou impaire, protection d'un joueur contre une couleur, rotation du contrôle entre joueurs, Auras mises en jeu sans être lancées qui choisissent leur hôte (303.4f-g), choix libre de permanents, cyclages comptés par nom, « prévenez » sans effet sur des blessures non prévenables, valeur de mana avec X sur la pile (202.3e).
- Correction : les retours différés « au début de la prochaine étape » ne retrouvaient pas les cartes exilées, qui ne revenaient jamais.

### Fait en v0.51.0

- Cartes : Goblin Welder, Fblthp the Lost, False Orders, Epic Experiment, Eerie Ultimatum, Diabolic Servitude, Deadly Tempest, Cursed Rack, Commit // Memory, Collective Brutality, Cloud Key, Breena the Demagogue, Blood Lust, Barbed Sextant, Aura Gnarlid.
- Mécanismes : taille maximale de main fixée appliquée dans l'ordre d'horodatage, retirer du combat et désigner un nouveau blocage, sort contré remis à une position de la bibliothèque, choix d'un type de carte à l'arrivée, noms distincts dans une zone, lien durable entre une source et le permanent qu'elle a ramené, capacités différées créées par une capacité de mana (603.7), « ne peut pas être bloquée par une créature de force inférieure ».

### Fait en v0.50.0

- Cartes : Nine Lives, Nighthawk Scavenger, Nashi, Mirri Weatherlight Duelist, Silent Arbiter, Melek, Master of Cruelties, Kindred Dominance, K'rrik, Juxtapose, Jeskai Infiltrator, Jareth, Incubation Druid, Increasing Devotion, Grenzo, Greater Gargadon.
- Mécanismes : payer {B} avec 2 PV (K'rrik ; un paiement en PV exige désormais d'avoir ces PV, 119.4), nombre maximal d'attaquants et de bloqueurs, échange de contrôle des permanents de plus grande valeur de mana, manifester les cartes exilées par le même effet, « lancé depuis un cimetière », capacité activée depuis l'exil sur une carte suspendue.
- Correction : Sigarda empêche aussi les sacrifices différés et ceux de Balance imposés par un adversaire.

### Fait en v0.49.0

- Cartes : Storm Entity, Stangg, Soulherder, Slave of Bolas, Slaughter the Strong, Sindbad, Sigarda Host of Herons, Searing Blaze, Runed Halo, River of Tears, Rite of Flame, Reins of Power, Phyrexian Obliterator, Odric Master Tactician.
- Mécanismes : « tes permanents ne peuvent pas être sacrifiés par l'effet d'un adversaire », protection d'un joueur contre un nom choisi, garder des créatures jusqu'à une force totale, choix des bloqueurs par un autre joueur, effets durables liés à leur source, mana conditionnel au terrain joué ce tour, compteurs « pour chaque autre sort lancé ce tour ».

### Fait en v0.48.0

- Cartes : Vraska Golgari Queen, Ugin the Ineffable, Tymna, Turnabout, Tromokratis, Triskaidekaphobia, Trinisphere, Treasure Keeper, Thousand-Year Elixir, Thawing Glaciers, Sunforger, Subtlety.
- Mécanismes : plancher de coût des sorts appliqué après augmentations et réductions (601.2f, Trinisphere), joueurs désignés par leurs points de vie, blocage par toutes les créatures (Tromokratis), révélation jusqu'à une carte puis lancement gratuit, capacités {T} activables malgré le mal d'invocation, coût « détache la source », sort remis au-dessus ou au-dessous de la bibliothèque, carte exilée face cachée liée à un jeton (Ugin).
- Corrections : Caged Sun ne comptait que les capacités de mana avec {T} ; une Aura mise sur le champ de bataille par un effet pouvait s'attacher à un terrain sous Consecrate Land (303.4i).

### Fait en v0.8.0 et v0.9.0
- Maîtrise de la terre, de l'eau, de l'air et du feu (701.65 à 701.67, 702.189), Star Trek (téléportation, assimilation, renforcer Jace, faire face à un dilemme 700.17), ruse, grabuge, toile, harmonisation, équipe.
- Attacher (701.3), copies avec exceptions et durée (707.2, 707.9), phases supplémentaires (500.8).
- Mots-clés : palier, surenchère, déluge funèbre, démonstration, épopée, dissimulation, dragage, miracle, imminence, coût additionnel au choix.
- Restrictions d'activation (602.5b) : une fois par tour, une fois par partie, épuisement, pendant ton tour, phases précises, premier combat, sous condition, activable par un autre joueur.
- Déclencheurs : capacités d'état (603.8), « bloque ou est bloquée par une créature », « n'est pas bloquée », « se dégage », « tu actives une capacité », « devient la cible de » (sorts seulement, première fois du tour, par toi ou un adversaire).
- Coûts : retirer des marqueurs au choix parmi plusieurs permanents.
- Effets : sacrifier tout ce qui correspond, révéler des cartes de sa main, nombre de noms différents.

### Fait en v0.10.0
- Prévenir la prochaine blessure d'une source choisie (Circle of Protection, 615.7), branches conditionnelles plus variées, valeurs « si… alors N, sinon M ».
- Filtres : entré ce tour-ci, modifié (700.9), attaché à…, contrôlé par le joueur de l'événement ou de la cible.
- Joueurs et objets liés à l'événement : défenseur, contrôleur de l'attaquant, du bloqueur ou de la source, cible du déclencheur, attaquants.
- « Ne peut pas bloquer » accordé par un effet, terrains supplémentaires et taille de main dans les effets, mana pour un autre joueur et mana qui reste jusqu'à la fin du tour.
- Affrontement (701.30), déplacer des marqueurs, déclencheurs « se transforme » et « attaque un seul joueur », relancer une carte retenue en payant, sorts qui se mélangent dans la bibliothèque, éclipses (exiler puis renvoyer).
- Corrigé : 86 cartes perdaient la fin de leur effet quand Forge plaçait un « nettoyage » au milieu de la chaîne (par exemple, Blur ne faisait pas piocher).

### Fait en v0.11.0
- Statiques qui touchent l'objet auquel la source est attachée (Animate Artifact), filtre « contrôlé par le joueur en cours » (Typhoon), nombre de permanents entrés ce tour-ci.
- Défausse et sacrifice en quantité variable, marqueurs de joueur de tout type, traversée de terrain accordée par un effet.
- Choix proposés à un autre joueur (cycle des Torment), regarder le dessus : « autant que tu veux », reste sur le dessus, ordre aléatoire, carte mise engagée ou en bibliothèque.
- Corrigé : regarder le dessus avec « toutes les cartes X » prenait aussi les cartes qui ne correspondaient pas.
- Ignoré à raison : les indications pour l'IA de Forge, qui n'ont pas d'effet de jeu.

### Fait en v0.12.0
- Capacités de mana déclenchées « ajoute un mana du même type » (Mana Flare, Heartbeat of Spring) et déclencheurs « quand un terrain est engagé pour du mana » (Manabarbs).
- Manifester (701.40) : créature 2/2 face cachée, retournable pour son coût si c'est une carte de créature, ou pour son coût de mue ou de déguisement.
- Jetons créés attachés à une cible ou à un objet retenu (Auras et Équipements jetons).
- Corrigé : « toutes les créatures deviennent… » (AnimateAll) ignorait sans le dire les capacités, déclencheurs, couleurs, pertes de capacités et retraits de mots-clés. Tout est maintenant traduit ou signalé.

### Fait en v0.47.0

- Cartes : Crackling Doom, Consecrate Land, Combat Celebrant, Caged Sun, Accumulated Knowledge, Angel of Serenity, Baral, Blaze of Glory, Winds of Abandon, Wild Ricochet, Whip of Erebos, Wedding Ring.
- Mécanismes : sacrifice de la créature de plus grande force, « les Auras ne peuvent pas enchanter » (704.5m, 303.4j), épuisement qui touche les autres attaquants, événement « sort contré », bloquer chaque attaquant si possible (509.1c), exil si le permanent quitte le champ de bataille (614.1a), recherche par contrôleur d'après le dernier état connu.
- Corrections : 231 cartes « +X/+X ou -X/-X jusqu'à la fin du tour » recalculaient X en continu au lieu de le fixer à la résolution (608.2h ; Silvergill Douser, Bloodthirsty Ogre...) ; Boromir contrait tout sort adverse sans vérifier « sans mana dépensé » ; Gauntlet of Power ne donnait jamais son mana supplémentaire.

### Fait en v0.46.0 (reprise après la perte du traducteur)

- Organisation : le traducteur Forge vers JSON ayant été perdu, la base de cartes (www/db) devient la source de vérité ; les cartes sont désormais corrigées une par une dans tools/cards, le moteur source est dans tools/lab, le kit de développement et les tests dans tools/dev. Tout est versionné dans ce dépôt.
- Cartes : Liliana of the Dark Realms, Lich, Lavinia, Keeper of the Accord, Ikra Shidiqi, Guardian Project, Grafdigger's Cage, Giver of Runes, Ghazbán Ogre, Fractured Identity, Ezuri's Predation, Djinn Illuminatus, Disrupt Decorum, Dack Fayden, Cut a Deal, Crippling Fear.
- Mécanismes : « 0 PV sans perdre » distinct de « ne peut pas perdre », gain de vie remplacé par une pioche, valeur de mana comparée au nombre de terrains, « ne peut pas arriver depuis le cimetière ou la bibliothèque », protection contre l'incolore, copie d'après le dernier état connu, combats par paires, réplique accordée, joueur en tête en points de vie, « pas du type choisi », cibles du sort déclencheur.
- Correction : Lich's Tomb, Marina Vendrell's Grimoire, Pact Weapon et Georgiou ne pouvaient plus perdre du tout (poison compris) au lieu de seulement survivre à 0 PV.

### Fait en v0.45.0 (vers 100 % : dix-septième lot, cartes populaires une par une)

- Cartes : Unlicensed Disintegration, les Battlemage d'Apocalypse et de Planeshift (kickers multiples), Simian et Elvish Spirit Guide (mana depuis la main), Soul Snare, Mirror Match, Ramos Dragon Engine, Shared Animosity, Orim's Thunder, Padeem, Phyrexian Processor, Martial Impetus, Nicol Bolas Dragon-God, Nesting Grounds, Sigil of Valor.
- Mécanismes : kickers multiples comme coûts optionnels distincts (702.33), capacité de mana activée depuis la main, nombre de couleurs du sort lancé, « autre que l'attaquant » et « partage un type avec lui », « attaque un adversaire » (508.1b), « attaque seule » (506.5), valeur de mana de la cible du premier effet, « plus haute valeur de mana parmi tes permanents », vie payée en arrivant, chaque adversaire choisit une carte de sa main ou un permanent.
- Correction : « attaque seule » était ignoré (Sigil of Valor se serait déclenché à chaque attaque).

### Fait en v0.44.0 (vers 100 % : seizième lot, cartes populaires une par une)

- Cartes : Time Vault, Vigor, Together Forever, Sulfuric Vortex, Sword of War and Peace, Skullwinder, Plaguecrafter, Pariah, Second Harvest, Rubinia Soulsinger, Millikin, Narset Parter of Veils, Leovold, Nicol Bolas Planeswalker, Meren of Clan Nel Toth, Lethal Scheme, Anger of the Gods, Banefire, Adeline, Xenagos et les dieux bicolores de Theros (dévotion à deux couleurs), Chandra's Ignition, Collective Effort, Elixir of Immortality, Earthbind.
- Mécanismes : sauter son tour (Time Vault, 614.10), « ne gagne pas de PV », limite de pioche par tour (121.2), coût « meule N », défausse à défaut de sacrifice (701.21a), redirection vers la créature enchantée (614.9), durées « tant que la source reste engagée » (Vedalken Shackles, Helm of Possession), connive avec choix de la carte défaussée (701.50a), créatures ayant convoqué, X seuil rendant un sort incontrable et ses blessures non prévenables (Banefire), exil des créatures blessées qui mourraient (Anger of the Gods), créature ciblée comme source des blessures, escalade payée en engageant des créatures.
- Corrections : bonus « +X/+X, X = force de la cible » qui se recalculait (Xenagos donnait +3/+6), connive défaussait toujours la dernière carte piochée, une capacité de mana ciblée n'est pas une capacité de mana (605.1a).
- Repassées honnêtement en manuel : Evangelize, Preacher (choix de la cible par l'adversaire ignoré), Radiant Lotus, The Warring Triad (mana ciblé).

### Fait en v0.43.0 (vers 100 % : quinzième lot, cartes populaires une par une)

- Cartes très réimprimées : Primal Clay, Power Surge, Power Leak, Fastbond, Invigorate, Heirloom Blade, Mystic Confluence, Cavern of Souls, Yuriko, Winds of Rath, Coveted Jewel, Hurkyl's Recall, Veteran Bodyguard, Rock Hydra, Worship, Erg Raiders, The Mimeoplasm, Reins of the Vinesteed, Skyclave Apparition, Oreskos Explorer, Oblivion Stone, Kazuul, Mangara, Mana Drain, Juniper Order Ranger, Corpse Augur.
- Mécanismes : terrains illimités (305.2), coûts « un adversaire gagne N PV » (119.7), mana « ce sort ne peut pas être contré », ninjutsu du commandant, plancher de points de vie (Worship, Angel's Grace), Auras qui reviennent attachées à un hôte légal (303.4f), redirection vers soi tant que dégagée, retrait de marqueurs par blessure prévenue, paliers de niveau à marqueurs, attaques visant toi ou tes planeswalkers, mana différé à la prochaine phase principale.
- Corrections : « ajoute X mana » avec X = 0 ajoutait 1 mana ; la condition « compte » sur la carte elle-même ignorait ses autres critères (Erg Raiders) ; Angelic Destiny ne retrouvait pas son Aura au cimetière.
- Repassées honnêtement en manuel (Aura revenant sans hôte) : Eagle's Rescue, Gryff's Boon, Gift of Immortality, Next of Kin.

### Fait en v0.42.0 (vers 100 % : quatorzième lot, cartes populaires une par une)

- Cartes très réimprimées : Balance (et Balancing Act, Restore Balance), Animate Dead, Path of Ancestry, Power Sink, Arcane Denial, Mishra's Factory, Windfall, Return to Dust, Krosan Verge, Dragon Whelp, Black Vise, Channel, Steel Hellkite, Whirling Dervish, Duplicant, Mana Short, Nether Shadow, Opal Palace, Terastodon, Rakdos Charm, Instill Energy, Fog Bank, Idol of Oblivion, Berserk, Syr Konrad, Spinerock Knoll, Simulacrum, Personal Incarnation, Library of Leng, Corrupt.
- Mécanismes : nombre de cibles fixé à l'annonce (601.2c), cibles joueur conditionnelles, « choisis l'un des permanents ciblés » (Cannibalize, Barrin's Spite), recherche « une carte par critère », remplacements d'arrivée des sorts lancés (Runadi, Dark Intimations), « arrive sous ton contrôle » (Gather Specimens), imprint par exil depuis la main (Masked Bandits), Aven Mindcensor, Thick-Skinned Goblin, pioches « jusqu'à N », mana limité à l'identité du commandant (Command Tower), défausse remplacée (Library of Leng), blessures subies ce tour.
- Corrections : « sauf si son contrôleur paie » demandait le paiement au lanceur du contre (Mana Leak et apparentées), Portcullis ne rendait jamais la créature, Command Tower produisait toutes les couleurs, les pioches « jusqu'à » étaient forcées.
- Repassée honnêtement en manuel : Mirrormind Crown.

### Fait en v0.41.0 (vers 100 % : treizième lot, missions courtes en parallèle)

- Choix et modes : modes à nombre variable ou à joueurs distincts, mot-clé lié à une couleur ou un type choisi, choix générique à effet continu, dilemme du conseil (VoteNum), choix du méchant (701.55), vote pour des cartes (Council's Judgment), charmes réflexifs, offres tentantes (Tempt with...).
- Coûts et permissions : coûts alternatifs conditionnels ou accordés (Fist of Suns, Defilers), jouer les cartes exilées par une source, gagner suspend, « paie pour dégager » (Magnetic Mountain), sacrifice de la source du déclenchement, « ne peut pas être lancé » selon le joueur, conversion de mana, mana à déclencheur quand il est dépensé (106.12), mana dépensé pour lancer (Prossh, Jeleva), mana de Trésor dépensé, crime commis (700.13).
- Mécanismes : phasing généralisé, recruter, provoquer, conjurer, radiation (728.1), donjons terminés, aventures, détention de contrôle de tous les objets d'un joueur, contrôle rendu ou distribué au hasard (Scrambleverse), Intuition et Gifts Ungiven, position dans la bibliothèque (dessous, N-ième, Terminus).
- Statiques et remplacements : statiques actives depuis le cimetière (Valor, Wonder, Anger), force comptée autrement pour l'équipage, remplacements accordés par animation, « exil à la place de mourir », marqueurs d'arrivée conditionnels (Adamant), remplacements d'arrivée depuis le cimetière (Dearly Departed), retourner face cachée, boucliers « la prochaine fois » durables, prévention suivie d'un marqueur.
- Corrections de cartes déjà comptées automatisées : « quand tu lances ce sort » ne se déclenchait jamais (Kozilek, Butcher of Truth), déclencheurs « bloquée par » qui ignoraient le bloqueur (Wall of Frost et une trentaine), « jusqu'à N » et défausses facultatives traitées comme obligatoires, filtres « cette carte ou un autre X » qui se déclenchaient sur n'importe quoi, Smoldering Egg qui se transformait trop tôt, Illusory Angel, le mana d'un déclencheur ajouté deux fois, Path to Exile (c'est bien le contrôleur ciblé qui cherche).
- Repassées honnêtement en manuel : une quarantaine de cartes dont une partie de l'effet était ignorée (Coercive Portal, Glacierwood Siege, Blizzard Specter, Dragonlord Kolaghan, Gonti, Apple of Eden, Chandra Awakened Inferno...).

### Fait en v0.40.0 (vers 100 % : douzième lot, troisième vague parallèle)

- Mots-clés : fusion (702.102), hanter (702.55), cycle Chain (Chain Lightning et apparentées), flash pour les capacités d'équipement et de loyauté, « descendu ce tour » (700.11), « doit attaquer » un joueur précis.
- Valeurs et filtres : PV perdus par les adversaires ce tour, permanents sacrifiés ce tour, « n'a pas attaqué ce tour », surnoms (NICKNAME), équipe traitée comme « tu contrôles », regarder un nombre variable de cartes.
- Prévention : « la prochaine fois qu'une source t'infligerait des blessures » (y compris en combat), prévention suivie du retrait d'un marqueur (les Phantom, Phyrexian Hydra, Unbreathing Horde).
- Remplacements et statiques : pioche remplacée par un effet durable (Words of Worship, Plagiarize), cartes en cimetière non ciblables (Ground Seal), coût pour bloquer (Hipparion, Heat Wave), défausse causée par un adversaire (Psychic Purge et les autres), renvoi en main d'un sort ou d'un permanent ciblé (Venser, Unsubstantiate).
- Correction : Cloud of Faeries et apparentées dégageaient leur propre source au lieu des terrains.
- Repassées honnêtement en manuel (une partie de l'effet était ignorée) : Temper, Test of Faith, Candles' Glow, Sacred Boon, Scars of the Veteran, Acolyte's Reward, Wojek Apothecary, Shriekwood Devourer.

### Fait en v0.39.0 (vers 100 % : onzième lot, deuxième vague parallèle)

- Valeurs et conditions : marqueurs d'expérience et de poison comme valeur, regard et surveillance variables (701.22b), attaquants comptés selon le filtre du déclencheur, condition « vide », permanent sacrifié pour payer le coût, conditions sur les adversaires (plus petite ou plus grande valeur, pièges), choix d'un type de carte, choix génériques et « à moins que » demandés pendant la résolution.
- Statiques et mots-clés : traversée ignorée, interdiction de jouer des terrains, provocation statique, détention, une carte par catégorie parmi les cartes regardées, course libre, flash avec sacrifice au nettoyage, fendre, mettre ou retirer un marqueur, protection décrite par un filtre, changement de texte (Alter Reality), mots-clés de joueur dans les effets durables.
- Corrections de cartes déjà comptées automatisées : conditions de mana dépensé ignorées (Firespout et une vingtaine d'autres), sacrifice « tu peux » fait d'office, « tu peux mettre une carte de ta main » sans question, coûts « sacrifie un permanent non-terrain » qui ignoraient la restriction, protections à filtre jusqu'ici sans effet.
- Repassées honnêtement en manuel : Ogre Savant, Steamcore Weird (condition de mana dans un déclenchement).

### Fait en v0.38.0 (vers 100 % : dixième lot, premier lot en parallèle)

- Effets : défausse de tout ce qui correspond dans une main révélée (Amnesia, Persecute), capacités statiques accordées par animation, suspecter (701.60), mana « reflété » avec filtre (Chrome Mox, Plaza).
- Mots-clés et coûts : réplique et escouade à coût non-mana, conspiration (702.95), aide (702.132a), équiper à coût non-mana, « dépenser N » (700.14), taxes d'attaque variables et phyrexianes, flashback, rappel et rebond accordés, mots-clés paramétrés accordés (toxique, afterlife, entretien cumulatif...).
- Choix et mémoire : main révélée mémorisée (Inquisition, Brain Pry), cibles joueur sous condition, nombre de cibles variable (Battlefront), nombre de cartes à choisir variable ou au hasard, « joueur que tu choisis contrôle », conditions « ou ».
- Conditions et statiques : puissance totale (Formidable) et puissances différentes (Coven), redirections de blessures (614.9), sort renvoyé en main sans être contrecarré, piles de permanents (700.3), « sauf si n'importe quel joueur paie ».
- Corrections de cartes déjà comptées automatisées : Gray Merchant, Kokusho, Exsanguinate (« vie perdue de cette façon » valait 0), Mind Funeral et Balustrade Spy (carte trouvée envoyée en main), 14 cartes « regarde le dessus » (reste au fond au lieu de la main), Persecute et Void (couleur ou nombre choisi ignoré), Wand of Denial, Rhystic Tutor et une vingtaine de « sauf si » qui s'appliquaient à l'envers, Gisa (exilait aussi tes créatures), filtre « non mémorisé » qui n'excluait rien.
- Repassées honnêtement en manuel ou partiel (effet jusqu'ici ignoré) : Idol of Endurance, Storm of Souls, Death in Heaven, Jaya Ballard, Quintorius, Glimpse the Cosmos, Eelectrocute, Kumano's Blessing.

### Fait en v0.37.0 (vers 100 % : neuvième lot)

- « Au début de la prochaine étape de fin, exile / sacrifie / renvoie-le » générique (603.7) : Goryo's Vengeance, Sneak Attack, Through the Breach, Puppeteer Clique, Coalstoke Gearhulk... Ces cartes étaient comptées automatisées alors que l'effet différé était ignoré : il est maintenant réellement appliqué.
- « Au début de TA prochaine étape de fin » distingué de la prochaine étape de fin de n'importe qui (Come Back Wrong, Haunted House).
- Correction : une créature détruite puis ramenée (« si une carte est mise au cimetière de cette façon ») n'était pas retrouvée ; le message indique maintenant sous quel contrôle elle revient.
- Les permanents mis sur le champ de bataille depuis la main ou le cimetière sont suivis comme nouveaux objets (400.7) pour les effets différés.
- Interne : kit de développement (scripts silencieux, aide-mémoire, base de régression) pour travailler par lots parallèles.

### Fait en v0.36.0 (vers 100 % : huitième lot)

- Correction : les cartes défaussées n'étaient pas retenues, donc « pour chaque carte défaussée ainsi », « autant que de cartes défaussées », « la valeur de mana de la carte défaussée » valaient 0 (96 cartes automatisées concernées : Blast of Genius, Jaya Ballard, Gerrard's Verdict, Incendiary Command, Mishra's Command...). Même chose pour les cartes meulées retenues.
- Compter les objets retenus qui ont une caractéristique (« pour chaque carte de terrain défaussée ainsi ») : Gerrard's Verdict, Oona, Goblin Charbelcher, Song of Blood...
- « Attache l'Équipement ciblé à la créature ciblée » : Brass Squire, Kor Outfitter, Auriok Windwalker, Halvar, Aura Finesse...

### Fait en v0.35.0 (vers 100 % : septième lot)

- « Mise au cimetière depuis le champ de bataille ce tour-ci » : Grim Return, Brought Back, Second Sunrise, Faith's Reward, No Rest for the Wicked, Gleancrawler, Moira...
- Déplacement groupé « toutes les cartes [ainsi] dans [zone] ».
- Nombre de modes variable : kicker (« choisis-en autant que tu veux », Inscriptions), équipe (Atlantis Attacks...), coût supplémentaire facultatif (Pyrrhic Strike), X modes (Doomsday Confluence), commandant (Drown in Dreams, Klauth's Will).
- Journal : « 3 cartes du cimetière » au lieu de « de le cimetière », accord singulier/pluriel.

### Fait en v0.34.0 (vers 100 % : sixième lot)

- Correction : une recherche « jusqu'à X cartes » avec X = 0 bloquait l'écran de choix (question à 0 carte).
- « Si une créature devait arriver sans avoir été lancée, exile-la à la place » (614.1a) : Containment Priest, Hallowed Moonlight (jetons compris), Mistcaller.
- Payer autant de mana qu'on veut pendant la résolution : « Join forces » (Minds Aglow, Collective Voyage, Alliance of Arms, Shared Trauma, Mana-Charged Dragon), Liege of the Hollows.
- « A toutes les capacités activées de [cartes] » : Necrotic Ooze, Experiment Kraj, Dark Impostor, Patchwork Crawler, Hazel's Brewmaster... (capacités de mana comprises, « ~ » désigne la créature qui les gagne, 113.7a).

### Fait en v0.33.0 (vers 100 % : cinquième lot)

- Correction : les filtres « avec tel mot-clé » ne reconnaissaient pas les mots-clés à paramètre (Morph {2}{W}{W}, Cycling {2}, Toxic 1...). 35 cartes concernées (Backslide, Weaver of Lies, les cartes « créature avec la toxicité »...).
- Plusieurs jetons différents créés par le même effet : Wurmcoil Engine, Bestial Menace, Reckoner Bankbuster, Wurmcoil Larva...
- « Devient la cible » étendu : toi ou tes permanents (Leyline of Combustion, Amulet of Safekeeping, Dormant Gomazoa), créature enchantée ou équipée (Fractured Loyalty), « une ou plusieurs fois » (un seul déclenchement par sort), capacités seulement, contrôleur du sort qui cible (Unsettled Mariner, Diffusion Sliver).
- Retourner face cachée / face visible par un effet (708.2, 708.8) : Backslide, Break Open, Weaver of Lies, Ixidor, Master of the Veil...
- Marqueurs supplémentaires en quantité variable à l'arrivée (Bloodspore Thrinax).

### Fait en v0.32.0 (vers 100 % : quatrième lot)

- Correction : « exile la carte ciblée et retiens-la » ne retenait rien (26 cartes automatisées concernées, dont Dimir Doppelganger, Dead Reckoning, Emperor of Bones, Cauldron Dance, Liliana, Heretical Healer).
- Attractions (717, 701.51, 701.52) : paquet d'Attractions à part dans la zone de commandement (rangé automatiquement à l'import du deck, mélangé, nombre minimum signalé), ouvrir une Attraction, jet pour visiter au début de la phase principale précombat, capacités « Visite », casse des Attractions (717.6). Numéros allumés : ceux de la première version connue de chaque carte. Prix (« claim the prize ») pas encore géré.
- Déclenchements supplémentaires façon Panharmonicon : mort d'une créature (Drivnod), gain de PV (Dr. Beverly Crusher), pioche, blessures, ciblage, capacités d'un type de permanent (Delney, Chief of the Wilds, Clara Oswald, Annie Joins Up...).
- Capacités de mana déclenchées avec choix de couleur, couleur choisie ou quantité variable : Fertile Ground, Utopia Sprawl, Gauntlet of Power, Elvish Guidance, Verdant Haven...
- « Devient une copie, sauf qu'elle a cette capacité » (707.9b) : Dimir Doppelganger, Cryptoplasm, Cemetery Puca... et copies qui gagnent des capacités ou des déclencheurs.

### Fait en v0.31.0 (vers 100 % : troisième lot)

- Correction : « jusqu'à une carte ciblée » dans un cimetière exigeait une cible (Pull from the Deep, Retrieve, Fates' Reversal...). La cible est maintenant facultative.
- Dégagement limité (502.3) : Winter Orb, Smoke, Static Orb, Stoic Angel, Damping Field... Le joueur actif choisit lesquels dégager.
- « Choisis..., puis sacrifie / détruis le reste » : Cataclysm, Cataclysmic Gearhulk, Global Ruin, Keldon Firebombers, Razia's Purification, Single Combat, Duneblast, Sundering Titan... Un même permanent peut compter pour plusieurs types (règle vérifiée sur Scryfall).
- Sorts à trois groupes de cibles ou plus (115.1d) : Decimate, Cone of Flame, Incremental Growth, All Suns' Dawn, Reconstruct History... « Une autre cible » est vérifiée sur l'ensemble des groupes.
- « Assigne ses blessures de combat comme si elle n'était pas bloquée » : Thorn Elemental, Lone Wolf, Deathcoil Wurm, Predatory Focus... (case à cocher dans le panneau des blessures).
- « Partage un type de créature avec » : Coat of Arms, Alpha Status, Mistform Warchief, Stoneforge Masterwork... (changelin compris).
- « Chaque joueur choisit » une option, à tour de rôle (Lim-Dûl's Hex).

### Fait en v0.30.0 (vers 100 % : deuxième lot)

- Blessures excédentaires (120.4a) : Goblin Negotiation, Unleash the Inferno...
- Passer son tour (500.11, Meditate, Chronatog) et passer une étape ou une phase : prochaine étape de pioche ou de dégagement, toutes les phases de combat du prochain tour (False Peace, Fatespinner, Avizoa, Stonehorn Dignitary...).
- Durées « tant que tu contrôles ~ » (Dungeon Geists, Shipbreaker Kraken) et « jusqu'à la fin de ton prochain dégagement » (Deep Spawn).
- Restrictions de combat accordées par un effet continu : « attaque seule », « doit être bloquée », « toutes les créatures capables de la bloquer le font » (Errantry, Tempting Licid...).
- Éveil (702.113a) : coût alternatif, terrain ciblé avec marqueurs +1/+1 qui devient une créature Élémental 0/0 avec la célérité.
- Chiffrement (702.99) : le sort s'encode sur une créature ; à chaque blessure de combat infligée à un joueur, copie lançable gratuitement.
- « Lançable comme s'il avait le flash en payant un coût de plus » (Ghitu Fire, Breaking Wave...).

### Fait en v0.29.0 (vers 100 % : premier lot de mécanismes généraux)

- Marqueurs bouclier (122.1c) : ils n'avaient aucun effet. Ils empêchent maintenant les blessures et la destruction ; des blessures de combat simultanées ne retirent qu'un marqueur.
- « Les blessures ne peuvent pas être prévenues » (Flaring Pain, Stomp, Whippoorwill...) : bouclier, protection et effets de prévention ignorés.
- Apprendre (701.48a) : Leçon prise dans la réserve, ou défausser puis piocher (aucune carte hors de la partie en Commander).
- Terrains de stockage et batteries de mana : X choisi en retirant des marqueurs.
- « Arrive avec des marqueurs et [mot-clé] si kické » (Benalish Lancer, Kavu Titan...).
- « Tant que ~ reste engagé » (Phyrexian Gremlins, Ice Floe...), « ne se dégage pas » posé par un effet.
- « Le joueur ciblé ne peut pas lancer de sorts » (Orim's Chant), « chaque fois que tu défausses une ou plusieurs cartes » (Inti).
- Valeurs : nombre de forces différentes (Golden Ratio, coven), force totale dans les conditions (Mosswort Bridge), valeur de mana du sort contrecarré (Overwhelming Intellect).

### Fait en v0.28.1 (optimisation : grands plateaux et combos)

- Application : les permanents identiques sont regroupés en une pile « ×N » (jetons d'un combo, terrains de base). Le laboratoire caché n'est plus redessiné derrière la partie : affichage d'un plateau de 1 000 jetons environ 15 fois plus rapide.
- Moteur : un seul calcul de l'état par événement, index des capacités statiques par type, valeurs copiables calculées à la demande, jetons créés ensemble annoncés en un seul lot, traces des layers calculées seulement pour l'affichage du laboratoire. Le combo Miirym + Astral Dragon + Parallel Lives passe de plus de 3 minutes à environ 25 secondes dans le banc de test (navigateur réel plus rapide).
- Laboratoire : listes « attacher à » et « marqueur capacité » remplies à l'ouverture (il y en avait 90 000 options pour 300 permanents).
- Limite de table relevée : 128 jetons par création, 1 000 permanents.
- Vérifié en jeu : Kinnan + Basalt Monolith (mana infini), Niv-Mizzet, Parun + Curiosity (boucle pioche / blessure).

### Fait en v0.28.0 (suite de la septième demande : remplacements facultatifs, formats, autocollants)

- Remplacements facultatifs (614.1a, Pulmonic Sliver) : le choix est maintenant posé dans tous les cas, y compris pendant le paiement d'un coût ou une action du joueur (l'action est rejouée avec la réponse). Plus aucune application « par défaut ».
- Formats : Commander (40 PV), Construit (20 PV) et Limité / draft (20 PV). La réserve (sideboard) des listes est gardée hors de la partie (400.11a) ; en Commander elle n'est pas utilisée et les effets qui vont chercher d'autres cartes hors de la partie ne fonctionnent pas (règle 11 du Commander). Import Moxfield et Archidekt : réserve reconnue, « maybeboard » ignoré.
- Cartes « hors de la partie » : souhaits (Burning Wish, Living Wish, Golden Wish, Glittering Wish, Death Wish, Cunning Wish, Wish), Karn, the Great Creator, Vivien, Arkbow Ranger, Coax from the Blind Eternities, Research // Development, Frontier Explorer, etc. (une quinzaine de cartes passées automatisées).
- Cartes de draft (Conspiracy) : étape « avant de mélanger ton deck » en Limité pour Volatile Chimera, Arcane Savant, Caller of the Untamed (les cartes exilées sont marquées et retrouvées par leurs capacités).
- Autocollants (123, Unfinity) : 48 feuilles traduites (noms, illustrations, capacités, force et endurance), trois feuilles au hasard par joueur (123.2a), marqueurs ticket, coût en tickets, position du mot dans le nom (123.6b), couche 3 pour les noms, couche 6 pour les capacités, couche 7b pour la force et l'endurance, autocollants perdus en zone cachée et gardés en zone publique (123.5), non copiés (123.1). 38 des 41 cartes à autocollants sont automatisées (dont Clandestine Chameleon). Restent : Costume Shop et Command Performance (attractions, non gérées), « Name Sticker » Goblin (version MTGO). 6 autocollants de capacité sur 98 restent à appliquer à la main.
- Bug caché corrigé : « chaque fois que tu lances un sort qui cible ... » (Héroïque et une centaine de cartes) se déclenchait pour n'importe quel sort, la cible n'était pas vérifiée.
- Combos de Miirym (page EDHREC, 100 combos) : les jetons créés par copie et une dizaine d'autres effets (myriade, incubation, embaumer, Rite of Replication...) ignoraient Parallel Lives, Doubling Season, Chatterfang, Divine Visitation. Tous passent maintenant par les remplacements de création de jetons (111.1, 614.1a). Limite de table pour les combos exponentiels : 64 jetons par création et 400 permanents, le journal donne le vrai nombre.
- Les 14 cartes non automatisées de ces 100 combos le sont maintenant : Rite of Replication, Devastating Onslaught (nombre de copies variable), Cloudstone Curio, Food Chain (exiler un permanent comme coût), Dracogenesis et Squee (permissions sur plusieurs zones), Phantasmal Image, Machine God's Effigy, Evil Twin (copies avec capacités ajoutées), Vrondiss (lancers de dés), Wrathful Red Dragon (source des blessures, dernière information connue), Dragonhawk (« jusqu'à ta prochaine étape de fin »), Mechanized Production, Swashbuckler Extraordinaire, Marang River Regent (cartes présage, 721).
- Bug caché corrigé : les capacités de mana à quantité variable produisaient un seul mana (Gaea's Cradle, Cabal Coffers, Urza's Tower, Soldevi Adnate...). Environ 190 capacités concernées ; 8 cartes repassent à la main faute de traduction exacte.
- Bug caché corrigé : un déclenchement différé « ces cartes » (RememberObjects) ne retrouvait pas les cartes déplacées.
- Filtres « nommée X » et « points de vie » ajoutés : environ 180 cartes passent automatisées (Squadron Hawk, Plague Rats, Death Wish, Doomsday...).
- Bug caché corrigé : les filtres « carte que tu possèdes + autre propriété » dans les cimetières, l'exil, la main et la réserve perdaient leur séparateur.

### Fait en v0.27.0 (septième demande du suivi des cartes : 124 cartes, groupe terminé)

- Choix de carte hors du champ de bataille (44 cartes) : nouvelle action générale « choisir dans une zone » (cimetière, main, exil, bibliothèque, zone de commandement ; joueur qui choisit, propriétaire, au hasard, « jusqu'à N », une carte de chaque sorte, cartes ciblées, exilées avec la source, mémorisées ou imprimées), conditions sur la carte choisie, « toutes les autres cartes » (Monomania, Noxious Vapors, Worldpurge), devinettes posées au moment de l'effet (Master of Predicaments, The Seventh Doctor), Forgotten Lore et Shrouded Lore, Sylvan Library, Manifold Insights, Stronghold Gambit, Kefka, Jetsam, Stinging Study, Eumidian Wastewaker, Chief Montgomery Scott, Dawnbreak Reclaimer, Bound // Determined.
- Statiques (41 cartes) : blocage de plusieurs créatures (CanBlockAny / CanBlockAmount), champion, remplacements accordés (Pulmonic Sliver au choix, Scion of Halaster, Master Chef, Bewitching Leechcraft), Blood Sun, Zilortha (blessures mortelles selon la force), Fealty to the Realm (le monarque contrôle), gain des capacités activées d'un autre objet (Quicksilver Elemental, Kasmina, Scheming Fence, Locus of Enlightenment), Volrath's Shapeshifter.
- Coûts particuliers (39 cartes) : surpuissance, vantardise, ninjutsu, retourner face visible, prévoir à tout moment, coûts additionnels imposés (Drought, Terror of the Peaks, Brutal Suppression, Tithe Taker, Carth), Damping Sphere, Thran Portal, contempler, réunir des preuves, « autant que tu veux » avec réduction (Marches, Explosive Singularity), Close Encounter, Soul Immolation, réduction appliquée aussi à X.
- Salles (Room) : portes verrouillées et déverrouillées, déverrouillage en action spéciale, déclencheurs « quand tu déverrouilles cette porte » et « salle entièrement déverrouillée », caractéristiques combinées des portes ouvertes.
- Bugs cachés corrigés (cartes comptées automatisées à tort) : terrains « arrive engagé sauf si » (113 cartes) ; painlands et Ancient Tomb sans blessures ; capacités de mana avec coût ou effet en plus ignorés (maintenant gérés ou signalés) ; coûts hybrides lus comme génériques (663 cartes) ; vantardise et surpuissance sans restrictions ; cibles « valeur de mana X ou moins » sans X ; choix « en arrivant » jamais posés pour un terrain joué ; copies sans les capacités activées de l'original ; cartes scindées sans caractéristiques combinées hors de la pile ; mise en jeu « sous ton contrôle » ignorée pour les déplacements groupés.

### Fait en v0.26.0 (sixième demande du suivi des cartes, groupe terminé)
- Les 71 cartes restantes du groupe « effet Play, cibles déclarées, cibles dans une autre zone » sont automatisées, une par une, dans un fichier de traductions écrites à la main (patch/custom2.py).
- Moteur : la suite d'un effet attend la fin d'un « processus en cours » (608.2c) ; avant, elle s'exécutait tout de suite (Chandra, Torch of Defiance infligeait ses 2 blessures même si on lançait la carte, Djinn of Wishes exilait la carte avant qu'on puisse la jouer).
- Modes répétables (700.2d) et modes à empreintes (700.2i) : les Confluences et les Saisons étaient comptées automatisées sans pouvoir répéter un mode.
- Coûts imposés par une permission depuis n'importe quelle zone, y compris « payer des PV égaux à la valeur de mana » (Bolas's Citadel l'ignorait) et « mana de n'importe quel type ».
- Conditions d'activation (seuil, délire, métallurgie, déchaînement…) : 41 cartes les ignoraient.
- Coût de défausse d'une carte nommée (grandeur), jouer un terrain pendant une résolution, copies de cartes depuis un cimetière ou l'exil, échange de contrôle entre un sort et une créature, contrôle d'un sort, maîtrise de l'air d'un sort, changement de texte.
- Mana « quand tu dépenses ce mana » (Forger's Foundry), Aura sur une carte d'un cimetière (Spellweaver Volute), lancer face cachée (Illusionary Mask), cartes hors de la partie (Spawnsire of Ulamog), force des cartes hors du champ de bataille (The Muckslinger Gang).

### Fait en v0.25.0 (cinquième demande du suivi des cartes)
- Perte de la partie appliquée comme action basée sur un état (704.5a, b, c, 704.6c) au lieu d'un simple message, avec un déclencheur « quand un joueur perd la partie » : Curse of Vengeance automatisée (marqueurs lus en dernière information connue, 608.2h).
- Coût « mettre une carte de ta main sur ta bibliothèque » : Hidden Retreat, Penance, Tainted Specter, Leashling.
- « Les créatures qui lui ont infligé des blessures ce tour-ci » : Brine Hag.
- Nombre de kickers et valeurs selon le kicker : Chocobo Kick, Stronghold Arena, Rumbling Aftershocks.
- Harmonisation accordée au cimetière : Songcrafter Mage.
- Lancer pendant la résolution depuis plusieurs zones (Kaya the Inexorable), la carte exilée du dessus (Chandra, Torch of Defiance), une carte parmi celles révélées (Sunbird's Invocation).
- Corrigé : la valeur de mana du sort déclencheur était perdue (Powerbalance, Sunbird's Invocation et les autres « valeur de mana du sort lancé ») ; la carte défaussée (Oskar) n'était pas retrouvée hors du banc de test.
- Reste : 35 variantes d'« effet Play », 18 cibles déclarées, 15 cibles dans une autre zone, The Muckslinger Gang, Giant Albatross.

### Fait en v0.24.0 (quatrième demande du suivi des cartes)
- Malédictions : toutes automatisées sauf Curse of Vengeance (partielle : le moteur ne déclenche rien quand un joueur perd la partie). Joueur enchanté géré dans les interdictions de lancer et d'activer, les blessures, les déclencheurs et les filtres ; Accursed Witch revient transformée et attachée à un adversaire ; Curse of the Pierced Heart choisit le joueur ou un de ses planeswalkers.
- Sorts sur la pile marqués : prévention (Hallow, avec gain de vie), redirection (Reverberation), « ne peut pas être contrecarré ». Hidden Retreat reste à la main (coût « mettre une carte de ta main sur ta bibliothèque »).
- Coûts selon la façon de lancer : réductions limitées au marchandage, au rappel, au kicker, à la ruée, au flashback (Catalyst Stone, Johann).
- Mots-clés accordés en main, en exil, en bibliothèque et au cimetière : flash, miracle, prévoyance, folie, dragage, récupération, jump-start.
- Interdictions de lancer : limite par tour, vitesse de rituel, conditions de tour et de phase (Teferi, Time Raveler et Grand Abolisher étaient ignorés en silence).
- Déplacements : « sous ton contrôle », « transformée », « attachée à un joueur » (environ 134 cartes les ignoraient en silence).
- Conversion de mana (Mycosynth Lattice, Celestial Dawn).
- Lancer pendant la résolution : la carte du dessus révélée (Powerbalance, Commander Spock), la carte elle-même depuis le cimetière (Sproutback Trudge, Syrix, Thunderblade Charge), la carte défaussée (Oskar), les cartes exilées avec la source (Smirking Spelljacker).
- Corrigé : le dragage plantait à la pioche (faute de frappe introduite dans cette version, vue par la régression).
- Reste : 44 variantes d'« effet Play », 15 cibles dans une autre zone, 18 cibles déclarées non traduites, harmonie accordée, propriété Damaged.

### Fait en v0.23.0 (troisième demande du suivi des cartes)
- Malédictions : « le joueur enchanté ne peut pas gagner de vie » (Grievous Wound), « ne peut pas lancer plus d'un sort par tour » (Curse of Exhaustion, et toute limite de sorts par tour), « les créatures qui attaquent le joueur enchanté » (Curse of Hospitality), « révèle jusqu'à une créature et la met sous ton contrôle » (Curse of Unbinding). 33 malédictions sur 46.
- Correction de défauts anciens, désormais appliqués ou signalés : le contrôle gagné lors d'une révélation (Telemin Performance, Thought Dissector…), le joueur qui reçoit un effet durable (EffectOwner, une trentaine de cartes), les restrictions des « lance gratuitement parmi ces cartes » (valeur de mana, lanceur, nombre de sorts), les « lance la carte du dessus » qui ne faisaient rien (7 cartes, maintenant signalées).
- Pas fait : préventions de blessures d'un sort ciblé, cibles en exil ou sur plusieurs zones, choix de carte ou de nombre, 41 variantes de l'effet Play, Mycosynth Lattice, miracle, prévoyance, folie, flash accordés, encore, scavenge, dredge, mayhem, propriétés de sort (Bargain, Kicked…).

### Fait en v0.22.0 (deuxième demande du suivi des cartes)
- Malédictions (Aura « Enchant player », 303.4) : l'Aura s'attache à un joueur et y reste, « le joueur enchanté » dans les déclencheurs, cibles, blessures, pioches et sorts lancés, « les adversaires qui l'attaquent ». 30 malédictions sur 46 sont automatisées.
- Correction d'un défaut ancien : les conditions « attaque toi / attaque un joueur / attaque un planeswalker » (Attacked, AttackedTarget) et « blessures infligées à tel joueur » étaient ignorées ; « quand des créatures t'attaquent » (Orim's Prayer…) se déclenchait sur tes propres attaques. Les valeurs non reconnues sont maintenant signalées au lieu d'être ignorées.
- Correction d'un défaut ancien : « le type choisi » et « la couleur choisie » (Xenograft, Wild Mongrel, Prismatic Lace…, une quarantaine de cartes) n'étaient jamais remplacés par le choix.
- Cibles sur la pile : laces (« le sort ou permanent ciblé devient … », la couleur reste si le sort devient un permanent), Parallectric Feedback, Disrupting Shoal (une seule cible désormais).
- Statiques dans toutes les zones : Painter's Servant, Leyline of Transformation, Conspiracy, Arcane Adaptation, Biotransference… changent aussi les cartes en main, au cimetière, en exil et les sorts.
- Mots-clés accordés depuis la main : ninjutsu, évocation, warp (Tannuk). Pile ou face avec cible (Goblin Archaeologist, Goblin Lyre…).
- « Perd la partie » marque maintenant le joueur comme éliminé.
- Pas fait : prévention de blessures d'un sort ciblé (Hallow, Reverberation, Dromoka's Command), cibles en exil ou sur plusieurs zones, 41 variantes de l'effet Play, miracle, prévoyance, folie et flash accordés, encore, scavenge, dredge, mayhem, propriétés de sort (Bargain, Kicked, Transformed…).

### Fait en v0.21.0 (demande envoyée depuis le suivi des cartes)
- Cibles hors du champ de bataille : « cible une carte de ton cimetière » (TargetOnly suivi d'un déplacement), effets durables qui ciblent une carte d'un cimetière ou de l'exil (Emry : « tu peux lancer cette carte ce tour-ci »).
- Mots-clés accordés aux cartes du cimetière (613.1f) : flashback (Lier, Return the Past, Snapcaster Mage, Past in Flames…), évasion (Underworld Breach), retrace, exhumation (Mishra, Sedris). Mots-clés accordés aux cartes de la main : cyclage et cyclage de type (Jo Grant, Homing Sliver…).
- Cibles déclarées : « le joueur ciblé perd la partie », « l'adversaire ciblé révèle le dessus de sa bibliothèque », « mets ses marqueurs sur la créature ciblée » (dernière information connue, 608.2h).
- Effet Play : Galvanoth ; capacités de planeswalker et conditions acceptées sur « lance un sort depuis … ».
- Filtres : historique, hors-la-loi, « attaché à cette carte », carte de permanent (exclut éphémères et rituels). Les propriétés inconnues ne sont plus prises pour des sous-types : environ 60 cartes repassent honnêtement en partielles (Bargain, Transformed, Damaged…).
- Reste de la demande : cibles sur la pile (Lifelace, Parallectric Feedback…), sorts « lance une copie » aux variantes rares (41 cartes Play), statiques qui changent types et couleurs dans toutes les zones (Painter's Servant, Mycosynth Lattice…), miracle, prévoyance, ninjutsu accordés depuis la main.

### Fait en v0.20.0 (deuxième passe de contrôle)
- Outils de contrôle (`tools/audit/`) : banc enrichi (couleurs, sous-types, marqueurs, auras attachées, bibliothèques réelles, deux façons de répondre aux questions) ; pilotage réel des 10 904 cartes à capacités déclenchées : l'événement est provoqué dans le moteur (mort, attaque, blessures, sort lancé, étape, gain de vie, cyclage, défausse, engagement…), avec un objet fabriqué pour satisfaire le filtre du déclencheur, puis la capacité est mise sur la pile et résolue comme en partie.
- Corrigé (cartes comptées à tort) : « l'aura / l'équipement fait … à la créature enchantée » ne faisait rien du tout (122 cartes) ; « quand ~ meurt, il inflige des blessures égales à sa force » infligeait 0 (dernière information connue perdue entre le déclenchement et la résolution) ; conditions « si ~ est monstrueux / est un enchantement / … » ignorées (environ 130 cartes) ; durée « permanente » des effets de capacités déclenchées ramenée à la fin du tour ; déclencheurs « quand ~ est mis dans un cimetière depuis le champ de bataille » des non-créatures qui ne se déclenchaient jamais (69 cartes) ; deux sous-effets ciblant avec le même filtre fusionnés en une seule cible (Leeching Bite, Common Bond…) ; mélange oublié après un déplacement vers la bibliothèque (Alabaster Dragon…) ; propriétaire confondu avec le contrôleur (Brand…) ; filtres de zone évalués pour le mauvais joueur (Rally the Ancestors…) ; « choisis une créature que tu contrôles » appliqué au sort lui-même (Kayla's Command, Populate, Devout Invocation…) ; Jinxed Idol ; cibles dans une autre zone ignorées (repassées en partielles).
- Choix d'objet à la résolution (608.2c) pour mettre des marqueurs, copier, engager, détruire ; l'effet « il gagne … » s'applique ensuite à l'objet choisi.
- Contraintes de ciblage vérifiées aussi au moment de lancer et lors du choix automatique des cibles des capacités déclenchées (il n'y a pas d'IA : une seule personne joue tous les joueurs).
- Répartition des blessures par défaut quand aucune n'est annoncée (601.2d) ; messages plus clairs (effet appliqué, permanent déjà engagé, coûts Forge traduits).
- Pas encore piloté : chapitres de saga, déplacements de zone génériques, déclencheurs d'état, mutation, crimes, etc. (822 capacités) ; environ 1 000 capacités restent sans effet observable sur le banc, examinées par échantillons (contexte du banc : pas de cible, compteur à 0, condition non remplie).

### Fait en v0.19.0 (contrôle des cartes « automatisées »)
- Contrôle statique (`tools/audit/audit.py`) et dynamique (`tools/audit/dyn.js` : chaque capacité de chaque carte automatisée est résolue sur un plateau type, à la recherche d'erreurs, d'actions inconnues, de journaux « undefined » et de résolutions sans effet), plus un contrôle de cohérence des cibles intégré au traducteur : une action qui vise une cible que l'unité ne déclare pas, ou qui traite un joueur ciblé comme un objet, rend la carte partielle.
- 608.2h : chaque action d'une résolution relit l'état courant ; ce qui a quitté le champ de bataille garde sa dernière information connue (113.7a).
- Corrigé (cartes comptées à tort) : « renvoie ~ dans la main » et assimilés sans cible (environ cent cartes) ; Pyroblast / Hydroblast et autres « si c'est un sort … » ; filtres dont le « sous-type » était en réalité une référence (Remembered, Targeted, Player…), dont les malédictions (aura sur joueur pas encore gérée, repassées en partielles) ; effets « tous les … que contrôle le joueur ciblé » qui touchaient tout le monde (Gulf Squid, Seismic Wave…) ; unités ciblées dont l'ensemble « tous les … » était ignoré (Orzhov Charm, Hubris…) ; X dans les filtres « force inférieure ou égale à X » ; Krosan Reclamation (mélange, cartes du joueur ciblé) ; Past in Flames et capacités accordées hors du champ de bataille (repassées en partielles) ; Graveyard Shovel ; Blim ; propriétaire et contrôleur confondus.
- Source des blessures désignée (120.3) : « la créature ciblée inflige des blessures égales à sa force » (Rabid Bite, Giantfall…), contact mortel et lien de vie compris ; aucune blessure si la créature n'est plus là.
- Contraintes de ciblage (115.3, 601.2c) appliquées au choix des cibles : cibles différentes, même contrôleur, contrôleurs différents (une par joueur), cartes du joueur ciblé, type de carte en commun, contrôleur lié au déclencheur.
- Gain de contrôle : nouveau contrôleur désigné (joueur ciblé, joueur du déclencheur…), sans cible (Defined) ou sur tout un ensemble, durées « tant que ~ reste sur le champ de bataille / tant que tu le contrôles » (611.2b) ; échange de contrôle entre deux cibles (Legerdemain).
- Filtres « même nom que la cible / l'objet retenu / l'objet du déclencheur » (Maelstrom Pulse, Izzet Staticaster, Bile Blight…), « la cible elle-même », « attaché à la cible », face cachée, « qui bloque cette créature », « que tu ne possèdes pas ».
- Effets dont la source est la carte (Wall of Wonder…), Groupe (700.8), cartes piochées ce tour-ci, déclencheurs de blessures infligées à toi, recherche dans la zone d'un joueur ciblé choisie par toi ou par lui.
- Pas encore vérifié en conditions réelles : les contraintes de ciblage ne s'appliquent qu'aux choix faits à la main (le choix automatique des cibles des capacités déclenchées ne les vérifiait pas : corrigé en v0.20.0).

### Fait en v0.18.0
- Fusion (702.102) : les deux moitiés d'une carte scindée lancées ensemble depuis la main, coût additionné, deux groupes de cibles (Wear // Tear, Far // Away…).
- Blessures de combat égales à l'endurance (Doran…) ou aucune blessure de combat ; « ne peut pas être régénéré » (Incinerate, Flamebreak…).
- Déclencheurs de perte de vie, y compris « pour la première fois de chaque tour » ; sacrifices imposés au joueur concerné par le déclencheur ou aux autres joueurs.
- Corrigé : la référence « source de l'effet » dans les effets durables.

### Fait en v0.17.0
- Épuiser en attaquant (701.43) : case à cocher à la déclaration, pas de dégagement au prochain dégagement, capacité réflexe « quand tu le fais » (avec cible possible).
- Capacités déclenchées à plusieurs modes (700.2) : cases à cocher, une cible par mode, mode sans cible légale non choisissable.
- Capacités différées « quand cette créature meurt / quitte le champ de bataille [ce tour-ci] » et « quand tu lanceras ton prochain sort de … ce tour-ci » (603.7c).
- Exigences de blocage (509.1c) : « doit bloquer cette créature si possible », « bloque à chaque combat si possible ».
- « Ne peut pas être la cible de » (115.4) ; « ne peut ni attaquer, ni bloquer, ni activer ses capacités » (Arrest et assimilés).
- Chaque créature inflige des blessures égales à sa force (Band Together…), redirections « les prochaines N blessures / toutes les blessures de combat » sans choix de source (en-Kor, Mirror Strike, Vassal's Duty…).
- Commettre un crime (700.13) et ses déclencheurs ; manifester l'effroi (701.62) ; déclencheurs « quand une créature est retournée face visible ».
- Choix entre plusieurs effets fait par l'adversaire ciblé ou pour une cible ; branches sur le coût alternatif payé (Mastery) ou avec effet continu.
- Force / endurance comparée à X variable dans les filtres ; « créature blessée par cette source ce tour-ci » (Sengir Vampire) ; peut attaquer malgré le défenseur (général).
- Copies jetons avec célérité et sacrifice / exil à la fin du tour (Kiki-Jiki…), copie avec types de créature imposés ; conditions Délire, Métallurgie, Heure fatidique… sur les capacités statiques ; marqueurs d'arrivée selon évasion, raid, morbidité, révolte ou lancement depuis la main.
- Honnêteté : une carte contenant encore une action « à la main » n'est plus jamais comptée comme automatisée (11 cartes corrigées) ; corrigé une branche qui ne détruisait rien (Kirtar's Wrath).

### Fait en v0.16.0
- Dernières cartes « source de ton choix » : couleur du mana dépensé (Protective Sphere), couleur partagée avec la carte exilée (Mourner's Shield), créature enchantée par l'aura sacrifiée (Kithkin Armor), pile ou face doublant ou prévenant la prochaine blessure (Desperate Gambit). Les couleurs de mana dépensées sont maintenant retenues aussi pour les capacités activées.
- Marqueurs étourdissement (122.1d) : ils existaient sur des centaines de cartes sans aucun effet ; un permanent qui devrait se dégager perd un marqueur à la place (étape de dégagement et effets de dégagement).
- Renforcement (701.39a), plusieurs marqueurs de sortes différentes à la fois, marqueurs de force et d'endurance quelconques (+1/+0, +2/+2, -0/-1…), « retire tous les marqueurs ».
- Arrivée avec des marqueurs (si kické, ou au choix parmi plusieurs sortes, éventuellement différentes).
- « Ne peut pas t'attaquer, ni tes planeswalkers » ; taille maximale de main augmentée ou réduite ; interdiction de chercher dans sa bibliothèque.
- Capacité au choix parmi plusieurs (vigilance, lien de vie ou célérité…) ; oublis internes de Forge sans effet de jeu.

### Fait en v0.15.0
- Boucliers « source de ton choix » complétés : les N prochaines blessures (Harm's Way, Shining Shoal avec X, Healing Grace, Refraction Trap), la moitié arrondie à l'inférieur (Dark Sphere), redirection vers le contrôleur de la source (Reflect Damage), suites exil du dessus de la bibliothèque (Bone Mask), pioche (New Way Forward), gain de vie selon la couleur de la source (Samite Ministration, Shadowbane), protection de toi et tes créatures.
- Wizard's Spellbook : copie lancée en payant {1} au lieu de son coût (résultat 10 à 19).
- Liesa : la taxe de commandant se paie en points de vie.
- Torgaar : sacrifice d'un nombre X de créatures en coût additionnel, réduction de {2} par créature ; sorts de permanent avec coût additionnel en général ; valeur « points de vie de départ ».
- Break Out : condition sur la carte choisie, « tu peux la mettre sur le champ de bataille », célérité à la carte mise ainsi, le reste au-dessous de la bibliothèque dans un ordre aléatoire (aussi corrigé pour toutes les cartes « le reste au-dessous dans un ordre aléatoire »).
- Correction : une carte exilée par une capacité depuis la main ou un cimetière n'était pas marquée « exilée avec » sa source (Isochron Scepter ne trouvait pas sa carte).

### Fait en v0.14.0
- « Une source de ton choix » (609.7a, 615.7, 614.9) : prévention ou redirection, la prochaine fois ou pour tout le tour, vers toi, ta source ou une cible ; protection de toi, d'une cible, de toi et tes permanents ; suites « tu gagnes autant de PV » et « inflige autant au contrôleur de la source » (Beacon of Destiny, Kor Chant, Eye for an Eye, Honorable Passage, Circle of Protection: Artifacts…). Correction d'un bogue : la prévention « prochaine fois » n'était jamais appliquée aux blessures.
- Lancer une copie d'une carte exilée (707.12), gratuite ou payée ; les copies non lancées cessent d'exister (Isochron Scepter, Panoptic Mirror, Jacob Frye, Nashi…).
- Modifications de coût en symboles de mana ({B} de plus, {W}{B} de moins, {1}{U} de moins), réduction de mana coloré absent reportée sur le générique (118.7d) sauf « seulement le mana coloré » ; réduction selon le nombre de cibles (Hinata) ; capacités d'épuisement et de recyclage ; condition « s'il cible un sort ».
- Choisir parmi les cartes déplacées avec un filtre, ou parmi les cartes exilées avec la source, puis déplacer la carte choisie.
- Déclencheurs internes de Forge (oubli d'une carte imprégnée) ignorés au lieu de bloquer la carte.

### Fait en v0.13.0
- Coûts pour attaquer payés à la déclaration (Propaganda, Ghostly Prison : 508.1g, 508.1h), en mana générique ou coloré.
- Nombre de cibles variable pour les cartes hors du champ de bataille et selon le nombre de joueurs, valeurs selon le cadeau promis ou le marchandage.
- Jour et nuit : « il fait jour quand ce permanent arrive » et le déclencheur « quand le jour devient la nuit ».
- « S'il devait mourir, exile-le (ou renvoie-le en main) à la place », et la victoire de Laboratory Maniac.

### Prochaines étapes, par nombre de cartes débloquées
1. Choisir une source (64 cartes), choix d'une carte hors du champ de bataille (54), choix parmi des options (49), branches conditionnelles (45).
2. Nombre de cibles variable (54 + 54), déclencheurs créés par un effet durable (65), « jouer » des cartes dans les cas restants (63).
3. Statiques sans effet traduit (70), modifications de coût particulières (61), mots-clés paramétrés (52).
4. Références au joueur lié à un événement (joueur ciblé, défenseur, contrôleur de la carte déclenchante : environ 200 cartes en tout).
5. Valeurs liées à la carte déclenchante (force, endurance, valeur de mana du bloqueur ou de l'attaquant), marqueurs de type inconnu, déplacer des marqueurs, affrontement (clash), manifester.
6. Audit du traducteur : pour chaque type de capacité, vérifier que tous les paramètres Forge rencontrés sont soit traduits, soit signalés, pour ne plus avoir de fausses « automatisées ».
7. Puis la longue traîne, extension par extension en partant des plus récentes, avec `coverage.json` comme liste de contrôle.

### Pas encore vérifié en partie
- Démonstration, épopée, « bloquée par une créature », « devient la cible de » (nouveaux cas), capacité activable par un autre joueur (elle utilise le sélecteur « Pour »).
- Ruse, toile, harmonisation, équipe, renforcer Jace.
