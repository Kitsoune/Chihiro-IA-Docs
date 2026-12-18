let currentLang = 'fr';
let currentDoc = 'tos';
let currentCategory = 'all';
const STATS_GIST_ID = 'fe73718d356174fe65d655e9f85e31a9';

const quotes = {
  fr: [
    "Bonjour ! Je suis Chihiro Fujisaki. Tout va bien aujourd'hui ?",
    "Alter Ego fonctionne à 100% de ses capacités !",
    "N'oublie pas de nourrir ton Chihiro depuis /chihiro !",
    "Monokuma prépare un mauvais coup... Reste sur tes gardes !",
    "L'espoir l'emportera toujours sur le désespoir !",
    "Tu as regardé dans ta boîte mail aujourd'hui avec /mail liste ?",
    "Le lac de Kibougamine a plein de poissons rares à pêcher !"
  ],
  en: [
    "Hello! I am Chihiro Fujisaki. Is everything okay today?",
    "Alter Ego is running at 100% computational capacity!",
    "Don't forget to feed your Chihiro from /chihiro!",
    "Monokuma is up to something... Stay vigilant!",
    "Hope will always prevail over despair!",
    "Have you checked your inbox today with /mail box?",
    "The Kibougamine Lake has many rare fish to catch!"
  ]
};

const quoteFaces = [1, 4, 12, 11, 3, 13, 2];

const commandsData = [
  {
    name: { fr: "/help", en: "/help" },
    category: "tamagotchi",
    desc: {
      fr: "Affiche la liste de toutes les commandes de Chihiro, rangées par catégorie, et une page « Comment ça marche » qui explique l'espoir, la faim, le sommeil, les cacas et le Désespoir, les cadeaux et le game over. Le même panneau s'ouvre avec le bouton ? de /a-propos.",
      en: "Lists every Chihiro command, grouped by category, plus a \"How it works\" page explaining hope, hunger, sleep, poop and despair, gifts and game over. The same panel opens from the ? button in /about."
    }
  },
  {
    name: { fr: "/discuter parler", en: "/chat talk" },
    category: "tamagotchi",
    desc: {
      fr: "Discute avec Chihiro, l'IA du bot, dans ta langue. Chihiro se souvient de la conversation dans le salon et des personnes que tu tagues : parle-lui d'elles pour qu'il les reconnaisse plus tard, même par leur surnom. Cette mémoire est commune à tous les joueurs, sur tous les serveurs et en MP : ne lui confie jamais d'infos privées sur quelqu'un. Dans ses propres MP, aucune commande n'est nécessaire. Sur un serveur dont il est membre, il continue de te répondre automatiquement pendant 2 h. Ailleurs, utilise la commande à chaque message. Chihiro refuse les contenus déplacés et les tentatives de lui faire changer de personnage.",
      en: "Chat with Chihiro, the bot's AI, in your language. Chihiro remembers the conversation in the channel and the people you tag: tell him about them so he can recognise them later, even by nickname. This memory is shared by all players, in every server and DM: never tell him private details about someone. In his own DMs, no command is needed. In a server he is a member of, he keeps replying to you automatically for 2 hours. Anywhere else, use the command for each message. Chihiro refuses inappropriate content and attempts to make him change character."
    }
  },
  {
    name: { fr: "Faire répondre Chihiro", en: "Make Chihiro reply" },
    category: "tamagotchi",
    desc: {
      fr: "Fais un clic droit sur un message (ou un appui long sur mobile), puis Applications > Faire répondre Chihiro. Chihiro répond à ce message, que ce soit le tien ou celui de quelqu'un d'autre, même si l'application est installée seulement sur ton compte. Il faut un message avec du texte qui n'est pas de Chihiro.",
      en: "Right-click a message (or press and hold it on mobile), then Apps > Make Chihiro reply. Chihiro replies to that message, whether it's yours or someone else's, even if the app is only installed on your account. The message must contain text and can't be one of Chihiro's."
    }
  },
  {
    name: { fr: "/discuter stop", en: "/chat stop" },
    category: "tamagotchi",
    desc: {
      fr: "Arrête les réponses automatiques de Chihiro à tes messages dans ce salon ou ce MP, sans rien lui faire oublier. Une réponse déjà en cours peut encore arriver. Pour reprendre, utilise /discuter parler. Dans ses propres MP ou sur un serveur dont il est membre, tu peux aussi le mentionner ou répondre à l'un de ses messages. En MP, l'arrêt prend fin si le bot redémarre.",
      en: "Stops Chihiro's automatic replies to you in this channel or DM, without making him forget anything. A reply already on its way may still arrive. To start again, use /chat talk. In his own DMs or in a server he is a member of, you can also mention him or reply to one of his messages. In DMs, the stop ends if the bot restarts."
    }
  },
  {
    name: { fr: "/discuter effacer", en: "/chat clear" },
    category: "tamagotchi",
    desc: {
      fr: "Efface la mémoire de conversation de Chihiro dans ce salon, sans lui faire oublier les personnes dont tu lui as parlé.",
      en: "Clears Chihiro's conversation memory in this channel, without making him forget the people you told him about."
    }
  },
  {
    name: { fr: "/a-propos", en: "/about" },
    category: "tamagotchi",
    desc: {
      fr: "Présente le bot : version, nombre de serveurs et de joueurs, crédits, aide, accès aux codes cadeaux et liens vers la documentation et le serveur support.",
      en: "Introduces the bot: version, server and player counts, credits, help, where to find gift codes and links to the documentation and support server."
    }
  },
  {
    name: { fr: "/ping", en: "/ping" },
    category: "tamagotchi",
    desc: {
      fr: "Vérifie la latence et depuis combien de temps Chihiro est en ligne.",
      en: "Checks Chihiro's latency and how long he has been online."
    }
  },
  {
    name: { fr: "/parametres langue", en: "/settings lang" },
    category: "tamagotchi",
    desc: {
      fr: "Choisis la langue de Chihiro parmi le français, l'anglais, l'espagnol, le portugais, l'allemand, le japonais, le russe et le chinois. Tant que tu n'as pas choisi, Chihiro suit la langue de ton Discord.",
      en: "Pick Chihiro's language among French, English, Spanish, Portuguese, German, Japanese, Russian and Chinese. Until you choose one, Chihiro follows your Discord language."
    }
  },
  {
    name: { fr: "/chihiro", en: "/chihiro" },
    category: "tamagotchi",
    desc: {
      fr: "Ouvre l'e-Handbook interactif avec les 9 raccourcis rapides (profil, jeux, boutique, etc.). L'onglet mini-jeux montre un aperçu de chaque jeu, de Neo World Quest, de la pêche et du Mode École, avec des flèches, une liste et un bouton Jouer. La chambre se salit quand tu joues : tant qu'il reste des cacas, la jauge de Désespoir monte. Nettoyer arrête la montée, mais seuls certains cadeaux (objets qui ne se mangent pas) retirent des crânes. Nourrir et Offrir un objet sont deux actions séparées. À 10 crânes, Chihiro meurt. Nettoyer rapporte aussi des Monocoins, et tu ne peux nettoyer que s'il y a des cacas et que Chihiro est réveillé. Un Monokuma se cache parfois dans la chambre : trouve le bon côté pour gagner 15 Monocoins (3 par jour, 30 à trouver). Les mini-jeux lancés d'ici s'ouvrent dans le même message, avec un bouton Retour en fin de partie. Les résultats, niveaux et rappels s'affichent en pop-ups directement dans l'image de la chambre, comme dans la pêche et le Game over. Le personnage de ton thème parle à sa façon dans la bulle. L'écran annonce les nouveautés pas encore essayées, avec un bouton pour les ouvrir. Le menu « Autres… » propose Tout faire (avec son gamepass), le marché, la liste de souhaits, la mine et le passe de combat.",
      en: "Opens the interactive e-Handbook dashboard with 9 quick shortcuts. The mini-games tab shows a preview of every game, Neo World Quest, fishing and School Mode, with arrows, a list and a Play button. The room gets dirty as you play: while poop is left, the Despair gauge rises. Cleaning stops it, but only some gifts (items you can't eat) remove skulls. Feed and Give an object are separate actions. At 10 skulls, Chihiro dies. Cleaning also earns Monocoins, and you can only clean when there is poop and Chihiro is awake. Monokuma sometimes hides in the room: pick the right side to win 15 Monocoins (3 a day, 30 to find). Mini-games started from here open in the same message, with a Back button at the end of the game. Results, level-ups and reminders appear as pop-ups right inside the room picture, and fishing and Game Over work the same way. The character of your theme talks in their own way in the speech bubble. The screen announces features you have not tried yet, with a button to open them. The More menu has Do everything (with its gamepass), the market, wishlist, mine and battle pass."
    }
  },
  {
    name: { fr: "/ecole", en: "/school" },
    category: "tamagotchi",
    desc: {
      fr: "Le Mode École, chapitre par chapitre : chaque chapitre demande des pièces pour construire un Monokuma de secours, avec la salle où les trouver. 3 élèves au départ, les autres rejoignent la classe en finissant les chapitres (les joueurs existants gardent tout). « Envoyer l'équipe » choisit les salles ; récoltes de 2 h (5 minutes au début), ménage en 1 h. Atelier après le chapitre 1. Après le chapitre 2, temps libres et bulletins : 3 par jour (2 de plus avec des tickets), devine avec son indice où l'élève veut aller et offre-lui un cadeau (3 préférés à découvrir) ; à 3, 6 et 10 cœurs il devient meilleur à l'école. Chaque objet a son icône dans l'inventaire de l'école. Sous 25 % de propreté, Monokuma confisque la moitié des récoltes.",
      en: "School Mode, chapter by chapter: each chapter asks for parts to build a backup Monokuma and shows the room for each one. 3 students at first, the others join as you finish chapters (existing players keep everything). \"Send the team\" picks the rooms; runs take 2 hours (5 minutes at first), cleaning 1 hour. Workshop after chapter 1. After chapter 2, free time and report cards: 3 a day (2 more with tickets), guess from their hint where the classmate wants to go and give them a present (3 favourites to discover); at 3, 6 and 10 hearts they get better at school work. Every item has its own icon in the school inventory. Below 25% cleanliness Monokuma confiscates half of every haul."
    }
  },
  {
    name: { fr: "/aventure", en: "/adventure" },
    category: "games",
    desc: {
      fr: "Neo World Quest, un RPG dans la console pixel de Chiaki (à la couleur de ton profil). Choisis la Fondation du Futur ou l'Ultime Désespoir, une race, un sexe et une des 6 classes Ultimes. Combats au tour par tour : l'ennemi annonce son coup, Vérité bat Mensonge, qui bat Doute, qui bat Vérité. Des chapitres puis un boss par zone, jusqu'à l'Académie Saishu et aux Ruines Néo sans fin (niveaux jusqu'à 999), 1 endurance par combat (+1 toutes les 15 min). Les voyages durent des heures réelles (VIP : -20 %), avec un message privé à l'arrivée. Monnaie à part : les octets. Équipement à 4 raretés et forge sans niveau maximum, procès de classe sur les boss, événements en voyage, missions du jour, guerre des camps, boss mondial, arène, classements et duels avec /aventure adversaire. Combats variés (élites, charges, comptes à rebours, Couloir du désespoir, techniques de boss), équipes de 5 avec renforts et contrat hebdomadaire, expéditions d'Alter Ego et réputation sans fin.",
      en: "Neo World Quest, an RPG inside Chiaki's pixel console (in your profile colour). Pick the Future Foundation or Ultimate Despair, a race, a sex and one of 6 Ultimate classes. Turn-based fights: enemies announce their move, Truth beats Lie, Lie beats Doubt, Doubt beats Truth. Chapters then a boss per zone, up to Saishu Academy and the endless Neo Ruins (levels up to 999), 1 stamina per fight (+1 every 15 min). Trips take real hours (VIP: 20% shorter) with a direct message on arrival. It has its own currency: bytes. Gear in 4 rarities and a forge with no maximum level, class trials against bosses, road events, daily missions, a faction war, a world boss, the arena, rankings and duels with /adventure opponent. Varied fights (elites, charges, countdowns, the Corridor of Despair, boss techniques), teams of 5 with backup calls and a weekly contract, Alter Ego expeditions and endless reputation."
    }
  },
  {
    name: { fr: "/profil", en: "/profile" },
    category: "tamagotchi",
    desc: {
      fr: "Ouvre ton dossier d'élève en images : carte d'étudiant (avec ton niveau et ta barre d'XP), écran de statistiques, bilan des mini-jeux, mur des 175 succès, tes cartes et collection de poissons par rareté. Modifie ta bannière, ta couleur et ton titre depuis le dossier. Les joueurs VIP (à vie dans la boutique) ont un badge, des boosters en plus, un salaire en Monocoins chaque semaine et l'entrée des mini-jeux gratuite.",
      en: "Opens your illustrated student file: ID card (with your level and XP bar), stats screen, mini-game records, wall of 175 achievements, your cards and fish collection by rarity. Change your banner, colour and title from it. VIP players (for life in the shop) get a badge, extra boosters, a weekly Monocoin salary and free mini-game entry."
    }
  },
  {
    name: { fr: "/minijeu debat", en: "/game debate" },
    category: "games",
    desc: {
      fr: "Engage un Débat Non-Stop contre Monokuma et tire sur la contradiction ! 132 situations tirées de Danganronpa 1, 2, V3, Ultra Despair Girls et Ultimate Summer Camp, dont des débats plus durs où les personnages de jeux différents se croisent. L'ordre des déclarations change à chaque partie. Bouton Rejouer en fin de partie.",
      en: "Engage in a Non-Stop Debate against Monokuma and shoot the weak point! 132 situations from Danganronpa 1, 2, V3, Ultra Despair Girls and Ultimate Summer Camp, including harder debates where characters from different games meet. Statements are shuffled every game. Play again button at the end of the game."
    }
  },
  {
    name: { fr: "/minijeu refutation", en: "/game rebuttal" },
    category: "games",
    desc: {
      fr: "Défends ton argumentaire lors d'un duel de réfutation intense et tranche l'argument faux parmi 80 situations, avec le sujet affiché à l'écran. Bouton Rejouer en fin de partie.",
      en: "Defend your thesis during an intense Rebuttal Showdown and cut the false argument among 80 situations, with the topic shown on screen. Play again button at the end of the game."
    }
  },
  {
    name: { fr: "/minijeu mot-du-desespoir", en: "/game hangman" },
    category: "games",
    desc: {
      fr: "Hangman's Gambit : devine le mot mystère avant que Monokuma ne frappe. Bouton Rejouer en fin de partie.",
      en: "Hangman's Gambit: guess the hidden word before Monokuma strikes. Play again button at the end of the game."
    }
  },
  {
    name: { fr: "/minijeu morpion", en: "/game tictactoe" },
    category: "games",
    desc: {
      fr: "Morpion classé contre Chiaki Nanami : +16 points par victoire, -16 par défaite. Tout le monde part de 0 (tes anciennes victoires donnent un bonus de départ), rangs Bronze (0), Argent (50), Or (200), Diamant (400) et Ultime (600). Chiaki joue mieux à mesure que tu montes et retient les coups qui l'ont battue. Option adversaire pour défier un autre joueur (hors classement).",
      en: "Ranked Tic-Tac-Toe against Chiaki Nanami: +16 points per win, -16 per loss. Everyone starts at 0 (your past wins give a head start), with ranks Bronze (0), Silver (50), Gold (200), Diamond (400) and Ultimate (600). Chiaki plays better as you climb and remembers the moves that beat her. Opponent option to challenge another player (unranked)."
    }
  },
  {
    name: { fr: "/minijeu chifoumi", en: "/game rps" },
    category: "games",
    desc: {
      fr: "Pierre-Papier-Ciseaux classique contre Monokuma. Bouton Rejouer en fin de partie.",
      en: "Classic Rock-Paper-Scissors duel against Monokuma. Play again button at the end of the game."
    }
  },
  {
    name: { fr: "/minijeu quiz", en: "/game trivia" },
    category: "games",
    desc: {
      fr: "Réponds à un quiz Danganronpa (106 questions, 3 difficultés) pour gagner des Monocoins. Une question toutes les 30 minutes.",
      en: "Answer a Danganronpa quiz (106 questions, 3 difficulties) to earn Monocoins. One question every 30 minutes."
    }
  },
  {
    name: { fr: "/inventaire", en: "/inventory" },
    category: "economy",
    desc: {
      fr: "Ouvre ton inventaire illustré, avec des onglets Nourriture, Objets et Poissons : images, quantités, rareté et effets de chaque article, un menu de tri et un bouton pour nourrir Chihiro ou lui offrir un objet. Dans l'onglet Poissons, vends un poisson ou toute une pile contre des Monocoins, donne-en un à manger à Chihiro, ou échange une pile contre des Chiboosters (plus le poisson est rare, moins il en faut : 20 communs, 8 rares, 3 épiques ou 1 légendaire). Les poissons chromatiques et ton plus gros et ton plus lourd de chaque espèce sont toujours gardés. Deux autres onglets montrent tes gamepass et tes thèmes.",
      en: "Opens your illustrated inventory, with Food, Objects and Fish tabs: pictures, quantities, rarity and each item's effects, a sorting menu and a button to feed Chihiro or give him an object. In the Fish tab, sell a fish or a whole pile for Monocoins, feed one to Chihiro, or trade a pile for Chiboosters (the rarer the fish, the fewer you need: 20 common, 8 rare, 3 epic or 1 legendary). Chromatic fish and your biggest and heaviest fish of each species are always kept. Two more tabs show your gamepasses and themes."
    }
  },
  {
    name: { fr: "/item boutique", en: "/item shop" },
    category: "economy",
    desc: {
      fr: "Ouvre la Boutique de l'école : 3 aliments renouvelés toutes les 3 h (avec toujours un en-cas et un repas) et 3 objets renouvelés toutes les 6 h. Chaque carte montre les effets (Faim, Espoir, Désespoir), le prix et combien tu en possèdes. Certains articles ont un défaut. Chaque joueur a son propre stock, renouvelé quand les articles changent : une limite au hasard de 1 à 6 pour chaque aliment (tu peux en acheter plusieurs à la fois) et un seul exemplaire de chaque objet. Tu peux aussi voir les poses d'un thème avant de l'acheter. L'onglet Gamepass vend 18 avantages permanents en Monocoins, en trois catégories : VIP, X2 Boosters, X2 Chance, X2 XP, X2 Monocoins, X2 Roue, X2 Mine, Auto-Pêche, Ange Gardien, Tout faire et bien d'autres.",
      en: "Opens the School Store: 3 foods that change every 3 hours (always including a snack and a meal) and 3 objects that change every 6 hours. Each card shows its effects (Hunger, Hope, Despair), its price and how many you own. Some items have a downside. Each player has their own stock, which resets when the items change: a random limit of 1 to 6 for each food (you can buy several at once) and only one of each object. You can also see a theme's poses before you buy it. The Gamepass tab sells 18 permanent perks in Monocoins, in three categories: VIP, 2x Boosters, 2x Luck, 2x XP, 2x Monocoins, 2x Wheel, 2x Mine, Auto Fish, Guardian Angel, Do Everything and many more."
    }
  },
  {
    name: { fr: "/peche lancer", en: "/fishing cast" },
    category: "fishing",
    desc: {
      fr: "Lance ta ligne dans le lac de Kibougamine pour pêcher parmi 50 espèces (65 % commun, 25 % rare, 9 % épique, 1 % légendaire), avec 1 chance sur 500 d'un poisson chromatique. Aussi dans l'onglet mini-jeux de /chihiro, avec un bouton Relancer.",
      en: "Cast your fishing rod into the Lake of Hope to catch one of 50 species (65% common, 25% rare, 9% epic, 1% legendary), with a 1 in 500 chance of a chromatic fish. Also in the mini-games tab of /chihiro, with a Cast again button."
    }
  },
  {
    name: { fr: "/echange", en: "/trade" },
    category: "economy",
    desc: {
      fr: "Échange en direct avec un joueur : poissons, objets, nourriture, cartes (un double ou la carte entière), boosters et Monocoins. Chacun propose jusqu'à 6 lots, et l'échange se fait seulement quand les deux appuient sur Prêt. Tu peux aussi demander une carte précise à l'autre joueur.",
      en: "Live trade with another player: fish, items, food, cards (one copy or the whole card), boosters and Monocoins. Each side offers up to 6 things, and it only happens when both press Ready. You can also ask the other player for a specific card."
    }
  },
  {
    name: { fr: "/peche bestiaire", en: "/fishing bestiary" },
    category: "fishing",
    desc: {
      fr: "Ta collection de poissons, une page par rareté comme dans ton profil, avec un menu pour ouvrir la fiche record de chaque espèce attrapée.",
      en: "Your fish collection, one page per rarity like on your profile, with a menu to open the record card of every species you caught."
    }
  },
  {
    name: { fr: "/quetes", en: "/quests" },
    category: "progression",
    desc: {
      fr: "Tes 3 quêtes du jour (1 changement gratuit), dont des quêtes Neo World Quest si tu as un héros, ton niveau, l'objectif commun de la semaine, le bonus ×2 XP du week-end et l'heure de la Happy Hour du jour. Ce que tu as déjà fait aujourd'hui compte, même pour une quête changée, et les quêtes rapportent des Chiboosters. Le bouton Semaine montre 3 quêtes hebdomadaires avec de plus grosses récompenses.",
      en: "Your 3 daily quests (1 free reroll), including Neo World Quest ones if you have a hero, your level, the weekly community goal, the weekend ×2 XP bonus and today's Happy Hour. The Week button shows 3 weekly quests with bigger rewards."
    }
  },
  {
    name: { fr: "/capsule", en: "/capsule" },
    category: "progression",
    desc: {
      fr: "Lance la Machine MonoMono (100 Monocoins ou un jeton). Les chances sont affichées et des garanties épique / légendaire existent. Elle peut aussi donner des Chiboosters. Un bouton ×10 lance 10 capsules d'un coup.",
      en: "Spin the MonoMono Machine (100 Monocoins or a token). Odds are displayed, with epic and legendary guarantees. A ×10 button opens 10 capsules at once."
    }
  },
  {
    name: { fr: "/roue", en: "/wheel" },
    category: "progression",
    desc: {
      fr: "Tourne gratuitement la roue de Monokuma une fois par jour. Ses cases changent chaque jour : jackpot de 750 Monocoins, mais aussi pertes de Monocoins, d'Espoir ou de Faim. Les vraies chances sont affichées à côté de la roue, sur la même image. Des cases donnent aussi des Chiboosters.",
      en: "Spin Monokuma's wheel for free once a day. Its slots change daily: a 750 Monocoins jackpot, but also Monocoins, Hope or Hunger losses. The real odds are shown next to the wheel, in the same picture."
    }
  },
  {
    name: { fr: "/code", en: "/code" },
    category: "progression",
    desc: {
      fr: "Utilise un code cadeau. Les codes en cours sont affichés sur le serveur officiel de Chihiro, dans un message qui se met à jour ; les codes expirés ou épuisés sont barrés.",
      en: "Redeem a gift code. Current codes are posted on Chihiro's official server, in a message that updates itself; expired or used up codes are crossed out."
    }
  },
  {
    name: { fr: "/succes", en: "/achievements" },
    category: "progression",
    desc: {
      fr: "175 succès (bronze, argent, or) à filtrer par famille : ceux que tu as et ceux qu'il te reste. Chaque succès débloque un titre.",
      en: "175 achievements (bronze, silver, gold) filtered by family: the ones you have and the ones left. Every achievement unlocks a title."
    }
  },
  {
    name: { fr: "/themes", en: "/themes" },
    category: "progression",
    desc: {
      fr: "Ta garde-robe de thèmes : un aperçu complet de chaque personnage de Danganronpa débloqué, avec un bouton pour l'équiper et un autre vers la boutique.",
      en: "Your theme wardrobe: a full preview of every Danganronpa character you unlocked, with a button to equip it and one to the shop."
    }
  },
  {
    name: { fr: "/titre", en: "/title" },
    category: "progression",
    desc: {
      fr: "Vitrine de tous les titres avec leur condition d'obtention, même une fois obtenus, et choix du titre affiché sur ta carte de profil.",
      en: "Showcase of every title with how to get it, even once you own it, and choice of the title shown on your profile card."
    }
  },
  {
    name: { fr: "/prestige", en: "/prestige" },
    category: "progression",
    desc: {
      fr: "Au niveau 50, remets ton niveau à 1 contre un bonus d'XP permanent (+10 % par prestige, jusqu'à +30 %).",
      en: "At level 50, reset your level to 1 for a permanent XP bonus (+10% per prestige, up to +30%)."
    }
  },
  {
    name: { fr: "/quotidien", en: "/daily" },
    category: "economy",
    desc: {
      fr: "Récompense quotidienne avec calendrier de 7 jours, bonus et gels de série. Les séries de 7, 30 et 100 jours débloquent des titres. Elle donne aussi des Chiboosters. Elle revient chaque jour à minuit (UTC).",
      en: "Daily reward with a 7-day calendar, streak bonuses and streak freezes. Streaks of 7, 30 and 100 days unlock titles. It comes back every day at midnight (UTC)."
    }
  },
  {
    name: { fr: "/avent", en: "/advent" },
    category: "economy",
    desc: {
      fr: "Calendrier de l'Avent, du 1er au 25 décembre : une case par jour (Monocoins, nourriture, cadeaux, jetons de capsule, XP), un thème le 25 et le titre « Ultime Espoir de Noël » si tu ouvres les 25 cases. Les cases oubliées s'ouvrent jusqu'au 31 décembre.",
      en: "Advent calendar, December 1 to 25: one box a day (Monocoins, food, presents, capsule tokens, XP), a theme on the 25th and the \"Ultimate Christmas Hope\" title for opening all 25 boxes. Missed boxes can be opened until December 31."
    }
  },
  {
    name: { fr: "/minijeu devine", en: "/game guess" },
    category: "games",
    desc: {
      fr: "Élève du jour : trouve l'élève Danganronpa du jour en 6 essais grâce au jeu, au genre, à la taille et à l'anniversaire (vert = pareil, jaune = proche, flèche = dans quel sens chercher). Choisis un nom dans les menus : le même message se met à jour. Le jeu est aussi dans le menu des mini-jeux de /chihiro. Une grille terminée compte pour les quêtes quotidiennes. Toi seul vois ta grille.",
      en: "Student of the Day: find today's Danganronpa student in 6 tries using game, gender, height and birthday (green = same, yellow = close, arrow = which way to look). Pick a name from the menus and the same message updates. You can also open the game from the mini-game menu in /chihiro. A finished puzzle counts for daily quests. Only you can see your board."
    }
  },
  {
    name: { fr: "/minijeu slots", en: "/game slots" },
    category: "games",
    desc: {
      fr: "MonoMono Slots : 5 rouleaux, 9 lignes et les colonnes. 3 symboles identiques suffisent, depuis la gauche ou en colonne (Monokuma 7 jusqu'à ×40 la mise). 3 Machines MonoMono offrent 5 tours gratuits, et trois jauges se remplissent avec des jetons vert, bleu et rouge : 5 tours gratuits, 5 tours avec un rouleau joker, ou 5 tours à gains multipliés par 2 à 5. Mise de 10 à 70 ou de 100 à 700 Monocoins. Aucun XP ni perte d'Espoir, mais les tours comptent pour les quêtes quotidiennes. Monocoins virtuels uniquement. Aussi dans le menu des mini-jeux de /chihiro.",
      en: "MonoMono Slots: 5 reels, 9 lines plus columns. 3 matching symbols are enough, from the left or in a column (Monokuma 7s pay up to ×40 your bet). 3 MonoMono Machines give 5 free spins, and green, blue and red tokens fill three gauges: 5 free spins, 5 free spins with a joker reel, or 5 free spins with wins multiplied by 2 to 5. Bet 10 to 70 or 100 to 700 Monocoins. No XP and no Hope loss, but spins count for daily quests. Virtual Monocoins only. Also in the mini-game menu in /chihiro."
    }
  },
  {
    name: { fr: "/minijeu blackjack", en: "/game blackjack" },
    category: "games",
    desc: {
      fr: "Blackjack contre Celestia Ludenberg. Mise de 10 à 700 Monocoins (bouton ×2 pour la doubler), puis tire, reste ou double ; dépasser 21, c'est perdu. Un bouton choisit les règles. Classique : Celestia tire jusqu'à 16 et reste à 17 ou plus, blackjack naturel ×2,5. Désespoir : elle tire tant qu'elle est derrière (et en cas d'égalité sous 17), blackjack naturel ×3. Victoire ×2 en Classique et ×2,5 en Désespoir ; égalité remboursée en Classique, gagnée par Celestia en Désespoir. Le bouton livre compare les deux. Aucun XP ni perte d'Espoir, mais les mains comptent pour les quêtes quotidiennes. Monocoins virtuels uniquement. Aussi dans le menu des mini-jeux de /chihiro.",
      en: "Blackjack against Celestia Ludenberg. Bet 10 to 700 Monocoins (a ×2 button doubles it), then hit, stand or double; going over 21 loses. A button picks the rules. Classic: Celestia draws to 16 and stands on 17 or more, natural blackjack ×2.5. Despair: she draws while she is behind (and on ties under 17), natural blackjack ×3. A win pays ×2 in Classic and ×2.5 in Despair; a tie is refunded in Classic and goes to Celestia in Despair. The book button compares them. No XP and no Hope loss, but hands count for daily quests. Virtual Monocoins only. Also in the mini-game menu in /chihiro."
    }
  },
  {
    name: { fr: "/tcg chibooster", en: "/tcg chibooster" },
    category: "games",
    desc: {
      fr: "Ouvre un Chibooster de 3 cartes (N à MR). Des boosters offerts chaque jour (encore plus en VIP, avec /quotidien ou le menu « Autres… » de /chihiro), d'autres à acheter (300, 600, 900...), 2 toutes les 3 victoires, 5 par niveau, et encore avec les quêtes, le travail, la pêche, l'École, la capsule, la roue, le vote, les succès, le top 3 de la semaine et l'Avent. Un bouton ×10 ouvre jusqu'à 10 boosters d'un coup. Une SSR au moins tous les 20 boosters, une LR tous les 100. Un bouton cloche t'envoie un MP quand le booster du jour est prêt.",
      en: "Opens a Chibooster of 3 cards (N to MR). Free boosters every day (even more with VIP, through /daily or the More menu of /chihiro), more to buy (300, 600, 900...), 2 every 3 wins, 5 per level, and more from quests, work, fishing, School Mode, the capsule, the wheel, votes, achievements, the weekly top 3 and the Advent calendar. A ×10 button opens up to 10 boosters at once. At least one SSR every 20 boosters and one LR every 100. A bell button sends you a DM when your daily booster is ready."
    }
  },
  {
    name: { fr: "/tcg collection", en: "/tcg collection" },
    category: "games",
    desc: {
      fr: "Ton classeur : 18 cartes par page, tri au choix, carte en grand avec sa chance et son nombre dans le monde. Chaque double ajoute une étoile tout seul (jusqu'à 10), qui augmente les dégâts et la résistance. Le bouton œil montre la carte seule en grand, le cœur en fait ta favorite, accrochée en tableau dans ta chambre de /chihiro. L'option utilisateur ouvre le classeur d'un autre joueur. Un bouton de recherche trouve une carte par son nom.",
      en: "Your binder: 18 cards a page, sort as you like, view a card full size with its odds and how many exist. Every duplicate adds a star by itself (up to 10) that raises damage and resistance. The eye button shows the card alone in full size, the heart makes it your favourite, hung as a painting in your /chihiro room. The user option opens another player's binder. A search button finds a card by name."
    }
  },
  {
    name: { fr: "/tcg index", en: "/tcg index" },
    category: "games",
    desc: {
      fr: "Les 1854 cartes, la chance de chacune et combien d'exemplaires existent, avec des filtres par rareté, édition et personnage. Un filtre montre les cartes qui te manquent, et un menu les ajoute à tes souhaits.",
      en: "All 1854 cards, the odds of each and how many copies exist, filtered by rarity, edition and character. A filter shows the cards you are missing, and a menu adds them to your wishlist."
    }
  },
  {
    name: { fr: "/rappel", en: "/reminder" },
    category: "tamagotchi",
    desc: {
      fr: "Active ou coupe les rappels dans le salon : Chihiro te mentionne quand il a faim, perd espoir ou que sa chambre est sale (au plus une fois toutes les 12 h), et quand tu peux revoter sur top.gg. Jamais en MP, seulement sur un serveur où le bot est installé.",
      en: "Turns channel reminders on or off: Chihiro mentions you when hungry, losing hope or when the room is dirty (at most once every 12 hours), and when you can vote again on top.gg. Never in DMs, only in servers where the bot is installed."
    }
  },
  {
    name: { fr: "/voter", en: "/vote" },
    category: "economy",
    desc: {
      fr: "Vote pour Chihiro sur top.gg toutes les 12 h : chaque vote rapporte 1 jeton de capsule, 75 Monocoins et 5 Chiboosters, le double le week-end.",
      en: "Vote for Chihiro on top.gg every 12 hours: each vote gives 1 capsule token, 75 Monocoins and 5 Chiboosters, doubled on weekends."
    }
  },
  {
    name: { fr: "/parrainage", en: "/referral" },
    category: "progression",
    desc: {
      fr: "Parraine un ami : le panneau donne un bouton pour inviter Chihiro et un message à lui envoyer. Dans ses 7 premiers jours (avant le niveau 3), ton ami te choisit avec l'option parrain. À son niveau 3, vous recevez tous les deux 1 capsule et 225 Monocoins par courrier. Titre « Ultime Recruteur » à 3 filleuls, 5 récompenses de parrain par semaine au plus, compte Discord d'au moins 30 jours. Si vous avez un héros Neo World Quest du même camp, ton filleul est invité dans ton équipe.",
      en: "Invite a friend: the panel has an Invite Chihiro button and a message to send. In their first 7 days (before level 3), your friend picks you with the sponsor option. At their level 3, you both get 1 capsule and 225 Monocoins by mail. \"Ultimate Recruiter\" title at 3 friends, at most 5 sponsor rewards a week, Discord account at least 30 days old. If you both have a Neo World Quest hero on the same side, your friend is invited to your team."
    }
  },
  {
    name: { fr: "/tuto", en: "/tutorial" },
    category: "progression",
    desc: {
      fr: "Tutoriel en 5 chapitres de 4 étapes (nourrir, travailler, jouer, pêcher, capsule, Mode École, quêtes, cartes, échanges, marché...). Chaque étape rapporte des Monocoins, chaque chapitre un bonus (jetons de capsule, gel de série), et le troisième le titre « Ultime Élève Modèle ». Les étapes se cochent toutes seules en jouant.",
      en: "Tutorial in 5 chapters of 4 steps (feed, work, play, fish, capsule, School Mode, quests, cards, trade, market...). Each step pays Monocoins, each chapter a bonus (capsule tokens, streak freeze), and the third one the \"Ultimate Model Student\" title. Steps tick themselves as you play."
    }
  },
  {
    name: { fr: "/classement", en: "/leaderboard" },
    category: "progression",
    desc: {
      fr: "Écran de classement avec podium, avatars et titres, ta position même hors du top 10 et plusieurs pages. Choisis une famille (Progression, Mini-jeux, Pêche, Chihiro, Mode École, Aventure, Cartes, Blackjack) puis un des 36 classements, au global ou seulement entre les membres de ton serveur. L'XP de la semaine est récompensée chaque lundi au classement global. Les pseudos VIP sont dorés.",
      en: "Ranking screen with a podium, avatars and titles, your own position even outside the top 10 and several pages. Pick a family (Progression, Mini-games, Fishing, Chihiro, School Mode, Adventure, Cards, Blackjack) then one of 36 rankings, globally or only among the members of your server. Weekly XP is rewarded every Monday on the global ranking. VIP names are shown in gold."
    }
  },
  {
    name: { fr: "/duel", en: "/duel" },
    category: "fishing",
    desc: {
      fr: "Défie un ami en duel de pêche : le plus beau poisson remporte les Monocoins misés, résultat affiché sur une carte face à face. Un duel utilise le temps de recharge de la pêche des deux joueurs.",
      en: "Challenge a friend to a fishing duel: the best fish wins the Monocoins at stake, shown on a face-off result card. A duel uses both players' fishing cooldown."
    }
  },
  {
    name: { fr: "/mail liste", en: "/mail box" },
    category: "mail",
    desc: {
      fr: "Consulte ta boîte de réception (visible par toi seul), récupère tes cadeaux et gère tes messages. Les onglets Joueurs et Système séparent les mails des joueurs des notes de mise à jour et récompenses, l'onglet Cadeaux regroupe les mails avec pièces jointes, et le bouton Tout lire et prendre lit tout et récupère les récompenses. Un bouton supprime les mails lus.",
      en: "Opens your private inbox (only you can see it) to read messages and claim attachments. The Players and System tabs keep player mail apart from update notes and rewards, the Gifts tab gathers the mails with attachments, Read and claim all reads everything and collects every reward, and a button deletes read mails."
    }
  },
  {
    name: { fr: "/mail ecrire", en: "/mail write" },
    category: "mail",
    desc: {
      fr: "Envoie une lettre, des Monocoins ou un objet à un autre élève de l'Académie.",
      en: "Send a letter, Monocoins, or an item to another student."
    }
  },
  {
    name: { fr: "/tcg marche", en: "/tcg market" },
    category: "games",
    desc: {
      fr: "Enchères de cartes entre joueurs, dans le groupe /tcg : mets une carte en vente 1, 6 ou 24 heures avec un prix de départ et un achat immédiat, ou enchéris sur celles des autres. Chaque annonce indique si tu possèdes déjà la carte et à combien d'étoiles. Une enchère dans les 2 dernières minutes prolonge la vente, et 10 % de taxe est prélevée sur les ventes. Quand une de tes cartes est vendue (aux enchères ou en achat immédiat) ou revient invendue, un encadré te le dit sur /chihiro, en plus du courrier.",
      en: "Card auctions between players, inside the /tcg group: put a card on sale for 1, 6 or 24 hours with a starting price and a buy-now price, or bid on other players' cards. Each listing says whether you already own the card and at how many stars. A bid in the last 2 minutes extends the sale, and sales pay a 10% tax. When one of your cards sells (at auction or by buy-now) or comes back unsold, a box tells you on /chihiro, on top of the mail."
    }
  },
  {
    name: { fr: "/tcg souhaits", en: "/tcg wishlist" },
    category: "games",
    desc: {
      fr: "Les cartes que tu cherches (18 au maximum). Tu reçois un courrier quand l'une d'elles est mise en vente au marché (et tu es prévenu tout de suite si elle l'est déjà), et les autres joueurs les voient pendant un échange.",
      en: "The cards you are looking for (18 at most). You get a mail when one is put on sale in the market (or are told right away if it already is), and other players see them during a trade."
    }
  },
  {
    name: { fr: "/mine", en: "/mine" },
    category: "economy",
    desc: {
      fr: "Alter Ego mine des Monocoins pendant ton absence (8 heures de stock). Améliore la mine jusqu'au niveau 30 sans perdre le stock : chaque niveau ajoute une machine à la salle, et les niveaux 11 et 21 ouvrent une nouvelle salle. Avec le gamepass Auto-Pêche, ses filets attrapent aussi des poissons.",
      en: "Alter Ego mines Monocoins while you are away (8 hours of storage). Upgrade the mine up to level 30 and keep the stored coins: every level adds a machine to the room, and levels 11 and 21 open a new room. With the Auto Fish gamepass, its nets catch fish too."
    }
  },
  {
    name: { fr: "/passe", en: "/pass" },
    category: "progression",
    desc: {
      fr: "Le passe de combat du mois : 30 paliers débloqués en jouant. La voie Premium (3000 Monocoins) donne plus de récompenses et le titre Champion de la saison Ultime au dernier palier. Les récompenses non réclamées arrivent par courrier à la fin du mois. Elles sont les mêmes chaque mois, les flèches montrent les 30 paliers, un Premium acheté tard donne aussi les paliers déjà atteints, et le bouton livre explique comment gagner des points.",
      en: "This month's battle pass: 30 tiers unlocked by playing. The Premium track (3000 Monocoins) gives more rewards and the Ultimate Season Champion title on the last tier. Unclaimed rewards arrive by mail when the month ends. They are the same every month, arrows show all 30 tiers, a late Premium also gives the tiers already reached, and the book button explains how to earn points."
    }
  }
];

const legalDocs = {
  tos: {
    fr: `
      <h1>Conditions d'Utilisation · Chihiro [AI]</h1>
      <p><em>Dernière mise à jour : 12 décembre 2026 (Version 2.49.0)</em></p>

      <h2>1. Acceptation des Conditions</h2>
      <p>En invitant ou en interagissant avec le bot Discord <strong>"Chihiro [AI]"</strong>, vous reconnaissez avoir lu, compris et accepté l'intégralité de ces Conditions d'Utilisation, ainsi que la Politique de Confidentialité associée. Vous acceptez également de respecter les Conditions d'Utilisation officielles de Discord.</p>
      <p>Si vous n'êtes pas d'accord avec l'une de ces conditions, veuillez cesser d'utiliser le bot et le retirer de votre serveur.</p>

      <h2>2. Licence d'Utilisation & Règles du Jeu</h2>
      <p>Chihiro [AI] est un projet de fan non officiel fourni "tel quel", à des fins de divertissement et d'apprentissage.</p>
      <ul>
        <li><strong>Usage Autorisé :</strong> L'utilisation du bot se limite à ses fonctionnalités de jeu prévues (Tamagotchi, mini-jeux, inventaire, courrier, etc.).</li>
        <li><strong>Usage Interdit :</strong> Il est strictement interdit d'exploiter des bugs, d'automatiser des requêtes (macro / auto-clicker) pour nuire au service ou fausser les classements, ou d'utiliser le bot à des fins malveillantes ou commerciales.</li>
        <li><strong>Objets virtuels :</strong> Les Monocoins, les cartes, les boosters, le VIP, les gamepass et le passe de combat sont fictifs : ils n'ont aucune valeur réelle et ne s'achètent ni ne se revendent contre de l'argent réel.</li>
        <li><strong>Commandes Restreintes :</strong> Les commandes de développement (<code>/dev</code>) et d'administration (<code>/reset</code>) sont strictement réservées à l'équipe de développement.</li>
      </ul>

      <h2>3. Disponibilité et Arrêt du Service</h2>
      <ul>
        <li><strong>Disponibilité :</strong> Le bot est hébergé sur une infrastructure privée. Aucune garantie de disponibilité 24/7 ininterrompue n'est offerte. Des interruptions pour maintenance ou pannes techniques peuvent survenir.</li>
        <li><strong>Droit de Résiliation :</strong> Nous nous réservons le droit de suspendre ou de révoquer l'accès au bot à tout utilisateur ou serveur qui violerait ces conditions, sans préavis.</li>
        <li><strong>Arrêt du Projet :</strong> Le développeur se réserve le droit de cesser le développement, la maintenance ou l'hébergement du bot Chihiro [AI] à tout moment, de manière permanente et sans préavis.</li>
      </ul>

      <h2>4. Intelligence Artificielle</h2>
      <ul>
        <li><strong>Réponses générées :</strong> Les réponses de Chihiro en discussion (<code>/discuter parler</code>, mention ou réponse à ses messages) sont générées automatiquement par des services d'IA tiers. Elles peuvent être inexactes, incomplètes ou inappropriées.</li>
        <li><strong>Responsabilité :</strong> Ces réponses ne reflètent pas l'avis du développeur, qui ne peut être tenu responsable de leur contenu ni de l'usage qui en est fait.</li>
        <li><strong>Filtres :</strong> Les contenus sexuels et les insultes sont filtrés, sans garantie d'efficacité totale. Tenter de contourner ces protections est interdit et peut entraîner une exclusion du bot.</li>
      </ul>

      <h2>5. Contact & Support</h2>
      <p>Pour toute question ou préoccupation relative à ces conditions ou au bot, veuillez contacter le développeur :</p>
      <p><strong>Discord :</strong> @xkitsoune (ID: <code>437953038666170388</code>)<br>
      <strong>Serveur de Support :</strong> <a href="https://discord.gg/UzPgkAeshc" target="_blank" rel="noopener">Rejoindre le serveur</a></p>
    `,
    en: `
      <h1>Terms of Service · Chihiro [AI]</h1>
      <p><em>Last Updated: December 12, 2026 (Version 2.49.0)</em></p>

      <h2>1. Acceptance of Terms</h2>
      <p>By inviting or interacting with the Discord bot <strong>"Chihiro [AI]"</strong>, you acknowledge that you have read, understood, and agree to be bound by these entire Terms of Service, as well as the associated Privacy Policy. You also agree to comply with Discord's official Terms of Service.</p>
      <p>If you do not agree with any of these terms, please cease using the bot and remove it from your server.</p>

      <h2>2. User License & Fair Play</h2>
      <p>Chihiro [AI] is an unofficial fan project provided "as is" for entertainment and educational purposes.</p>
      <ul>
        <li><strong>Permitted Use:</strong> Use of the bot is limited to its intended features (Tamagotchi, mini-games, inventory, mail, etc.).</li>
        <li><strong>Prohibited Use:</strong> Exploiting bugs, macro automation, spamming commands to disrupt service or manipulate leaderboards, or using the bot for commercial or malicious purposes is strictly forbidden.</li>
        <li><strong>Virtual Items:</strong> Monocoins, cards, boosters, VIP, gamepasses and the battle pass are fictional: they have no real-world value and cannot be bought or sold for real money.</li>
        <li><strong>Restricted Commands:</strong> Development (<code>/dev</code>) and administrative (<code>/reset</code>) commands are strictly reserved for the bot developer.</li>
      </ul>

      <h2>3. Availability & Service Termination</h2>
      <ul>
        <li><strong>Availability:</strong> The bot is hosted on private infrastructure. No guarantee of 24/7 uptime is provided. Outages and maintenance may occur.</li>
        <li><strong>Termination Right:</strong> We reserve the right to suspend or revoke access to the bot for any user or guild violating these terms without prior notice.</li>
        <li><strong>Discontinuation:</strong> The developer reserves the right to cease development, maintenance, or hosting of the bot at any time, permanently and without notice.</li>
      </ul>

      <h2>4. Artificial Intelligence</h2>
      <ul>
        <li><strong>Generated replies:</strong> Chihiro's chat replies (<code>/chat talk</code>, mentions or replies to Chihiro's messages) are generated automatically by third-party AI services. They may be inaccurate, incomplete or inappropriate.</li>
        <li><strong>Liability:</strong> These replies do not reflect the developer's views, and the developer cannot be held responsible for their content or for how they are used.</li>
        <li><strong>Filters:</strong> Sexual content and insults are filtered, with no guarantee of complete effectiveness. Trying to bypass these protections is forbidden and may lead to being banned from the bot.</li>
      </ul>

      <h2>5. Contact & Support</h2>
      <p>For any questions or support requests, please contact the developer:</p>
      <p><strong>Discord:</strong> @xkitsoune (ID: <code>437953038666170388</code>)<br>
      <strong>Support Server:</strong> <a href="https://discord.gg/UzPgkAeshc" target="_blank" rel="noopener">Join our server</a></p>
    `
  },
  privacy: {
    fr: `
      <h1>Politique de Confidentialité · Chihiro [AI]</h1>
      <p><em>Dernière mise à jour : 17 décembre 2026 (Version 2.53.5)</em></p>

      <h2>1. Données Collectées</h2>
      <p>Chihiro [AI] est un jeu persistant. Pour fonctionner, il sauvegarde uniquement les informations nécessaires au gameplay associées à votre compte Discord :</p>
      <ul>
        <li><strong>Identifiant Discord :</strong> Votre identifiant numérique Discord (User ID) est utilisé comme clé unique pour lier vos sauvegardes de jeu.</li>
        <li><strong>État du Tamagotchi :</strong> Vos jauges d'Espoir, de Faim et de Désespoir, la propreté de la chambre (nombre de cacas et compteur de pas), votre solde de Monocoins, le statut d'activité (éveillé / endormi) et votre inventaire.</li>
        <li><strong>Mode École :</strong> Les élèves de votre classe, leur énergie et leurs tâches, les chapitres terminés, les matériaux, outils et objets fabriqués, la propreté de l'école, les Monokuma de secours construits, les tickets de voyage, les temps libres du jour, les cadeaux préférés découverts et les cœurs des bulletins.</li>
        <li><strong>Neo World Quest :</strong> Votre personnage (camp, race, sexe, classe, niveau, statistiques), ses objets et ses octets, sa zone et ses voyages, sa progression dans les chapitres, son équipement et ses niveaux de forge, ses missions du jour, ses trophées d'arène, ses points de guerre des camps, ses dégâts contre le boss mondial, sa réputation, ses techniques, ses expéditions, son équipe, ses invitations, les renforts demandés, ses victoires de la semaine, la date de votre dernière partie, et votre choix de recevoir ou non un message privé à l'arrivée et au retour d'une expédition. Les classements, le boss mondial, l'arène, les duels et les équipes montrent aux autres joueurs votre pseudo, votre personnage et ses résultats. Vos coéquipiers voient aussi si vous avez joué ces dernières 24 heures, et une invitation d'équipe est publiée dans le salon où elle est envoyée.</li>
        <li><strong>Cartes (Chihiro TCG) :</strong> Les cartes que vous possédez, leur nombre et leurs étoiles, vos boosters en stock et achetés, le nombre de boosters ouverts et vos compteurs de victoires et de garantie. Le nombre total d'exemplaires de chaque carte est affiché à tous, sans lien avec votre identité. Votre carte favorite. Votre profil (/profile) et votre classeur (/tcg collection), que les autres joueurs peuvent ouvrir, montrent votre collection, votre carte favorite et vos cartes les plus rares ; les classements Cartes montrent votre pseudo et vos totaux. Les boosters ouverts et les cartes rares tirées sont notés dans un journal privé réservé au développeur. Votre liste de souhaits (visible par le joueur avec qui vous échangez) et votre choix de recevoir ou non un message privé quand le booster du jour est prêt.</li>
        <li><strong>Parrainage :</strong> Si vous choisissez un parrain avec <code>/parrainage</code>, l'identifiant Discord de votre parrain, la date de ce lien et la date de la récompense. La date de création de votre compte Discord, déduite de votre identifiant, est vérifiée à ce moment sans être enregistrée. Votre parrain voit votre mention et votre niveau dans son panneau tant que vous n'avez pas atteint le niveau 3.</li>
        <li><strong>Statut VIP :</strong> Si vous l'achetez ou que le développeur vous l'accorde, la date de fin du statut et les semaines déjà payées.</li>
        <li><strong>Votes top.gg :</strong> Si vous utilisez <code>/voter</code>, la date du dernier vote récompensé et le nombre de votes récompensés.</li>
        <li><strong>Marché, mine et passe :</strong> Les cartes que vous mettez aux enchères, les prix, les enchères et les achats (les autres joueurs voient votre pseudo de vendeur), le résultat de vos ventes (vendue ou invendue) tant que vous ne l'avez pas vu dans /chihiro, le niveau et la dernière récolte de votre mine, la dernière intervention de l'Ange Gardien, vos points et paliers du passe de combat et les gamepass achetés, et les nouveautés que vous avez déjà ouvertes depuis /chihiro.</li>
        <li><strong>Statistiques de Progression :</strong> Vos scores de mini-jeux (parties jouées / victoires), succès débloqués, poissons pêchés, niveau, XP, titres, quêtes, capsules, duels, temps de recharge, scores hebdomadaires, et les jauges et tours bonus des MonoMono Slots.</li>
        <li><strong>Discussion avec l'IA :</strong> Le texte de vos messages à Chihiro, votre pseudo et un court historique de la conversation (gardé en mémoire quelques heures au maximum).</li>
        <li><strong>Message choisi par clic droit :</strong> Avec « Faire répondre Chihiro », le texte du message choisi et le pseudo de son auteur sont traités comme un message envoyé à Chihiro, même si cet auteur n'utilise pas le bot. Les autres messages du salon ne sont pas lus par cette commande.</li>
        <li><strong>Personnes dont vous parlez à Chihiro (mémoire commune) :</strong> Quand vous taguez quelqu'un en lui parlant, y compris en MP, le bot peut enregistrer l'identifiant et le pseudo de la personne, un court extrait de votre message, votre identifiant et la date. L'extrait peut inclure votre message précédent si Chihiro vous avait posé une question. <strong>Le pseudo de la personne et ces extraits sont communs à tous les joueurs, sur tous les serveurs et en MP</strong> : ils peuvent apparaître dans les réponses de Chihiro à d'autres personnes. Votre identifiant n'est pas transmis à l'IA avec ces notes. Les messages contenant un point d'interrogation ne sont pas enregistrés dans cette mémoire. Des filtres automatiques écartent aussi les liens, adresses e-mail, numéros de téléphone et contenus inappropriés, sans garantie d'efficacité totale. Le bot garde au maximum 6 extraits par personne et 30 par auteur. Chaque extrait n'est plus utilisé 90 jours après son enregistrement, puis est supprimé automatiquement. Le développeur peut aussi créer une fiche sur une personne, sans durée limitée. Les notes privées créées avec la version 2.21.0 ne sont ni partagées ni utilisées. Elles sont supprimées automatiquement 90 jours après leur dernière mise à jour.</li>
        <li><strong>Données de Courrier :</strong> Les messages reçus ou envoyés via le système <code>/mail</code>, ainsi que les pièces jointes (objets / Monocoins). Les notes de mise à jour du bot sont aussi déposées dans la boîte <code>/mail</code> de chaque joueur (jamais en message privé Discord).</li>
        <li><strong>Logs :</strong> Le bot envoie des logs dans des salons Discord privés, visibles uniquement par les administrateurs du serveur support. Ils servent à la modération et à corriger les problèmes. Ils peuvent inclure votre identifiant, votre pseudo, votre avatar, les commandes utilisées et leurs options, le serveur et le salon, les discussions avec Chihiro, les mails (objet, texte, destinataire et pièces jointes), les achats, échanges et duels, les changements de Monocoins, les votes top.gg récompensés, les nouveaux joueurs, les game over et les erreurs. Les logs indiquent aussi les serveurs que le bot rejoint ou quitte, avec leur nom, leur identifiant, leur nombre de membres et l'identifiant de leur propriétaire. Ils peuvent contenir un lien d'invitation vers un serveur. Les logs déjà envoyés dans ces salons ne sont pas supprimés automatiquement, même si vous supprimez un mail ou effacez une discussion. Des journaux d'erreurs temporaires peuvent aussi être conservés sur le serveur du bot.</li>
      </ul>

      <h2>2. Stockage & Sécurité</h2>
      <p>Toutes les données sont stockées de manière sécurisée dans une base de données locale (SQLite) hébergée sur un serveur dédié privé sous Linux. L'accès aux données est strictement réservé au développeur du bot.</p>

      <h2>3. Partage des Données</h2>
      <p><strong>Aucune donnée n'est vendue ni louée.</strong> Les données du jeu restent au sein de l'application Chihiro. Les notes de la mémoire commune peuvent apparaître dans les réponses de Chihiro à d'autres personnes, comme expliqué plus haut.</p>
      <p><strong>Discussion avec l'IA :</strong> quand vous parlez à Chihiro ou le faites répondre à un message, ce message (les mentions y sont remplacées par des noms quand ils sont disponibles), le pseudo de son auteur, le vôtre, un court historique et les informations utiles de la mémoire commune sont envoyés à un fournisseur d'IA tiers (Groq, Google Gemini, OpenRouter ou Pollinations) pour générer la réponse. Le message et la réponse apparaissent aussi dans les logs privés décrits plus haut. N'envoyez aucune information personnelle à l'IA.</p>
      <p><strong>Votes :</strong> quand vous utilisez <code>/voter</code> ou son bouton de vérification, votre identifiant Discord est envoyé à top.gg pour savoir si vous avez voté. top.gg renvoie la date du vote, son expiration et son poids (double le week-end). Le vote lui-même se fait sur le site de top.gg, selon sa propre politique de confidentialité.</p>

      <h2>4. Vos Droits & Suppression des Données</h2>
      <ul>
        <li><strong>Gestion des Mails :</strong> Vous pouvez supprimer individuellement vos courriers directement depuis l'interface <code>/mail liste</code> grâce au bouton <em>Supprimer</em>.</li>
        <li><strong>Mémoire des personnes :</strong> <code>/discuter effacer</code> efface l'historique de la discussion du salon, mais pas la mémoire commune. Même si vous n'utilisez pas le bot, vous pouvez demander au développeur de supprimer les informations enregistrées sur vous ou d'empêcher l'ajout de nouvelles notes sur votre compte. Pour appliquer ce blocage, il conserve votre identifiant et votre pseudo. Vous pouvez aussi demander la suppression des notes que vous avez créées.</li>
        <li><strong>Suppression Complète :</strong> Conformément au RGPD et aux règles de confidentialité de Discord, vous pouvez demander à tout moment la purge totale et définitive de toutes vos données en contactant le développeur sur Discord.</li>
      </ul>

      <h2>5. Contact</h2>
      <p>Pour exercer vos droits ou pour toute question concernant vos données :<br>
      <strong>Contact :</strong> @xkitsoune (ID: <code>437953038666170388</code>)<br>
      <strong>Serveur :</strong> <a href="https://discord.gg/UzPgkAeshc" target="_blank" rel="noopener">discord.gg/UzPgkAeshc</a></p>
    `,
    en: `
      <h1>Privacy Policy · Chihiro [AI]</h1>
      <p><em>Last Updated: December 17, 2026 (Version 2.53.5)</em></p>

      <h2>1. Collected Data</h2>
      <p>Chihiro [AI] is a persistent bot. To function, it only stores the data strictly necessary for game progression linked to your Discord account:</p>
      <ul>
        <li><strong>Discord User ID:</strong> Your numerical Discord ID is used as a unique primary key to bind your game saves.</li>
        <li><strong>Tamagotchi State:</strong> Your Hope, Hunger & Despair gauges, room cleanliness (poop count and step counter), Monocoins balance, activity status (awake / asleep), and inventory items.</li>
        <li><strong>School Mode:</strong> The students of your class, their energy and tasks, finished chapters, gathered materials, tools and crafted items, the school's cleanliness, the Monokuma backups you built, Trip Tickets, today's free time, the favourite presents you discovered and report card hearts.</li>
        <li><strong>Neo World Quest:</strong> Your character (side, race, sex, class, level, stats), its items and bytes, its zone and trips, its chapter progress, its gear and forge levels, daily missions, arena trophies, faction war points, world boss damage, reputation, techniques, expeditions, team, invitations, backup calls, weekly wins, the date you last played, and whether you want a direct message on arrival and when an expedition returns. Rankings, the world boss, the arena, duels and teams show other players your username, your character and its results. Your teammates also see whether you played in the last 24 hours, and a team invitation is posted in the channel where it is sent.</li>
        <li><strong>Cards (Chihiro TCG):</strong> The cards you own, their number and stars, your boosters in stock and bought, how many boosters you opened, and your win and guarantee counters. The total number of copies of each card is shown to everyone, without any link to you. Your favourite card. Your profile (/profile) and your binder (/tcg collection), which other players can open, show your collection, your favourite card and your rarest cards; the Cards leaderboards show your name and totals. Boosters opened and rare cards drawn are written to a private log only the developer can see. Your wishlist (visible to the player you are trading with) and whether you want a direct message when your daily booster is ready.</li>
        <li><strong>Referral:</strong> If you pick a sponsor with <code>/referral</code>, your sponsor's Discord ID, the date of this link and the date of the reward. The creation date of your Discord account, read from your ID, is checked at that moment and not stored. Your sponsor sees your mention and your level in their panel until you reach level 3.</li>
        <li><strong>VIP status:</strong> If you buy it or the developer grants it, its end date and the weeks already paid out.</li>
        <li><strong>top.gg votes:</strong> If you use <code>/vote</code>, the date of your last rewarded vote and your number of rewarded votes.</li>
        <li><strong>Market, mine and pass:</strong> The cards you auction, prices, bids and purchases (other players see your seller name), the result of your sales (sold or unsold) until you have seen it in /chihiro, your mine level and last collection, the last time your Guardian Angel saved you, your battle pass points and tiers, and the gamepasses you bought, and which new features you already opened from /chihiro.</li>
        <li><strong>Progression Statistics:</strong> Mini-game records (games played / won), unlocked achievements, fishing bestiary entries, level, XP, titles, quests, capsules, duels, cooldowns, weekly scores and your MonoMono Slots gauges and bonus spins.</li>
        <li><strong>AI Chat:</strong> The text of your messages to Chihiro, your display name and a short conversation history (kept in memory for a few hours at most).</li>
        <li><strong>Message selected by right-click:</strong> With "Make Chihiro reply", the text of the selected message and its author's name are processed like a message sent to Chihiro, even if that author does not use the bot. This command does not read other messages in the channel.</li>
        <li><strong>People you tell Chihiro about (shared memory):</strong> When you tag someone while talking to him, including in DMs, the bot may store the person's ID and name, a short excerpt of your message, your ID and the date. The excerpt may include your previous message if Chihiro had asked you a question. <strong>The person's name and these excerpts are shared across all players, in every server and DM</strong>: they may appear in Chihiro's replies to other people. Your ID is not sent to the AI with these notes. Messages containing a question mark are not saved in this memory. Automatic filters also reject links, email addresses, phone numbers and inappropriate content, with no guarantee of complete effectiveness. The bot keeps up to 6 excerpts per person and 30 per author. Each excerpt stops being used 90 days after it is saved, then is deleted automatically. The developer can also create a profile about a person, with no time limit. Private notes created with version 2.21.0 are neither shared nor used. They are deleted automatically 90 days after their last update.</li>
        <li><strong>Mailbox Data:</strong> Messages received or sent through the <code>/mail</code> system, including attached gifts and Monocoins. The bot's update notes are also placed in every player's <code>/mail</code> box (never sent as Discord direct messages).</li>
        <li><strong>Logs:</strong> The bot sends logs to private Discord channels that only administrators of the support server can see. They are used for moderation and troubleshooting. They may include your ID, name, avatar, the commands you use and their options, the server and channel, your chats with Chihiro, your mail (subject, text, recipient and attachments), purchases, trades and duels, Monocoin changes, rewarded top.gg votes, new players, game overs and errors. The logs also show when the bot joins or leaves a server, with its name, ID, member count and owner's ID. They may contain an invite link to a server. Logs already sent to these channels are not deleted automatically, even if you delete a mail or clear a chat. Temporary error logs may also be kept on the bot's server.</li>
      </ul>

      <h2>2. Storage & Security</h2>
      <p>All data is securely stored inside a local SQLite database hosted on a private dedicated Linux server. Access is strictly restricted to the bot developer.</p>

      <h2>3. Third-Party Sharing</h2>
      <p><strong>We never sell or rent your data.</strong> Game data stays within the bot's private ecosystem. Notes from the shared memory may appear in Chihiro's replies to other people, as explained above.</p>
      <p><strong>AI chat:</strong> when you talk to Chihiro or make him reply to a message, that message (mentions are replaced by names when available), its author's name, your own name, a short history and relevant information from the shared memory are sent to a third-party AI provider (Groq, Google Gemini, OpenRouter or Pollinations) to generate the reply. The message and the reply also appear in the private logs described above. Do not send any personal information to the AI.</p>
      <p><strong>Votes:</strong> when you use <code>/vote</code> or its check button, your Discord ID is sent to top.gg to see whether you voted. top.gg returns the vote date, its expiry and its weight (double on weekends). Voting itself happens on the top.gg website, under its own privacy policy.</p>

      <h2>4. Your Rights & Data Deletion</h2>
      <ul>
        <li><strong>Mail Management:</strong> You can delete any mail at any time directly through the <code>/mail box</code> interface using the <em>Delete</em> button.</li>
        <li><strong>People memory:</strong> <code>/chat clear</code> clears the channel's conversation history, but not the shared memory. Even if you don't use the bot, you can ask the developer to delete the information stored about you, or to stop new notes from being added about your account. To apply this block, the developer keeps your ID and name. You can also ask for the notes you created to be deleted.</li>
        <li><strong>Full Deletion:</strong> You may request the permanent and complete deletion of all your stored data by contacting the bot developer on Discord.</li>
      </ul>

      <h2>5. Contact</h2>
      <p>For any privacy inquiries or deletion requests:<br>
      <strong>Contact:</strong> @xkitsoune (ID: <code>437953038666170388</code>)<br>
      <strong>Support Server:</strong> <a href="https://discord.gg/UzPgkAeshc" target="_blank" rel="noopener">discord.gg/UzPgkAeshc</a></p>
    `
  },
  readme: {
    fr: `
      <h1>Documentation Officielle · Chihiro [AI] v2.53.5</h1>
      <blockquote>
        <strong>Danganronpa Fan Project :</strong> Chihiro [AI] est un bot Discord d'apprentissage et de divertissement inspiré du chef-d'œuvre de Spike Chunsoft.
      </blockquote>

      <h2>Introduction</h2>
      <p>Chihiro Fujisaki, l'Ultime Programmeur, a conçu une Intelligence Artificielle révolutionnaire nommée <em>Alter Ego</em>. Ce bot Discord vous permet de prendre soin de Chihiro, d'explorer l'Académie d'Espoir, de participer à des procès de classe palpitants et de vous mesurer à Monokuma !</p>

      <h2>Fonctionnalités Clés</h2>
      <ul>
        <li><strong>Tamagotchi Persistant :</strong> Nourrissez votre Chihiro, mettez-le au lit, nettoyez sa chambre et veillez sur ses jauges d'Espoir, de Faim et de Désespoir.</li>
        <li><strong>Dashboard e-Handbook v2 :</strong> Avec la commande racine <code>/chihiro</code>, accédez instantanément à toutes les commandes majeures sans retenir de syntaxes compliquées.</li>
        <li><strong>Mini-Jeux Danganronpa :</strong> Débats Non-Stop, duels de réfutation, pendu et morpion contre Chiaki Nanami.</li>
        <li><strong>Économie & Collection :</strong> Gagnez des Monocoins, attrapez des dizaines d'espèces de poissons au Lac de l'Espoir (dont de rares poissons chromatiques) et tentez votre chance à la Machine MonoMono.</li>
        <li><strong>Mode École :</strong> 10 chapitres pour construire les Monokuma de secours, recruter la classe et remplir les bulletins.</li>
        <li><strong>Neo World Quest :</strong> Un RPG sans fin dans la console de Chiaki : camps, races, classes Ultimes, combats au tour par tour, boss, voyages en temps réel, Ruines Néo, équipement, forge, procès de classe, missions, équipes, expéditions, réputation, guerre des camps, boss mondial, arène et duels.</li>
        <li><strong>Chihiro TCG :</strong> 1854 cartes Danganronpa (DR1, DR2, V3 et séries spéciales) à collectionner, 7 raretés, boosters quotidiens et étoiles jusqu'à 10 avec <code>/tcg</code>.</li>
        <li><strong>Marché, mine et passe :</strong> Enchères de cartes, liste de souhaits, mine qui travaille sans vous, passe de combat mensuel et gamepass permanents.</li>
        <li><strong>Progression :</strong> Niveaux, XP, titres, prestige, quêtes quotidiennes, objectif commun hebdomadaire, classement de la semaine, Happy Hour quotidienne, roue de Monokuma, codes cadeaux et week-ends ×2 XP.</li>
        <li><strong>Parrainage :</strong> Invitez un ami avec <code>/parrainage</code> : à son niveau 3, vous recevez tous les deux une capsule et des Monocoins.</li>
        <li><strong>Discussion IA :</strong> Parlez avec Chihiro dans votre langue. Les réponses sont générées par une IA tierce et filtrées contre les contenus sexuels et les insultes.</li>
        <li><strong>Boîte Mail Components V2 :</strong> Une messagerie Discord ultra soignée avec des conteneurs interactifs pour envoyer des lettres et des cadeaux.</li>
      </ul>

      <h2>Avertissement Légal</h2>
      <p>Ce bot est un projet de fan non officiel créé à des fins de divertissement uniquement. Il n'est en aucun cas affilié à <strong>Spike Chunsoft Co., Ltd.</strong> Tous les droits, noms de personnages et visuels appartiennent à leurs ayants droit respectifs.</p>
    `,
    en: `
      <h1>Official Documentation · Chihiro [AI] v2.53.5</h1>
      <blockquote>
        <strong>Danganronpa Fan Project:</strong> Chihiro [AI] is an entertainment Discord bot inspired by Spike Chunsoft's acclaimed franchise.
      </blockquote>

      <h2>Introduction</h2>
      <p>Chihiro Fujisaki, the Ultimate Programmer, created the revolutionary artificial intelligence named <em>Alter Ego</em>. This Discord bot allows you to care for Chihiro, explore Hope's Peak Academy, take part in thrilling Class Trials, and face Monokuma!</p>

      <h2>Key Features</h2>
      <ul>
        <li><strong>Persistent Tamagotchi:</strong> Feed your Chihiro, put him to bed, clean his room, and nurture his Hope, Hunger & Despair gauges.</li>
        <li><strong>e-Handbook Dashboard v2:</strong> Use <code>/chihiro</code> to open a streamlined, interactive control panel with 8 fast shortcuts.</li>
        <li><strong>Danganronpa Mini-Games:</strong> Non-Stop Debates, Rebuttal Showdowns, Hangman's Gambit, and Tic-Tac-Toe against Chiaki Nanami.</li>
        <li><strong>Economy & Collecting:</strong> Earn Monocoins, fish unique species in the Lake of Hope (including rare chromatic fish) and try your luck at the MonoMono Machine.</li>
        <li><strong>School Mode:</strong> 10 chapters to build the backup Monokumas, recruit your class and fill report cards.</li>
        <li><strong>Neo World Quest:</strong> An endless RPG inside Chiaki's console: sides, races, Ultimate classes, turn-based fights, bosses, real-time trips, the Neo Ruins, gear, a forge, class trials, missions, teams, expeditions, reputation, a faction war, a world boss, the arena and duels.</li>
        <li><strong>Chihiro TCG:</strong> 1854 Danganronpa cards (DR1, DR2, V3 and special series) to collect, 7 rarities, daily boosters and up to 10 stars with <code>/tcg</code>.</li>
        <li><strong>Market, mine and pass:</strong> Card auctions, a wishlist, a mine that works without you, a monthly battle pass and permanent gamepasses.</li>
        <li><strong>Progression:</strong> Levels, XP, titles, prestige, daily quests, a weekly community goal, a weekly leaderboard, a daily Happy Hour, Monokuma's wheel, gift codes and ×2 XP weekends.</li>
        <li><strong>Referral:</strong> Invite a friend with <code>/referral</code>: when they reach level 3, you both get a capsule and Monocoins.</li>
        <li><strong>AI Chat:</strong> Talk with Chihiro in your language. Replies are generated by a third-party AI and filtered against sexual content and insults.</li>
        <li><strong>Components V2 Mailbox:</strong> A clean, modern messaging interface designed with Discord's latest Components V2 containers.</li>
      </ul>

      <h2>Legal Disclaimer</h2>
      <p>This bot is an unofficial fan project created solely for entertainment purposes. It is not affiliated with <strong>Spike Chunsoft Co., Ltd.</strong> All rights, names, and assets belong to their respective copyright holders.</p>
    `
  }
};

const i18nTexts = {
  "page_title": { fr: "Chihiro [AI] · L'Ultime Bot Discord Danganronpa", en: "Chihiro [AI] · The Ultimate Danganronpa Discord Bot" },
  "meta_desc": { fr: "Chihiro [AI] est un bot Discord Danganronpa persistant avec Tamagotchi Alter Ego, mini-jeux de procès de classe, pêche, quêtes, niveaux, cartes de profil et boîte mail Components V2.", en: "Chihiro [AI] is a persistent Danganronpa Discord bot with an Alter Ego Tamagotchi, Class Trial mini-games, fishing, quests, levels, profile cards and a Components V2 mailbox." },
  "skip": { fr: "Aller au contenu", en: "Skip to content" },
  "nav_features": { fr: "Fonctionnalités", en: "Features" },
  "nav_commands": { fr: "Commandes", en: "Commands" },
  "nav_docs": { fr: "Documentation & ToS", en: "Docs & ToS" },
  "nav_support": { fr: "Support Discord", en: "Support Server" },
  "dock_features": { fr: "Fonctions", en: "Features" },
  "dock_legal": { fr: "Légal", en: "Legal" },
  "hero_tag": { fr: "ALTER EGO v2.53.5 EN LIGNE", en: "ALTER EGO v2.53.5 ONLINE" },
  "hero_title": { fr: "L'Ultime Intelligence Artificielle sur Discord", en: "The Ultimate Artificial Intelligence on Discord" },
  "hero_subtitle": { fr: "Prenez soin de Chihiro, participez aux débats de classe contre Monokuma, montez de niveau avec les quêtes et vivez l'expérience Danganronpa sur vos serveurs !", en: "Care for Chihiro, engage in Class Trials against Monokuma, level up with daily quests, and experience Danganronpa on Discord!" },
  "btn_invite": { fr: "Inviter Chihiro", en: "Invite Chihiro" },
  "btn_support": { fr: "Serveur de Support", en: "Support Server" },
  "talk_label": { fr: "Parler à Chihiro", en: "Talk to Chihiro" },
  "sprite_hint": { fr: "Clique sur Chihiro pour lui parler !", en: "Click on Chihiro to talk!" },
  "features_tag": { fr: "CAPACITÉS DU SYSTÈME", en: "SYSTEM CAPABILITIES" },
  "features_title": { fr: "Une immersion complète dans l'Espoir", en: "Complete immersion in Hope" },
  "features_desc": { fr: "Développé pour apporter l'ambiance authentique de Kibougamine avec une interface ultra-moderne.", en: "Built to bring the authentic Hope's Peak vibe with state-of-the-art Discord components." },
  "feat1_title": { fr: "e-Handbook & Tamagotchi", en: "e-Handbook & Tamagotchi" },
  "feat1_desc": { fr: "Dashboard interactif /chihiro avec 9 raccourcis rapides, jauges d'Espoir/Faim/Désespoir, thèmes de personnages et cartes de profil V2.", en: "Interactive /chihiro dashboard with 8 shortcuts, Hope/Hunger/Despair gauges, character themes, and custom V2 profile cards." },
  "feat2_title": { fr: "Mini-Jeux & Débats de Classe", en: "Class Trials & Mini-Games" },
  "feat2_desc": { fr: "Défiez Monokuma en Débat Non-Stop, duel de réfutation, jeu du pendu ou morpion contre Chiaki Nanami, et tentez MonoMono Slots ou le blackjack contre Celestia.", en: "Battle Monokuma in Non-Stop Debates, Rebuttal Showdowns, Hangman's Gambit or Tic-Tac-Toe against Chiaki Nanami, and try MonoMono Slots or Blackjack against Celestia." },
  "feat3_title": { fr: "Lac de l'Espoir & Capsules", en: "Lake of Hope & Capsules" },
  "feat3_desc": { fr: "Pêchez des dizaines d'espèces uniques, traquez les poissons chromatiques, défiez vos amis en duel et ouvrez des capsules MonoMono.", en: "Catch dozens of unique species, hunt chromatic fish, challenge friends to duels and open MonoMono capsules." },
  "feat4_title": { fr: "Boîte Mail Components V2", en: "Components V2 Mailbox" },
  "feat4_desc": { fr: "Système de courrier nouvelle génération avec boutons d'actions et envoi de pièces jointes sans spam.", en: "Next-gen mailbox with quick actions, attachments, and zero-spam delivery." },
  "feat5_title": { fr: "Neo World Quest", en: "Neo World Quest" },
  "feat5_desc": { fr: "Un RPG sans fin dans la console pixel de Chiaki : choisissez votre camp, votre race et votre classe Ultime, battez des boss, forgez votre équipement, formez une équipe et envoyez Alter Ego en expédition.", en: "An endless RPG inside Chiaki's pixel console: pick your side, race and Ultimate class, beat bosses, forge your gear, team up and send Alter Ego on expeditions." },
  "feat6_title": { fr: "Mode École", en: "School Mode" },
  "feat6_desc": { fr: "10 chapitres pour reconstruire les Monokuma de secours, recruter toute la classe et remplir les bulletins.", en: "10 chapters to rebuild the backup Monokumas, recruit the whole class and fill report cards." },
  "feat7_title": { fr: "Chihiro TCG", en: "Chihiro TCG" },
  "feat7_desc": { fr: "1854 cartes Danganronpa (DR1, DR2, V3 et séries spéciales) à collectionner avec /tcg : boosters quotidiens, 7 raretés, étoiles et un index mondial.", en: "1854 Danganronpa cards (DR1, DR2, V3 and special series) to collect with /tcg: daily boosters, 7 rarities, stars and a worldwide index." },
  "feat8_title": { fr: "Marché, Mine & Passe", en: "Market, Mine & Pass" },
  "feat8_desc": { fr: "Enchères de cartes, liste de souhaits, mine qui travaille sans toi, passe de combat mensuel et gamepass permanents.", en: "Card auctions, a wishlist, a mine that works without you, a monthly battle pass and permanent gamepasses." },
  "gallery_label": { fr: "Galerie d'écrans du bot", en: "Bot screenshot gallery" },
  "gallery_prev": { fr: "Image précédente", en: "Previous image" },
  "gallery_next": { fr: "Image suivante", en: "Next image" },
  "g1": { fr: "Élève ton Alter Ego", en: "Raise your Alter Ego" },
  "g2": { fr: "Gagne le procès de classe", en: "Win the Class Trial" },
  "g3": { fr: "Attrape 50 poissons", en: "Catch 50 fish" },
  "g4": { fr: "Ouvre des capsules MonoMono", en: "Open MonoMono capsules" },
  "g5": { fr: "Grimpe dans les classements", en: "Climb the leaderboards" },
  "cmd_tag": { fr: "CONSOLE DES COMMANDES", en: "COMMAND CONSOLE" },
  "cmd_title": { fr: "Toutes les commandes en un coup d'œil", en: "All commands at a glance" },
  "search_label": { fr: "Rechercher une commande", en: "Search for a command" },
  "search_placeholder": { fr: "Rechercher une commande...", en: "Search for a command..." },
  "cat_label": { fr: "Catégories", en: "Categories" },
  "count_one": { fr: "{n} commande", en: "{n} command" },
  "count_many": { fr: "{n} commandes", en: "{n} commands" },
  "empty": { fr: "Aucune commande trouvée.", en: "No commands found." },
  "show_all": { fr: "Tout afficher", en: "Show all" },
  "read_more": { fr: "Lire la suite", en: "Read more" },
  "read_less": { fr: "Réduire", en: "Show less" },
  "tab_all": { fr: "Toutes", en: "All" },
  "tab_tamagotchi": { fr: "Tamagotchi", en: "Tamagotchi" },
  "tab_games": { fr: "Mini-Jeux", en: "Mini-Games" },
  "tab_economy": { fr: "Économie", en: "Economy" },
  "tab_fishing": { fr: "Pêche", en: "Fishing" },
  "tab_progression": { fr: "Progression", en: "Progression" },
  "tab_mail": { fr: "Courrier", en: "Mail" },
  "doc_tag": { fr: "DOCUMENTS LÉGAUX", en: "LEGAL DOCUMENTS" },
  "doc_title": { fr: "Transparence & Documentation", en: "Transparency & Documentation" },
  "tab_tos": { fr: "Conditions d'Utilisation", en: "Terms of Service" },
  "tab_privacy": { fr: "Politique de Confidentialité", en: "Privacy Policy" },
  "tab_readme": { fr: "Documentation", en: "Documentation" },
  "stat_langs": { fr: "Langues", en: "Languages" },
  "stat_cmds": { fr: "Commandes", en: "Commands" },
  "stat_hope": { fr: "Espoir", en: "Hope" },
  "stat_players": { fr: "Joueurs", en: "Players" },
  "stat_servers": { fr: "Serveurs", en: "Servers" },
  "footer_desc": { fr: "L'Ultime Programmeur et Alter Ego au service de vos serveurs Discord.", en: "The Ultimate Programmer and Alter Ego at the service of your Discord guilds." },
  "footer_nav": { fr: "Navigation", en: "Navigation" },
  "footer_community": { fr: "Communauté", en: "Community" },
  "footer_discord_terms": { fr: "Conditions Discord", en: "Discord Terms" },
  "footer_discord_privacy": { fr: "Vie Privée Discord", en: "Discord Privacy" },
  "footer_dev": { fr: "Développeur", en: "Developer" },
  "footer_copy": { fr: "© 2026 Chihiro [AI] · Développé avec Espoir par KITS Progress Inc.", en: "© 2026 Chihiro [AI] · Developed with Hope by KITS Progress Inc." },
  "footer_host": { fr: "Hébergé fièrement sur GitHub Pages.", en: "Proudly hosted on GitHub Pages." },
  "disclaimer": {
    fr: "<strong>Avertissement Fan Project :</strong> Chihiro [AI] est un projet de fan à but non lucratif créé à des fins d'apprentissage et de divertissement. Il n'est en aucun cas affilié à <strong>Spike Chunsoft Co., Ltd.</strong> Tous les noms, personnages, sprites et univers appartiennent exclusivement à leurs ayants droit respectifs.",
    en: "<strong>Fan Project Disclaimer:</strong> Chihiro [AI] is an unofficial non-profit fan project created for learning and entertainment purposes. It is in no way affiliated with <strong>Spike Chunsoft Co., Ltd.</strong> All names, characters, sprites, and assets belong exclusively to their respective rights holders."
  }
};

const categoryIcons = {
  all: 'assets/ui/star.png',
  tamagotchi: 'assets/ui/heart.png',
  games: 'assets/ui/tictactoe.png',
  economy: 'assets/ui/monocoins.png',
  fishing: 'assets/ui/fish.png',
  progression: 'assets/ui/trophy.png',
  mail: 'assets/ui/mailbox.png'
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const searchInput = document.getElementById('cmd-search');
const commandList = document.getElementById('commands-list');
const commandCount = document.getElementById('cmd-count');
const chipBar = document.getElementById('chips');
const docBody = document.getElementById('doc-body');
const docTabs = [...document.querySelectorAll('.doc-tab')];
const sprite = document.getElementById('chihiro-sprite');
const dialogueText = document.getElementById('dialogue-text');
const dialogueLive = document.getElementById('dialogue-live');

let quoteIndex = 0;
let typingTimer = 0;

function t(key) {
  return i18nTexts[key] ? i18nTexts[key][currentLang] : key;
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function fold(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function highlight(text, query) {
  const folded = fold(text);
  if (!query || folded.length !== text.length) return escapeHtml(text);
  let html = '';
  let from = 0;
  let at = folded.indexOf(query);
  while (at !== -1) {
    html += `${escapeHtml(text.slice(from, at))}<mark>${escapeHtml(text.slice(at, at + query.length))}</mark>`;
    from = at + query.length;
    at = folded.indexOf(query, from);
  }
  return html + escapeHtml(text.slice(from));
}

function matchesQuery(cmd, query) {
  return !query || [cmd.name.fr, cmd.name.en, cmd.desc[currentLang], t(`tab_${cmd.category}`)].some((text) => fold(text).includes(query));
}

function countLabel(count) {
  const singular = currentLang === 'fr' ? count <= 1 : count === 1;
  return t(singular ? 'count_one' : 'count_many').replace('{n}', count);
}

function buildChips() {
  chipBar.innerHTML = Object.keys(categoryIcons).map((cat) => `
    <button type="button" class="chip plate" data-cat="${cat}" aria-pressed="false">
      <img src="${categoryIcons[cat]}" alt="" width="22" height="22">
      <span data-i18n="tab_${cat}"></span>
      <span class="chip-count"></span>
    </button>`).join('');
}

function emptyState() {
  return `
    <div class="empty">
      <img src="assets/sprites/monokuma.webp" alt="" width="215" height="360">
      <p class="empty-quote">Upupupu...</p>
      <p>${t('empty')}</p>
      <button type="button" class="plate plate--pink" data-reset>${t('show_all')}</button>
    </div>`;
}

function renderCommands(animate = false) {
  const query = fold(searchInput.value.trim());
  const matching = commandsData.filter((cmd) => matchesQuery(cmd, query));
  const counts = { all: matching.length };
  matching.forEach((cmd) => { counts[cmd.category] = (counts[cmd.category] || 0) + 1; });

  chipBar.querySelectorAll('.chip').forEach((chip) => {
    chip.setAttribute('aria-pressed', chip.dataset.cat === currentCategory);
    chip.querySelector('.chip-count').textContent = counts[chip.dataset.cat] || 0;
  });

  const shown = matching.filter((cmd) => currentCategory === 'all' || cmd.category === currentCategory);
  commandCount.textContent = countLabel(shown.length);
  commandList.classList.toggle('is-searching', Boolean(query));
  commandList.classList.toggle('animate', animate);

  if (!shown.length) {
    commandList.innerHTML = emptyState();
    return;
  }

  commandList.innerHTML = shown.map((cmd, index) => `
    <article class="panel cmd" data-cat="${cmd.category}" style="--i:${index}">
      <span class="panel-tab"><img src="${categoryIcons[cmd.category]}" alt="" width="22" height="22">${t(`tab_${cmd.category}`)}</span>
      <h3 class="cmd-name">${highlight(cmd.name[currentLang], query)}</h3>
      <p class="cmd-desc" id="cmd-desc-${index}">${highlight(cmd.desc[currentLang], query)}</p>
      <button type="button" class="cmd-more" aria-expanded="false" aria-controls="cmd-desc-${index}" hidden><span>${t('read_more')}</span><svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></button>
    </article>`).join('');
  updateClamps();
}

function updateClamps() {
  if (commandList.classList.contains('is-searching')) return;
  commandList.querySelectorAll('.cmd:not(.is-open)').forEach((card) => {
    const desc = card.querySelector('.cmd-desc');
    card.querySelector('.cmd-more').hidden = desc.scrollHeight <= desc.clientHeight + 2;
  });
}

function renderLegalDoc(animate = false) {
  docBody.innerHTML = legalDocs[currentDoc][currentLang];
  if (!animate) return;
  docBody.classList.remove('is-entering');
  void docBody.offsetWidth;
  docBody.classList.add('is-entering');
}

function selectDoc(tab, moveFocus = false) {
  docTabs.forEach((item) => {
    item.setAttribute('aria-selected', item === tab);
    item.tabIndex = item === tab ? 0 : -1;
  });
  currentDoc = tab.dataset.doc;
  docBody.setAttribute('aria-labelledby', tab.id);
  renderLegalDoc(true);
  if (moveFocus) tab.focus();
}

function showQuote(index, announce = false) {
  const text = quotes[currentLang][index];
  quoteIndex = index;
  sprite.src = `assets/sprites/chihiro-${quoteFaces[index]}.webp`;
  if (announce) dialogueLive.textContent = text;
  clearInterval(typingTimer);
  typingTimer = 0;
  if (reducedMotion.matches) {
    dialogueText.textContent = text;
    return;
  }
  let typed = 0;
  dialogueText.textContent = '';
  typingTimer = setInterval(() => {
    typed += 1;
    dialogueText.textContent = text.slice(0, typed);
    if (typed >= text.length) {
      clearInterval(typingTimer);
      typingTimer = 0;
    }
  }, 22);
}

function talk() {
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = 0;
    dialogueText.textContent = quotes[currentLang][quoteIndex];
    return;
  }
  let next = Math.floor(Math.random() * (quotes[currentLang].length - 1));
  if (next >= quoteIndex) next += 1;
  showQuote(next, true);
  sprite.classList.remove('is-bump');
  void sprite.offsetWidth;
  sprite.classList.add('is-bump');
}

function storeLanguage(lang) {
  try {
    localStorage.setItem('lang', lang);
  } catch {
    return;
  }
}

function storedLanguage() {
  try {
    return localStorage.getItem('lang');
  } catch {
    return null;
  }
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.title = t('page_title');
  document.querySelector('meta[name="description"]').content = t('meta_desc');
  document.querySelectorAll('.lang-btn').forEach((button) => button.setAttribute('aria-pressed', button.dataset.lang === lang));
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(',').forEach((pair) => {
      const [attr, key] = pair.split(':');
      el.setAttribute(attr, t(key));
    });
  });
  renderCommands();
  renderLegalDoc();
  showQuote(quoteIndex);
}

function initialLanguage() {
  const stored = storedLanguage();
  if (stored === 'fr' || stored === 'en') return stored;
  return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

function setupGallery() {
  const track = document.getElementById('gallery-track');
  const slides = [...track.children];
  const prev = document.getElementById('gallery-prev');
  const next = document.getElementById('gallery-next');
  const counter = document.getElementById('gallery-count');
  let current = 0;
  const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const update = () => {
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    current = atEnd ? slides.length - 1 : Math.round(track.scrollLeft / step());
    counter.textContent = `${current + 1} / ${slides.length}`;
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
  };
  const go = (index) => track.scrollTo({ left: index * step(), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  track.addEventListener('scroll', update, { passive: true });
  update();
}

function setupObservers() {
  if (!('IntersectionObserver' in window)) return;
  if (!reducedMotion.matches) {
    document.documentElement.classList.add('has-reveal');
    const revealer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      revealer.unobserve(entry.target);
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => revealer.observe(el));
  }
  const links = document.querySelectorAll('[data-spy]');
  const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => {
      if (link.dataset.spy === entry.target.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['top', 'features', 'commands', 'legal'].forEach((id) => spy.observe(document.getElementById(id)));
}

function bindEvents() {
  document.querySelectorAll('.lang-btn').forEach((button) => button.addEventListener('click', () => {
    setLanguage(button.dataset.lang);
    storeLanguage(button.dataset.lang);
  }));
  document.getElementById('talk').addEventListener('click', talk);
  searchInput.addEventListener('input', () => renderCommands());

  chipBar.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip) return;
    currentCategory = chip.dataset.cat;
    renderCommands(true);
  });

  commandList.addEventListener('click', (event) => {
    const more = event.target.closest('.cmd-more');
    if (more) {
      const open = more.closest('.cmd').classList.toggle('is-open');
      more.setAttribute('aria-expanded', open);
      more.querySelector('span').textContent = t(open ? 'read_less' : 'read_more');
      return;
    }
    if (event.target.closest('[data-reset]')) {
      searchInput.value = '';
      currentCategory = 'all';
      renderCommands(true);
      searchInput.focus();
    }
  });

  document.querySelector('.doc-tabs').addEventListener('click', (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) selectDoc(tab);
  });

  document.querySelector('.doc-tabs').addEventListener('keydown', (event) => {
    const index = docTabs.indexOf(document.activeElement);
    const moves = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: docTabs.length - 1 };
    if (index < 0 || !(event.key in moves)) return;
    event.preventDefault();
    selectDoc(docTabs[(moves[event.key] + docTabs.length) % docTabs.length], true);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    searchInput.focus();
  });

  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(updateClamps);
  });

  window.addEventListener('load', () => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
    const preload = () => new Set(quoteFaces).forEach((face) => { new Image().src = `assets/sprites/chihiro-${face}.webp`; });
    if ('requestIdleCallback' in window) requestIdleCallback(preload);
    else setTimeout(preload, 1500);
  });

  if (document.fonts) document.fonts.ready.then(updateClamps);
}

async function loadLiveStats() {
  if (!STATS_GIST_ID) return;
  try {
    const response = await fetch(`https://api.github.com/gists/${STATS_GIST_ID}`);
    if (!response.ok) return;
    const gist = await response.json();
    const stats = JSON.parse(gist.files['chihiro-stats.json'].content);
    document.querySelectorAll('[data-live-stat]').forEach((el) => {
      const value = stats[el.dataset.liveStat];
      if (!Number.isInteger(value) || value <= 0) return;
      el.textContent = value.toLocaleString();
      el.closest('.stat').hidden = false;
    });
  } catch (error) {
    console.warn(error);
  }
}

function init() {
  document.querySelectorAll('[data-cmd-total]').forEach((el) => { el.textContent = commandsData.length; });
  buildChips();
  setLanguage(initialLanguage());
  setupGallery();
  setupObservers();
  bindEvents();
  loadLiveStats();
}

init();
