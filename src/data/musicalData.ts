export type CycleType = 'Cycle 2' | 'Cycle 3';

export type NiveauType = 'CP' | 'CE1' | 'CE2' | 'CM1' | 'CM2';

export interface SkitRole {
  name: string;
  costume: string;
}

export interface SkitLine {
  speaker?: string;
  direction?: string;
  text?: string;
}

export interface LyricSection {
  section: string;
  cue?: string;
  lines: string[];
}

export interface ClassMusicalItem {
  id: string;
  sceneOrder: number;
  cycle: CycleType;
  niveau: NiveauType;
  classeLabel: string;
  isConfigured: boolean;
  skit: {
    title: string;
    duration: string;
    decor: string;
    roles: SkitRole[];
    lines: SkitLine[];
  };
  song: {
    title: string;
    sunoUrl?: string;
    sunoEmbedUrl?: string;
    lyrics: LyricSection[];
  };
}

function createEmptyClass(
  id: string,
  sceneOrder: number,
  cycle: CycleType,
  niveau: NiveauType,
  classeLabel: string
): ClassMusicalItem {
  return {
    id,
    sceneOrder,
    cycle,
    niveau,
    classeLabel,
    isConfigured: false,
    skit: {
      title: '',
      duration: '',
      decor: '',
      roles: [],
      lines: [],
    },
    song: {
      title: '',
      sunoUrl: '',
      sunoEmbedUrl: '',
      lyrics: [],
    },
  };
}

export const INITIAL_CLASSES: ClassMusicalItem[] = [
  // ======================== CP (3 classes) ========================
  {
    id: 'cp-1',
    sceneOrder: 1,
    cycle: 'Cycle 2',
    niveau: 'CP',
    classeLabel: 'CP 1',
    isConfigured: true,
    skit: {
      title: 'La récréation de Noé',
      duration: '~3 min 30',
      decor:
        "Un banc d'école sur le côté de la scène. Au centre, les élèves jouent à chat ou sautent à la corde au ralenti pendant que la cloche sonne.",
      roles: [
        { name: 'Noé', costume: 'Son doudou ou un petit livre à la main' },
        { name: 'Lina, Tom, Inès, Adam', costume: 'Avec un ballon' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Élèves en jeu de cour au centre' },
      ],
      lines: [
        {
          direction:
            "Décor : Un banc d'école sur le côté de la scène. Au centre, les élèves jouent à chat ou sautent à la corde au ralenti pendant que la cloche sonne.",
        },
        { speaker: 'Chœur Groupe 1 (en rythme)', text: "Drelin-drelin, c'est la récré !" },
        { speaker: 'Chœur Groupe 2', text: "Tout le monde court pour s'amuser !" },
        { speaker: 'Chœur Groupe 3', text: 'Sauf tout au fond, près du grand mur...' },
        {
          direction:
            "Noé arrive lentement, son doudou ou un petit livre à la main. Il s'assoit tout au bout du banc, tête baissée. Lina, Tom, Inès et Adam s'approchent en riant avec un ballon.",
        },
        {
          speaker: 'Tom',
          text: "Eh, regardez ! C'est le nouveau, Noé. Il reste toujours assis sur le banc.",
        },
        { speaker: 'Inès', text: 'Il ne joue jamais avec nous. Il doit être bizarre !' },
        {
          speaker: 'Adam',
          text: 'Ou alors il ne sait pas courir ! Laisse tomber, viens, on va jouer au loup !',
        },
        {
          speaker: 'Lina (hésitante, regardant Noé)',
          text: "Mais... il a l'air tout seul, non ?",
        },
        {
          speaker: 'Tom',
          text: "Mais non, s'il voulait jouer, il viendrait ! Allez, viens Lina !",
        },
        {
          direction:
            'Tom, Inès et Adam repartent courir au centre avec le Chœur. Lina reste un instant à regarder Noé, puis va quand même rejoindre le groupe. Noé soupire.',
        },
        {
          speaker: 'Noé (au public)',
          text: "Je voudrais bien jouer avec eux... Mais j'ai peur qu'ils disent non. Le banc est froid quand on est tout seul.",
        },
        { direction: "La scène se fige. Le Chœur s'avance d'un pas." },
        { speaker: 'Chœur Groupe 1', text: 'Un jour, deux jours, trois jours passent...' },
        { speaker: 'Chœur Groupe 2', text: 'Toujours personne à cette place.' },
        {
          speaker: 'Chœur Groupe 3',
          text: "Quand on laisse quelqu'un de côté, ça fait un gros nœud dans le ventre.",
        },
        {
          direction:
            "L'action reprend. Lina s'arrête de courir. Elle regarde ses amis, puis regarde Noé.",
        },
        { speaker: 'Lina', text: "Stop ! J'arrête de jouer." },
        { speaker: 'Adam', text: "Quoi ? Pourquoi ? C'était ton tour d'être le loup !" },
        {
          speaker: 'Lina',
          text: "Regardez Noé. Ça fait trois jours qu'il est tout seul sur le banc. Si c'était moi la nouvelle, je serais super triste.",
        },
        {
          speaker: 'Inès (baissant les yeux)',
          text: "C'est vrai... On ne lui a même pas demandé son prénom.",
        },
        { speaker: 'Tom', text: 'Bon... On va le voir ?' },
        {
          direction:
            "Les quatre enfants s'approchent doucement du banc. Noé lève la tête, un peu inquiet.",
        },
        {
          speaker: 'Lina (souriante)',
          text: 'Salut Noé ! Tu veux faire une partie de loup avec nous ?',
        },
        { speaker: 'Noé (illuminé)', text: 'Vraiment ? Moi aussi ?' },
        { speaker: 'Tom', text: 'Oui ! Mais attention, je cours super vite !' },
        { speaker: 'Noé', text: 'Moi aussi je cours vite !' },
        {
          direction:
            'Tous les élèves de la classe se rassemblent autour de Noé en souriant pour chanter.',
        },
      ],
    },
    song: {
      title: 'Viens jouer, donne-moi la main',
      sunoUrl: 'https://suno.com/s/VAaa7zt7S9CvVplZ',
      sunoEmbedUrl: 'https://suno.com/embed/231a6a75-61ac-465c-8063-260bc99b577e',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Tout au bout du grand banc gris,',
            'Il y a un petit garçon tout petit.',
            'Il regarde les copains courir,',
            'Et il aimerait bien sourire.',
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Viens jouer, donne-moi la main,',
            'Personne ne reste dans son coin !',
            'Dans notre cour, il y a de la place,',
            'Pour tous les amis de la classe !',
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            "Il suffit d'un simple bonjour,",
            'Pour changer toute la cour.',
            'Un sourire, un pas vers toi,',
            'Et on est déjà plus joyeux que trois !',
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Viens jouer, donne-moi la main,',
            'Personne ne reste dans son coin !',
            'Dans notre cour, il y a de la place,',
            'Pour tous les amis de la classe !',
          ],
        },
        {
          section: 'Final',
          lines: ['Viens jouer avec nous !'],
        },
      ],
    },
  },
  {
    id: 'cp-2',
    sceneOrder: 2,
    cycle: 'Cycle 2',
    niveau: 'CP',
    classeLabel: 'CP 2',
    isConfigured: true,
    skit: {
      title: 'Les chaussures de Zoé',
      duration: '~3 min 30',
      decor:
        "La cour de récréation. Zoé arrive toute fière en montrant ses chaussures très colorées (ex. une rose et une verte, ou recouvertes d'étoiles).",
      roles: [
        {
          name: 'Zoé',
          costume: "Chaussures très colorées (ex. une rose et une verte, ou recouvertes d'étoiles)",
        },
        { name: 'Malo', costume: 'Élève' },
        { name: 'Chloé', costume: 'Pull avec un chat' },
        { name: 'Jules', costume: 'Élève' },
        { name: 'Maya', costume: 'Lunettes bleues' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Élèves de la cour' },
      ],
      lines: [
        {
          direction:
            "Décor : La cour de récréation. Zoé arrive toute fière en montrant ses chaussures très colorées — ex: une rose et une verte, ou recouvertes d'étoiles.",
        },
        {
          speaker: 'Zoé',
          text: "Regardez ! Ce sont mes chaussures préférées, c'est ma mamie qui me les a offertes !",
        },
        {
          speaker: 'Malo (éclatant de rire)',
          text: 'Oh là là ! Regardez les pieds de Zoé ! On dirait deux fusées de carnaval !',
        },
        {
          speaker: 'Chloé (se moquant)',
          text: "C'est ridicule ! Personne ne met des chaussures comme ça à l'école !",
        },
        { speaker: 'Jules', text: 'Ouais, Zoé la fusée ! Zoé la fusée !' },
        {
          direction:
            'Le Chœur répète en chuchotant fort, en pointant du doigt les pieds de Zoé.',
        },
        { speaker: 'Chœur Groupe 1', text: 'Zoé la fusée !' },
        { speaker: 'Chœur Groupe 2', text: 'Ses chaussures sont trop bizarres !' },
        { speaker: 'Chœur Groupe 3', text: 'Ha ha ha !' },
        {
          direction:
            "Zoé s'assoit par terre et essaie de cacher ses pieds sous son manteau. Elle a envie de pleurer. Maya, qui était restée un peu en retrait, s'avance vers le groupe.",
        },
        { speaker: 'Maya', text: "Arrêtez tout de suite ! Ce n'est pas drôle du tout !" },
        { speaker: 'Malo', text: "Bah quoi, on rigole, c'est juste une blague !" },
        {
          speaker: 'Maya',
          text: "Quand tout le monde rit contre une seule personne, ce n'est pas une blague, c'est méchant. Regardez-la, elle est triste.",
        },
        {
          speaker: 'Chloé (gênée)',
          text: 'Mais... ses chaussures ne sont pas comme les nôtres...',
        },
        {
          speaker: 'Maya',
          text: "Et alors ? Toi, Chloé, tu as un pull avec un chat. Moi, j'ai des lunettes bleues. Malo, tu as une dent en moins ! On est tous différents, et c'est ça qui est chouette !",
        },
        {
          direction:
            'Un silence se fait. Jules regarde ses propres chaussures, puis regarde Zoé.',
        },
        { speaker: 'Jules', text: "C'est vrai qu'elles brillent bien, en fait..." },
        {
          speaker: "Malo (s'approchant de Zoé)",
          text: "Pardon Zoé. On n'aurait pas dû se moquer. Elles sont cool tes chaussures de fusée.",
        },
        {
          speaker: 'Chloé',
          text: "Oui, pardon. Tu veux venir sauter à l'élastique avec nous ?",
        },
        {
          speaker: 'Zoé (essuyant ses yeux et retrouvant son sourire)',
          text: "D'accord ! Avec mes chaussures magiques, je vais sauter super haut !",
        },
        {
          direction:
            'Tous les élèves se mettent en ligne face au public pour chanter.',
        },
      ],
    },
    song: {
      title: 'Chacun sa couleur, chacun sa chanson',
      sunoUrl: 'https://suno.com/s/UlGbXBSxnHxzM8vl',
      sunoEmbedUrl: 'https://suno.com/embed/0fbd6011-0787-435d-95f6-43cfa382c015',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Des chaussures rouges, des pull-overs bleus,',
            'Des cheveux bouclés ou des grands yeux.',
            'Pourquoi vouloir tous se ressembler,',
            "Quand c'est si beau d'être variés ?",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Chacun sa couleur, chacun sa chanson,',
            "Se moquer des autres, ce n'est jamais bon !",
            'On est tous uniques, grands ou tout petits,',
            "C'est nos différences qui font les amis !",
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            'Les mots qui piquent font mal au cœur,',
            'Les mots gentils chassent la peur.',
            "Regarde l'autre avec bonté,",
            'Et la cour va s’illuminer !',
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Chacun sa couleur, chacun sa chanson,',
            "Se moquer des autres, ce n'est jamais bon !",
            'On est tous uniques, grands ou tout petits,',
            "C'est nos différences qui font les amis !",
          ],
        },
        {
          section: 'Final',
          lines: ['Tous différents, tous copains !'],
        },
      ],
    },
  },
  {
    id: 'cp-3',
    sceneOrder: 3,
    cycle: 'Cycle 2',
    niveau: 'CP',
    classeLabel: 'CP 3',
    isConfigured: true,
    skit: {
      title: 'Le dragon de Léo',
      duration: '~3 min 30',
      decor:
        "Deux tables d'école au centre. Léo, Sami, Emma, Lucas et Rose sont assis et dessinent. Le Chœur est debout derrière eux, mimant le coloriage.",
      roles: [
        { name: 'Léo', costume: 'Dessin de dragon' },
        { name: 'Sami', costume: 'Feuille avec un trait noir' },
        { name: 'Emma, Lucas & Rose', costume: 'Scotch magique et crayons' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Élèves mimant le coloriage' },
      ],
      lines: [
        {
          direction:
            "Décor : Deux tables d'école au centre. Léo, Sami, Emma, Lucas et Rose sont assis et dessinent. Le Chœur est debout derrière eux, mimant le coloriage.",
        },
        { speaker: 'Emma', text: 'Oh, regarde le dessin de Léo ! Ton dragon est magnifique !' },
        { speaker: 'Lucas', text: "Trop beau ! On dirait un vrai dragon de dessin animé !" },
        {
          speaker: 'Léo (timide mais content)',
          text: "Merci, j'ai mis super longtemps à le colorier.",
        },
        {
          direction:
            'Sami regarde son propre dessin, fait la grimace, puis regarde celui de Léo avec colère.',
        },
        { speaker: 'Sami', text: 'Pff, il est nul ton dragon. Le mien est mieux.' },
        { speaker: 'Rose', text: 'Ben non Sami, tu as juste fait un trait noir...' },
        { speaker: 'Sami (furieux)', text: 'Taisez-vous !' },
        {
          direction:
            'Sami attrape brusquement la feuille de Léo et la déchire en deux — bruitage fait par le chœur : "CRAC !".',
        },
        { speaker: 'Chœur Groupe 1 (choqué)', text: 'Oh non !' },
        { speaker: 'Chœur Groupe 2', text: 'Il a déchiré son dessin !' },
        { speaker: 'Chœur Groupe 3', text: "Ce n'est pas juste !" },
        {
          direction: 'Léo regarde sa feuille déchirée sur la table, figé par le chagrin.',
        },
        {
          speaker: 'Léo (la voix tremblante)',
          text: 'Mon dragon... Pourquoi tu as fait ça ?',
        },
        {
          speaker: 'Emma',
          text: "Sami, c'est vraiment pas gentil ! Léo avait travaillé dur !",
        },
        {
          speaker: 'Lucas',
          text: "Tu n'as pas le droit de casser les affaires des autres quand tu es en colère !",
        },
        {
          direction:
            'Sami croise les bras, boudeur, mais voit Léo très triste et toute la classe qui le regarde.',
        },
        {
          speaker: 'Rose',
          text: "Sami, si tu n'arrives pas à dessiner un dragon, il fallait demander de l'aide, pas tout casser.",
        },
        {
          speaker: 'Sami (baissant la tête, réalisant sa bêtise)',
          text: "J'arrivais pas à faire les ailes... J'étais jaloux. Je suis désolé Léo.",
        },
        {
          speaker: 'Léo (regardant les deux morceaux de feuille)',
          text: 'On peut peut-être le réparer avec du scotch ?',
        },
        { speaker: 'Emma', text: "Moi j'ai du scotch magique !" },
        {
          speaker: 'Léo (à Sami)',
          text: 'Et après, si tu veux, je te montre comment faire les ailes.',
        },
        { speaker: 'Sami (soulagé et souriant)', text: 'Oui, je veux bien. Merci Léo.' },
        {
          direction:
            'Les élèves brandissent le dessin recollé vers le public et entonnent la chanson.',
        },
      ],
    },
    song: {
      title: 'On peut recoller la page',
      sunoUrl: 'https://suno.com/s/uBQYIFPj7w8acJwy',
      sunoEmbedUrl: 'https://suno.com/embed/76979578-8cd2-4a76-9b00-6329308d2c8e',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Quand la colère monte tout en haut,',
            'On fait parfois des gestes trop gros.',
            'Un dessin froissé, un cœur abîmé,',
            "C'est tellement facile de tout casser.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            "Mais avec un peu de courage,",
            'On peut recoller la page !',
            'Dire pardon, tendre la main,',
            'Et dessiner ensemble demain.',
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            'La jalousie est un vilain nuage,',
            'Qui cache le soleil sur notre visage.',
            'Apprendre ensemble, partager nos idées,',
            "C'est bien plus fort que de se fâcher.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            "Mais avec un peu de courage,",
            'On peut recoller la page !',
            'Dire pardon, tendre la main,',
            'Et dessiner ensemble demain.',
          ],
        },
        {
          section: 'Final',
          lines: ['On répare tout avec le cœur.'],
        },
      ],
    },
  },

  // ======================== CE1 (3 classes) ========================
  {
    id: 'ce1-1',
    sceneOrder: 4,
    cycle: 'Cycle 2',
    niveau: 'CE1',
    classeLabel: 'CE1 1',
    isConfigured: true,
    skit: {
      title: 'Fais la passe, ouvre le jeu',
      duration: '~3 min 45',
      decor:
        "La cour de récréation. Nolan, Sarah, Thaïs et Enzo se font des passes avec un ballon en mousse. Le Chœur est autour, mimant les passes et frappant dans ses mains au rythme du jeu.",
      roles: [
        { name: 'Nolan, Sarah, Thaïs & Enzo', costume: 'Ballon en mousse' },
        { name: 'Amine', costume: 'Élève arrivant pour jouer' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Percussions corporelles (cuisses, mains, pieds)' },
      ],
      lines: [
        {
          direction:
            'Décor : La cour de récréation. Nolan, Sarah, Thaïs et Enzo se font des passes avec un ballon en mousse. Le Chœur est autour, mimant les passes et frappant dans ses mains au rythme du jeu.',
        },
        { speaker: 'Nolan', text: 'Passe à moi, Sarah ! Allez, un but !' },
        { speaker: 'Sarah', text: 'Voilà ! Bien joué !' },
        {
          speaker: "Amine (s'approchant avec enthousiasme)",
          text: 'Salut ! Je peux jouer avec vous ? Je suis gardien ou attaquant !',
        },
        {
          speaker: 'Enzo (lui coupant la route)',
          text: "Non, désolé, l'équipe est complète.",
        },
        {
          speaker: 'Amine',
          text: "Mais vous n'êtes que quatre ! On peut faire cinq contre cinq avec d'autres !",
        },
        {
          speaker: 'Thaïs',
          text: 'Non, franchement, tu vas ralentir le jeu. Reviens demain.',
        },
        {
          direction:
            "Nolan, Sarah, Thaïs et Enzo continuent de jouer en ignorant Amine. Le Chœur marque le rythme avec des percussions corporelles : cuisses, mains, pieds.",
        },
        { speaker: 'Chœur Groupe 1', text: 'Passe à toi, passe à moi...' },
        { speaker: 'Chœur Groupe 2', text: 'Toujours la même équipe, toujours le même choix.' },
        {
          speaker: 'Chœur Groupe 3',
          text: "Celui qui reste dehors regarde le ballon voler... comme s'il était invisible.",
        },
        {
          direction:
            "Amine s'arrête, les bras ballants. Il regarde le ballon passer d'un joueur à l'autre sans jamais venir vers lui.",
        },
        {
          speaker: 'Amine (à voix haute, un peu amer)',
          text: "Super... C'est toujours pareil. À la cantine, on me dit que la table est pleine. Au foot, l'équipe est complète. À force, on a l'impression de ne plus exister.",
        },
        {
          direction:
            "Sarah rate une passe. Le ballon roule près d'Amine. Amine le ramasse et le tend à Sarah avec un petit sourire poli.",
        },
        {
          speaker: "Sarah (s'approchant, confuse)",
          text: 'Merci Amine... Eh, tu as un super fair-play.',
        },
        { speaker: 'Amine', text: "Bah, c'est juste un ballon." },
        {
          speaker: 'Nolan (essoufflé)',
          text: 'Dis donc, Thaïs, on manque de monde en défense, non ?',
        },
        {
          speaker: 'Thaïs (réfléchissant)',
          text: "C'est vrai qu'on est un peu fatigués...",
        },
        {
          speaker: 'Enzo (regardant Amine)',
          text: 'Bon, allez, viens. Tu joues avec nous. Mais pas de triche !',
        },
        { speaker: 'Amine (souriant)', text: 'Promis ! Allez, fais-moi la passe !' },
        {
          direction:
            'Ils commencent une passe joyeuse ensemble, rejoints par le Chœur qui entonne la chanson.',
        },
      ],
    },
    song: {
      title: 'Fais la passe, ouvre le jeu',
      sunoUrl: 'https://suno.com/s/OLaCPRpCAhb1nYLg',
      sunoEmbedUrl: 'https://suno.com/embed/e350215a-a04e-42cd-acc8-13102079aaeb',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Le ballon rebondit, fait le tour du terrain,',
            'Mais certains restent loin, sans personne, sans copain.',
            'Dire "c\'est complet" quand il reste de la place,',
            'Ça fait un grand vide au milieu de la classe.',
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Fais la passe, ouvre le jeu,',
            'À plusieurs, on est heureux !',
            "Personne n'est invisible dans la cour,",
            'Quand chacun trouve son tour !',
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            'Un joueur en plus, c’est une chance en plus,',
            'Pour rire, pour courir, sans se fâcher non plus.',
            'Que tu marques un but ou que tu rates ton tir,',
            "L'important, c'est d'apprendre et de s'épanouir !",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Fais la passe, ouvre le jeu,',
            'À plusieurs, on est heureux !',
            "Personne n'est invisible dans la cour,",
            'Quand chacun trouve son tour !',
          ],
        },
        {
          section: 'Final',
          lines: ["Tout le monde dans l'équipe !"],
        },
      ],
    },
  },
  {
    id: 'ce1-2',
    sceneOrder: 5,
    cycle: 'Cycle 2',
    niveau: 'CE1',
    classeLabel: 'CE1 2',
    isConfigured: true,
    skit: {
      title: 'Appelle-moi par mon prénom',
      duration: '~3 min 45',
      decor:
        'Le couloir ou la classe avant de sortir. Iris range ses affaires. Maxime, Louna, Gabin et Alba arrivent.',
      roles: [
        { name: 'Iris', costume: 'Lunettes, cartable / affaires de classe' },
        { name: 'Maxime, Louna, Gabin & Alba', costume: 'Élèves de la classe' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Formation en chant de cour de récréation' },
      ],
      lines: [
        {
          direction:
            'Décor : Le couloir ou la classe avant de sortir. Iris range ses affaires. Maxime, Louna, Gabin et Alba arrivent.',
        },
        { speaker: 'Maxime', text: 'Hé, regarde, c\'est "Madame Turbo-Lunettes" !' },
        {
          speaker: 'Gabin',
          text: 'Attention, elle va parler à mille à l\'heure ! Dis "cacahuète" pour voir, Iris !',
        },
        { speaker: 'Louna (riant)', text: '"Cacahuète-mitraillette" !' },
        {
          direction:
            'Le Chœur scande en rythme comme un petit chant de cour de récréation.',
        },
        { speaker: 'Chœur Groupe 1', text: 'Turbo-Lunettes !' },
        { speaker: 'Chœur Groupe 2', text: 'Madame Mitraillette !' },
        { speaker: 'Chœur Groupe 3', text: 'Tout le monde répète !' },
        {
          direction: 'Iris pousse un gros soupir, les épaules affaissées.',
        },
        {
          speaker: 'Iris',
          text: "S'il vous plaît, arrêtez de m'appeler comme ça. Mon prénom, c'est Iris. Pas un surnom rigolo.",
        },
        { speaker: 'Maxime', text: "Mais c'est rigolo ! Tu t'énerves pour rien !" },
        {
          speaker: "Alba (s'avançant)",
          text: "Non, Maxime, ce n'est pas rigolo. Quand on répète un surnom tous les jours, ça finit par faire vraiment mal. Moi, j'aimerais pas qu'on m'invente un surnom nul.",
        },
        { speaker: 'Gabin', text: 'Ouais, mais tout le monde le fait...' },
        {
          speaker: 'Alba',
          text: "Justement ! Si personne ne le fait, ça s'arrête. Regarde Iris, elle n'a même plus envie de lever la main en classe.",
        },
        {
          direction: 'Louna regarde Iris, puis regarde ses lunettes.',
        },
        {
          speaker: 'Louna',
          text: "C'est vrai qu'en maths, tu répondais toujours super vite avant.",
        },
        {
          speaker: 'Maxime (un peu gêné)',
          text: 'Bon... Désolé Iris. "Turbo-Lunettes", c\'était nul.',
        },
        { speaker: 'Gabin', text: 'Ouais, pardon Iris.' },
        {
          speaker: 'Iris (relevant la tête avec un vrai sourire)',
          text: 'Merci Alba. Et merci à vous aussi. Et pour info, mes lunettes sont super bien réglées !',
        },
        {
          direction: 'Toute la classe se regroupe en formation de chorale et chante.',
        },
      ],
    },
    song: {
      title: 'Appelle-moi par mon prénom',
      sunoUrl: 'https://suno.com/s/EBRqHvcRf4khqT8n',
      sunoEmbedUrl: 'https://suno.com/embed/0e9962e0-deab-49d0-9a58-74798d644ce5',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Un petit mot lancé comme un caillou,',
            'Répété cent fois, ça pique partout.',
            "Un surnom moqueur, ça n'a rien d'amusant,",
            "Ça laisse une trace au fond de l'enfant.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Appelle-moi par mon prénom,',
            "C'est le plus joli des sons !",
            'Pas de mots qui font pleurer,',
            'On choisit de respecter !',
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            'Si tu trouves ça drôle, demande-toi bien :',
            '"Est-ce que j\'aimerais qu\'on me dise ça, à moi, demain ?"',
            "La gentillesse, c'est du rock, c'est du rythme, c'est du cœur,",
            'On fait tomber les masques et on fait fuir la peur !',
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Appelle-moi par mon prénom,',
            "C'est le plus joli des sons !",
            'Pas de mots qui font pleurer,',
            'On choisit de respecter !',
          ],
        },
        {
          section: 'Final',
          lines: ['Iris ! Maxime ! Louna ! Gabin ! Alba !'],
        },
      ],
    },
  },
  {
    id: 'ce1-3',
    sceneOrder: 6,
    cycle: 'Cycle 2',
    niveau: 'CE1',
    classeLabel: 'CE1 3',
    isConfigured: true,
    skit: {
      title: 'Ouvre la porte, dis ce que tu ressens',
      duration: '~3 min 45',
      decor:
        "Un coin calme près d'une table et d'une chaise. Naël est assis seul, regardant fixement le sol. Camille s'approche.",
      roles: [
        { name: 'Naël', costume: 'Élève assis près de la table' },
        { name: 'Camille, Yanis & Sofia', costume: 'Camarades de classe' },
        { name: "L'Adulte", costume: 'Enseignant(e) ou animateur/trice' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Élèves en soutien' },
      ],
      lines: [
        {
          direction:
            "Décor : Un coin calme près d'une table et d'une chaise. Naël est assis seul, regardant fixement le sol. Camille s'approche.",
        },
        { speaker: 'Camille', text: 'Salut Naël ! Tu ne viens pas jouer au parcours ?' },
        { speaker: 'Naël', text: "Non, j'ai mal au ventre." },
        {
          speaker: 'Camille',
          text: "Tu as mal au ventre tous les matins en ce moment. Il s'est passé quelque chose ?",
        },
        {
          speaker: 'Naël (hésitant beaucoup)',
          text: 'Promets-moi de ne rien dire... Si je parle, on va me traiter de "cafard" ou on va encore plus m\'embêter.',
        },
        { direction: "Le Chœur avance lentement d'un pas." },
        { speaker: 'Chœur Groupe 1', text: 'Garder un secret lourd tout seul...' },
        { speaker: 'Chœur Groupe 2', text: "C'est comme porter un sac de pierres sur le dos." },
        {
          speaker: 'Chœur Groupe 3',
          text: "Parler à un adulte, ce n'est pas cafter, c'est se protéger.",
        },
        {
          speaker: 'Camille',
          text: "Naël, je ne peux pas garder un secret qui te fait du mal. Si quelqu'un te harcèle ou te fait peur, un adulte de l'école peut t'aider.",
        },
        {
          speaker: 'Yanis (qui passait par là)',
          text: "Moi, l'année dernière, j'avais peur de le dire à la maîtresse. Quand je l'ai fait, ça a tout changé. Elle a trouvé une solution.",
        },
        { speaker: 'Sofia', text: "Oui, les adultes sont là pour ça ! Tu n'es pas tout seul." },
        {
          direction:
            "L'Adulte — enseignant(e) ou animateur/trice — s'approche calmement.",
        },
        {
          speaker: "L'Adulte",
          text: "Tout va bien, Naël ? Tu as l'air préoccupé.",
        },
        {
          speaker: 'Naël (prenant une grande inspiration)',
          text: "En fait... on me prend mon goûter et on me menace de ne plus me parler si je le dis. J'avais trop peur.",
        },
        {
          speaker: "L'Adulte",
          text: "Merci de me l'avoir dit, Naël. Tu as été très courageux. Ce n'est pas ta faute, et tu n'as pas à porter ça tout seul. On va en parler ensemble et régler ça tout de suite.",
        },
        {
          speaker: 'Camille (souriante)',
          text: 'Tu vois ? Ça va déjà un peu mieux !',
        },
        { speaker: 'Naël', text: 'Oui... mon ventre fait moins mal.' },
        { direction: 'Tous les élèves se rassemblent pour chanter.' },
      ],
    },
    song: {
      title: 'Ouvre la porte, dis ce que tu ressens',
      sunoUrl: 'https://suno.com/s/jxwDLGuDMkD5BhbY',
      sunoEmbedUrl: 'https://suno.com/embed/15adc3ef-1f7d-4d8c-98af-d182fb5269cf',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Parfois on garde au fond de soi,',
            'Un secret lourd qui pèse trois fois.',
            "On a peur qu'on ne nous croie pas,",
            'Ou que ça empire si on fait un pas.',
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Ouvre la porte, dis ce que tu ressens,',
            "Parler aux grands, c'est être grand !",
            "Un mot partagé, c'est un poids qui s'envole,",
            "Tu as le droit d'avoir la parole !",
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            "Il y a toujours quelqu'un pour écouter,",
            'Un maître, une maîtresse, un parent, un aîné.',
            "Dire ce qui fait mal n'est jamais une trahison,",
            "C'est le premier chemin vers la guérison.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Ouvre la porte, dis ce que tu ressens,',
            "Parler aux grands, c'est être grand !",
            "Un mot partagé, c'est un poids qui s'envole,",
            "Tu as le droit d'avoir la parole !",
          ],
        },
        {
          section: 'Final',
          lines: ["Tu n'es plus tout seul."],
        },
      ],
    },
  },

  // ======================== CE2 (3 classes) ========================
  {
    id: 'ce2-1',
    sceneOrder: 7,
    cycle: 'Cycle 2',
    niveau: 'CE2',
    classeLabel: 'CE2 1',
    isConfigured: true,
    skit: {
      title: 'Ne répète pas sans vérifier',
      duration: '~4 min',
      decor:
        "Deux tables de cantine avec des plateaux-repas factices. Maëlys, Victor, Jade et Kélian sont attablés. Le Chœur forme un demi-cercle autour d'eux.",
      roles: [
        { name: 'Maëlys, Victor, Jade & Kélian', costume: 'Élèves attablés à la cantine' },
        { name: 'Rohan', costume: 'Avec son plateau-repas' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Demi-cercle mimant le téléphone arabe' },
      ],
      lines: [
        {
          direction:
            "Décor : Deux tables de cantine avec des plateaux-repas factices. Maëlys, Victor, Jade et Kélian sont attablés. Le Chœur forme un demi-cercle autour d'eux.",
        },
        {
          speaker: 'Maëlys (à voix basse, mystérieuse)',
          text: "Tu as entendu ce qu'on dit sur Rohan ? Il paraît qu'il a volé les billes de tout le monde et qu'il va se faire renvoyer !",
        },
        {
          speaker: 'Victor',
          text: "Sérieux ? Moi on m'a dit qu'il avait cassé le vélo du directeur !",
        },
        {
          speaker: 'Jade',
          text: "Non, moi j'ai entendu dire qu'il avait inventé tout ça pour qu'on s'occupe de lui !",
        },
        {
          direction:
            'Le Chœur se passe la rumeur comme un "téléphone arabe" en chuchotant et en faisant des gestes de surprise.',
        },
        { speaker: 'Chœur Groupe 1', text: 'Il paraît que...' },
        { speaker: 'Chœur Groupe 2', text: "J'ai entendu dire que..." },
        {
          speaker: 'Chœur Groupe 3',
          text: 'À la fin, personne ne sait ce qui est vrai !',
        },
        {
          direction:
            "Rohan arrive avec son plateau, cherche une place, entend des bribes de phrases et s'assoit à l'écart, l'air perplexe puis attristé.",
        },
        {
          speaker: 'Kélian (regardant Rohan de travers)',
          text: "Eh, Rohan, c'est vrai que tu as piqué des billes ?",
        },
        {
          speaker: 'Rohan',
          text: "Quoi ? Mais non, j'ai même pas de billes aujourd'hui ! Pourquoi vous dites ça ?",
        },
        { speaker: 'Maëlys', text: 'Bah, tout le monde en parle !' },
        {
          direction:
            "Rohan pose sa fourchette, découragé. Il regarde autour de lui : personne ne vérifie, tout le monde croit ce qu'il a entendu.",
        },
        {
          speaker: 'Rohan (ferme et triste)',
          text: 'Vous inventez des histoires sans même me demander. Ce n\'est pas vrai. C\'est injuste de me juger sur des "on-dit".',
        },
        { direction: 'Un silence. Jade réfléchit.' },
        {
          speaker: 'Jade',
          text: "Attendez... Maëlys, qui te l'a dit en premier ?",
        },
        {
          speaker: 'Maëlys (hésitante)',
          text: "Euh... c'est quelqu'un qui avait entendu quelqu'un d'autre dire que... en fait, je n'ai pas vu Rohan prendre quoi que ce soit.",
        },
        { speaker: 'Victor', text: "Moi non plus, j'ai exagéré en répétant..." },
        {
          speaker: 'Kélian (se levant pour aller vers Rohan)',
          text: "Désolé Rohan. J'ai cru une rumeur sans réfléchir. Tu veux t'asseoir avec nous ?",
        },
        {
          speaker: 'Rohan (un peu surpris, puis souriant)',
          text: 'Ouais, merci Kélian. Mais la prochaine fois, venez me demander directement !',
        },
        {
          direction: 'Tous les élèves se lèvent et se placent pour chanter.',
        },
      ],
    },
    song: {
      title: 'Ne répète pas sans vérifier',
      sunoUrl: 'https://suno.com/s/Br299vOLA6M5ZJrd',
      sunoEmbedUrl: 'https://suno.com/embed/5a669850-dade-438f-9d43-06f5b17fae1f',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Ça commence tout bas, un chuchotement,',
            'Une phrase qui tourne, qui grandit lentement.',
            "À la fin du couloir, ce n'est plus la même histoire,",
            'Une fausse rumeur, un piège dans le noir.',
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Ne répète pas sans vérifier,',
            'Une rumeur qui pique peut tout abîmer !',
            'Parle avec le cœur, cherche la vérité,',
            "Pour qu'aucun copain ne soit accusé !",
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            '"On m\'a dit que...", "Il paraît que...",',
            "Des mots en l'air qui font du dégât.",
            'Avant de juger ou de rigoler,',
            "Demande-toi si c'est vrai, si tu peux prouver !",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Ne répète pas sans vérifier,',
            'Une rumeur qui pique peut tout abîmer !',
            'Parle avec le cœur, cherche la vérité,',
            "Pour qu'aucun copain ne soit accusé !",
          ],
        },
        {
          section: 'Final',
          lines: ['La vérité, toujours !'],
        },
      ],
    },
  },
  {
    id: 'ce2-2',
    sceneOrder: 8,
    cycle: 'Cycle 2',
    niveau: 'CE2',
    classeLabel: 'CE2 2',
    isConfigured: true,
    skit: {
      title: 'Le cercle est grand ouvert',
      duration: '~4 min',
      decor:
        'La cour de récréation. Timéo, Yasmine, Liam et Zélie se mettent d\'accord sur un "code" : tous mettent leur capuche ou un badge identique.',
      roles: [
        { name: 'Timéo, Yasmine, Liam & Zélie', costume: 'Sweat à capuche ou badge identique' },
        { name: 'Noor', costume: 'Un livre et un petit badge en papier' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Observateurs de la scène' },
      ],
      lines: [
        {
          direction:
            'Décor : La cour de récréation. Timéo, Yasmine, Liam et Zélie se mettent d\'accord sur un "code" : tous mettent leur capuche ou un badge identique.',
        },
        {
          speaker: 'Timéo',
          text: 'Pour faire partie de notre groupe aujourd\'hui, il faut avoir la capuche levée et ne pas parler à Noor.',
        },
        {
          speaker: 'Yasmine',
          text: "Pourquoi on ne parle pas à Noor ? Elle est sympa d'habitude.",
        },
        {
          speaker: 'Timéo',
          text: "Parce qu'elle a pas le même style que nous. Si tu lui parles, tu n'es plus dans le groupe.",
        },
        { direction: 'Le Chœur observe la scène et scande.' },
        {
          speaker: 'Chœur Groupe 1',
          text: "Faire comme les autres, même quand c'est pas juste...",
        },
        { speaker: 'Chœur Groupe 2', text: "Avoir peur d'être mis de côté..." },
        { speaker: 'Chœur Groupe 3', text: 'Le groupe a parfois trop de pouvoir !' },
        {
          direction: "Noor arrive avec un livre et un petit badge en papier. Elle s'approche.",
        },
        {
          speaker: 'Noor',
          text: "Salut ! Regardez, j'ai fabriqué un badge comme le vôtre !",
        },
        {
          speaker: 'Liam (regardant Timéo avant de répondre)',
          text: "Euh... non, on ne peut pas t'accepter. Les règles, c'est les règles.",
        },
        { speaker: 'Zélie (baissant les yeux)', text: 'Désolée Noor...' },
        { direction: "Noor recule d'un pas, blessée." },
        {
          speaker: 'Noor',
          text: "Je ne comprends pas... Pourquoi on doit être tous pareils pour être amis ? L'amitié, ce n'est pas un club fermé.",
        },
        {
          direction: 'Yasmine regarde Noor, puis regarde le groupe avec la capuche levée.',
        },
        {
          speaker: 'Yasmine (enlevant sa capuche)',
          text: "Tu sais quoi, Timéo ? Ton club n'a pas l'air très chouette si on doit rejeter les gens. Moi, je vais avec Noor.",
        },
        {
          speaker: 'Liam (enlevant aussi sa capuche)',
          text: "Ouais, moi aussi, j'en ai marre de faire semblant. Viens Noor, on va lire ou jouer ensemble.",
        },
        { speaker: 'Zélie', text: 'Moi aussi !' },
        {
          speaker: 'Timéo (resté seul avec sa capuche, un peu déstabilisé)',
          text: "Eh... vous m'abandonnez ?",
        },
        {
          speaker: 'Noor (tendant la main)',
          text: 'Seulement si tu gardes ta capuche de "pas gentil". Si tu enlèves la capuche, tu viens avec nous ?',
        },
        { speaker: 'Timéo (enlevant sa capuche)', text: 'Marché conclu.' },
        { direction: 'Tous les élèves se rassemblent pour chanter.' },
      ],
    },
    song: {
      title: 'Ouvre le cercle, fais de la place',
      sunoUrl: 'https://suno.com/s/0PFJUrzhc2hLuHhb',
      sunoEmbedUrl: 'https://suno.com/embed/b611badd-1cef-4c74-a178-7352e03e09a3',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Parfois on veut faire partie du clan,',
            'Suivre la mode, faire comme les grands.',
            'Mais quand un groupe sert à exclure un ami,',
            "Ce n'est plus un jeu, c'est un mauvais esprit.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            "Pas besoin d'un club pour s'apprécier,",
            "Pas besoin de murs pour s'inviter !",
            'Ouvre le cercle, fais de la place,',
            "L'amitié grandit quand personne ne s'efface !",
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            'Dire "non" à la moquerie, dire "oui" au respect,',
            "C'est ça le vrai courage, simple et direct.",
            'Chacun a sa voix, chacun a sa place,',
            'Ensemble on fait briller la classe !',
          ],
        },
        {
          section: 'Refrain',
          lines: [
            "Pas besoin d'un club pour s'apprécier,",
            "Pas besoin de murs pour s'inviter !",
            'Ouvre le cercle, fais de la place,',
            "L'amitié grandit quand personne ne s'efface !",
          ],
        },
        {
          section: 'Final',
          lines: ['Le cercle est grand ouvert !'],
        },
      ],
    },
  },
  {
    id: 'ce2-3',
    sceneOrder: 9,
    cycle: 'Cycle 2',
    niveau: 'CE2',
    classeLabel: 'CE2 3',
    isConfigured: true,
    skit: {
      title: 'Main dans la main, on dit non à la peur',
      duration: '~4 min',
      decor:
        "La cour de récréation. Gaspard est assis près de son cartable. Mélina s'approche.",
      roles: [
        { name: 'Gaspard', costume: 'Avec son cartable et son goûter (compote et biscuit)' },
        { name: 'Mélina', costume: 'Élève' },
        { name: 'Aya, Mathis & Nour', costume: 'Camarades observateurs' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Réaction en rythme' },
      ],
      lines: [
        {
          direction:
            "Décor : La cour de récréation. Gaspard est assis près de son cartable. Mélina s'approche.",
        },
        {
          speaker: 'Mélina',
          text: "Alors Gaspard, qu'est-ce que tu as dans ton goûter aujourd'hui ?",
        },
        { speaker: 'Gaspard', text: 'Euh... juste une compote et un biscuit.' },
        {
          speaker: 'Mélina',
          text: 'Donne-moi le biscuit. Allez, vite, sinon je te fais un croche-pied.',
        },
        { speaker: 'Gaspard (inquiet)', text: "Mais... c'est mon goûter." },
        { speaker: 'Mélina', text: 'Allez, dépêche-toi !' },
        { direction: 'Le Chœur réagit en rythme.' },
        { speaker: 'Chœur Groupe 1', text: 'Prendre de force ou par la peur...' },
        {
          speaker: 'Chœur Groupe 2',
          text: "Ce n'est jamais un échange, c'est un vol !",
        },
        {
          speaker: 'Chœur Groupe 3',
          text: "Regarder sans rien dire, c'est laisser faire.",
        },
        {
          direction: 'Aya, Mathis et Nour, qui observaient, s’avancent ensemble.',
        },
        {
          speaker: 'Aya',
          text: "Hé, Mélina, laisse Gaspard tranquille ! Tu n'as pas à lui prendre son goûter.",
        },
        {
          speaker: 'Mélina',
          text: "Mêle-toi de tes affaires, Aya ! C'est entre lui et moi !",
        },
        {
          speaker: 'Mathis',
          text: "Non, quand quelqu'un se fait embêter dans la cour, c'est l'affaire de tout le monde. On ne va pas te laisser faire.",
        },
        {
          speaker: 'Nour',
          text: 'Si tu as faim, Mélina, tu peux demander gentiment ou aller voir à la cantine, pas menacer Gaspard.',
        },
        {
          direction:
            "Mélina hésite, voit que le groupe est uni et que Gaspard n'est plus seul.",
        },
        {
          speaker: 'Mélina (grognant)',
          text: 'Pff... Gardez votre biscuit tout sec.',
        },
        {
          speaker: 'Gaspard (prenant confiance)',
          text: "Merci Aya, Mathis et Nour. J'avais trop peur de dire non tout seul.",
        },
        {
          speaker: 'Aya',
          text: "C'est normal, on est là. Tu veux qu'on partage la compote à quatre ?",
        },
        { speaker: 'Gaspard', text: 'Carrément !' },
        { direction: 'Tous les élèves se mettent en place pour chanter.' },
      ],
    },
    song: {
      title: 'Main dans la main, on dit non à la peur',
      sunoUrl: 'https://suno.com/s/E9OkCIyf7Uft965Q',
      sunoEmbedUrl: 'https://suno.com/embed/ad304205-5572-4d6b-9053-308c0a896e39',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            "Quand quelqu'un te force ou te fait peur,",
            'Le cartable pèse plus lourd sur le cœur.',
            "On croit qu'on doit se taire et encaisser,",
            "Mais personne n'a le droit de te menacer.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Main dans la main, on dit non à la peur,',
            'Ensemble on est forts, ensemble on a du cœur !',
            "Un copain aidé, c'est une victoire gagnée,",
            'La solidarité, ça ne peut pas se briser !',
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            'Si tu vois un ami qui se fait bousculer,',
            'Ne tourne pas le dos, viens le soutenir !',
            'Un mot, un geste, un "stop" bien clair,',
            "Et l'orage s'en va dans le grand air !",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Main dans la main, on dit non à la peur,',
            'Ensemble on est forts, ensemble on a du cœur !',
            "Un copain aidé, c'est une victoire gagnée,",
            'La solidarité, ça ne peut pas se briser !',
          ],
        },
        {
          section: 'Final',
          lines: ['Tous ensemble !'],
        },
      ],
    },
  },

  // ======================== CM1 (3 classes) ========================
  {
    id: 'cm1-1',
    sceneOrder: 10,
    cycle: 'Cycle 3',
    niveau: 'CM1',
    classeLabel: 'CM1 1',
    isConfigured: true,
    skit: {
      title: 'Lève la voix, fais un pas',
      duration: '~4 min',
      decor:
        "La cour de récréation. Soren marche tranquillement avec un carnet. Nathan, Louane et Marius l'entourent.",
      roles: [
        { name: 'Soren', costume: 'Avec un carnet' },
        { name: 'Nathan, Louane & Marius', costume: 'Élèves' },
        { name: 'Éléa', costume: 'Témoin intervenant' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Témoins autour de la scène' },
      ],
      lines: [
        {
          direction:
            "Décor : La cour de récréation. Soren marche tranquillement avec un carnet. Nathan, Louane et Marius l'entourent.",
        },
        {
          speaker: 'Nathan',
          text: 'Eh, Soren, regarde comment tu marches, on dirait un robot en panne de batterie !',
        },
        { speaker: 'Louane', text: 'Bzz-bzz ! Attention, il va faire un court-circuit !' },
        { speaker: 'Marius', text: 'Allez, montre-nous ton pas de robot !' },
        {
          direction:
            "Nathan pousse légèrement l'épaule de Soren pour le faire vaciller. Soren se retient, mal à l'aise. Autour, plusieurs élèves du Chœur regardent sans bouger.",
        },
        { speaker: 'Chœur Groupe 1', text: 'Tout le monde regarde...' },
        { speaker: 'Chœur Groupe 2', text: 'Personne ne bouge...' },
        {
          speaker: 'Chœur Groupe 3',
          text: "Le silence donne parfois l'impression que tout le monde est d'accord.",
        },
        { speaker: 'Soren', text: 'Arrêtez, Nathan. Je ne vous ai rien fait.' },
        {
          speaker: 'Nathan',
          text: "Mais c'est juste pour rigoler ! T'es toujours susceptible !",
        },
        {
          direction:
            'Éléa, qui observait de loin, regarde Soren puis les autres élèves silencieux.',
        },
        {
          speaker: 'Éléa (au public, à voix basse)',
          text: 'Si je dis quelque chose, ils vont peut-être se moquer de moi aussi... Mais si je ne dis rien, Soren va encore être seul.',
        },
        {
          direction:
            'Nathan tend le pied pour faire trébucher Soren. Soren évite de justesse mais laisse tomber son carnet. Louane et Marius rient. Éléa avance d’un pas décidé et ramasse le carnet.',
        },
        {
          speaker: 'Éléa',
          text: 'Ça suffit, Nathan. Ce n\'est pas "juste pour rigoler" quand ça arrive tous les jours.',
        },
        { speaker: 'Marius', text: "T'es pas dans l'affaire, Éléa !" },
        {
          speaker: 'Éléa',
          text: 'Si, on est dans la même cour et dans la même classe. Si personne ne dit stop, ça continue. Laisse-le tranquille.',
        },
        { direction: 'Un élève du Chœur Groupe 1 s’avance à son tour.' },
        {
          speaker: 'Chœur Groupe 1 (un élève parle)',
          text: "Ouais, Éléa a raison. C'est lourd à la fin.",
        },
        {
          speaker: 'Louane (baissant le ton)',
          text: "Bon... ça va, on y va. C'était juste une blague...",
        },
        {
          speaker: 'Éléa (tendant le carnet à Soren)',
          text: 'Tiens, Soren. Ça va ?',
        },
        {
          speaker: 'Soren (soupirant de soulagement)',
          text: 'Oui, merci Éléa. Franchement, ça fait du bien de ne pas être le seul à dire que ça suffit.',
        },
        { direction: 'Toute la classe se rassemble pour la chanson.' },
      ],
    },
    song: {
      title: 'Lève la voix, fais un pas',
      sunoUrl: 'https://suno.com/s/rCWGkIYcQ85XsiDn',
      sunoEmbedUrl: 'https://suno.com/embed/fbf02334-58f3-4baa-923b-962d8168c819',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Dans la cour, il y a ceux qui agissent,',
            'Et ceux qui regardent, qui se taisent, qui glissent.',
            "On croit que ne rien faire, c'est rester neutre et sage,",
            "Mais le silence parfois laisse passer l'orage.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Lève la voix, fais un pas, ne reste pas figé !',
            'Un seul mot de soutien peut tout faire changer !',
            'Quand les témoins se lèvent, le harcèlement recule,',
            "La solidarité, c'est ça la vraie formule !",
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            'On a tous un peu peur de passer pour le "différent",',
            'De prendre la parole devant tout le monde, vraiment.',
            "Mais protéger un autre, c'est grandir de l'intérieur,",
            "C'est transformer la cour en un espace meilleur.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Lève la voix, fais un pas, ne reste pas figé !',
            'Un seul mot de soutien peut tout faire changer !',
            'Quand les témoins se lèvent, le harcèlement recule,',
            "La solidarité, c'est ça la vraie formule !",
          ],
        },
        {
          section: 'Final',
          lines: ['On ne laisse personne seul !'],
        },
      ],
    },
  },
  {
    id: 'cm1-2',
    sceneOrder: 11,
    cycle: 'Cycle 3',
    niveau: 'CM1',
    classeLabel: 'CM1 2',
    isConfigured: true,
    skit: {
      title: "Comprendre l'autre, c'est ouvrir son cœur",
      duration: '~4 min',
      decor:
        "La classe / la cour. Beaucoup d'agitation : des élèves qui courent ou font du bruit. Apolline met son casque ou se bouche les oreilles, le visage crispé.",
      roles: [
        { name: 'Apolline', costume: 'Casque anti-bruit' },
        { name: 'Malik, Romane & Gaby', costume: 'Élèves' },
        { name: 'Solène', costume: 'Camarade bienveillante' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Élèves dans la cour' },
      ],
      lines: [
        {
          direction:
            "Décor : La classe / la cour. Beaucoup d'agitation : des élèves qui courent ou font du bruit. Apolline met son casque ou se bouche les oreilles, le visage crispé.",
        },
        {
          speaker: 'Malik',
          text: "Regarde Apolline ! Elle met encore son casque ! Elle croit qu'elle est dans un studio de musique ?",
        },
        {
          speaker: 'Romane',
          text: 'Ouais, et quand on lui parle trop fort, elle sursaute comme un chat !',
        },
        { speaker: 'Gaby', text: 'Fais "BOU" pour voir !' },
        {
          direction:
            "Gaby fait un grand geste brusque près d'Apolline. Apolline sursaute, recule vivement et a les larmes aux yeux.",
        },
        { speaker: 'Chœur Groupe 1', text: 'Le bruit de la cour peut être assourdissant...' },
        { speaker: 'Chœur Groupe 2', text: "Pour certains, c'est un vrai trop-plein..." },
        {
          speaker: 'Chœur Groupe 3',
          text: "Se moquer d'une sensibilité, c'est manquer d'écoute.",
        },
        {
          speaker: 'Apolline (d’une voix basse, tremblante)',
          text: "S'il vous plaît... arrêtez. Quand il y a trop de bruit et qu'on me surprend, j'ai l'impression que tout tourne et que j'ai mal à la tête. Ce n'est pas pour faire ma star.",
        },
        {
          speaker: "Solène (s'approchant doucement)",
          text: "Gaby, ce n'était pas cool du tout. La maîtresse nous a expliqué qu'Apolline a besoin de calme quand il y a trop d'agitation.",
        },
        {
          speaker: 'Malik',
          text: "Bah, elle n'a qu'à faire comme tout le monde !",
        },
        {
          speaker: 'Solène',
          text: "Mais personne ne ressent les choses exactement pareil, Malik ! Toi, tu aimes crier et courir partout ; Apolline, elle a besoin de souffler. Ça ne veut pas dire qu'elle est moins bien que nous.",
        },
        { direction: 'Romane regarde Apolline, puis regarde Gaby.' },
        {
          speaker: 'Romane',
          text: "C'est vrai que quand on est moins bruyants, elle arrive à discuter super bien.",
        },
        {
          speaker: 'Gaby (un peu honteux)',
          text: "Désolé Apolline... J'ai voulu faire le malin, mais je ne voulais pas te faire pleurer.",
        },
        {
          speaker: 'Apolline (enlevant doucement son casque)',
          text: "Merci Solène. Et merci Gaby. Si vous voulez bien qu'on fasse un jeu calme ensemble à l'ombre, je suis d'accord.",
        },
        { speaker: 'Solène', text: 'Super idée !' },
        {
          direction:
            'Les élèves forment un groupe calme et souriant avant de chanter.',
        },
      ],
    },
    song: {
      title: "Comprendre l'autre, c'est ouvrir son cœur",
      sunoUrl: 'https://suno.com/s/pejK339H9TYk4Ico',
      sunoEmbedUrl: 'https://suno.com/embed/fc2dd5ec-f7ba-43d1-b3ef-be0f3a2015b8',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Chacun a sa façon de sentir et de voir,',
            "De traverser le jour, d'affronter le noir.",
            'Certains aiment le bruit, d’autres cherchent la paix,',
            "Aucun rythme n'est faux quand il est vrai.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            "Comprendre l'autre, c'est ouvrir son cœur,",
            "Pas besoin de juger ni d'avoir peur.",
            'Derrière chaque différence, il y a un monde entier,',
            'À découvrir ensemble, avec douceur et bonté.',
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            'Un geste trop brusque, un mot mal placé,',
            "Peuvent blesser plus fort qu'on ne l'avait pensé.",
            "Prenons le temps d'écouter, de faire un peu de place,",
            'Pour que chacun respire et trouve sa place.',
          ],
        },
        {
          section: 'Refrain',
          lines: [
            "Comprendre l'autre, c'est ouvrir son cœur,",
            "Pas besoin de juger ni d'avoir peur.",
            'Derrière chaque différence, il y a un monde entier,',
            'À découvrir ensemble, avec douceur et bonté.',
          ],
        },
        {
          section: 'Final',
          lines: ['Avec douceur et bonté.'],
        },
      ],
    },
  },
  {
    id: 'cm1-3',
    sceneOrder: 12,
    cycle: 'Cycle 3',
    niveau: 'CM1',
    classeLabel: 'CM1 3',
    isConfigured: true,
    skit: {
      title: 'Pas de roi dans la cour',
      duration: '~4 min',
      decor:
        'La cour de récréation. Maël se tient au centre, les bras croisés, donnant des ordres.',
      roles: [
        { name: 'Maël', costume: 'Élève donnant des ordres' },
        { name: 'Lény, Thaïna, Robin & Célia', costume: 'Camarades dans la cour' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Élèves autour de la scène' },
      ],
      lines: [
        {
          direction:
            'Décor : La cour de récréation. Maël se tient au centre, les bras croisés, donnant des ordres.',
        },
        {
          speaker: 'Maël',
          text: "Écoutez bien ! Aujourd'hui, c'est moi qui décide qui joue sur le terrain et qui reste sur le côté. Lény, tu tiens mon sac. Thaïna, tu vas me chercher de l'eau.",
        },
        { speaker: 'Lény (hésitant)', text: "Mais... j'ai envie de jouer moi aussi..." },
        {
          speaker: 'Maël',
          text: "Si tu râles, tu ne joues pas du tout. C'est moi le chef ici.",
        },
        { direction: 'Le Chœur scande.' },
        {
          speaker: 'Chœur Groupe 1',
          text: "Commander par la peur, ce n'est pas être un chef...",
        },
        {
          speaker: 'Chœur Groupe 2',
          text: 'Un vrai leader aide les autres à avancer...',
        },
        {
          speaker: 'Chœur Groupe 3',
          text: "Personne n'est le propriétaire de la cour !",
        },
        {
          direction:
            "Robin s'approche, un peu intimidé, pendant que Célia prend la parole.",
        },
        {
          speaker: 'Célia',
          text: "Non, Maël. La cour n'est pas à toi. Tu n'as pas le droit de donner des ordres ou d'humilier les gens pour te sentir fort.",
        },
        { speaker: 'Maël (défiant)', text: "Ah ouais ? Et qui va m'en empêcher ?" },
        {
          speaker: 'Robin (prenant courage)',
          text: "Nous tous. Si tu joues seul, tu n'as plus personne avec qui jouer.",
        },
        {
          speaker: 'Thaïna',
          text: "C'est vrai ! On n'a pas envie d'être tes serviteurs. On veut juste jouer ensemble, à égalité.",
        },
        {
          direction:
            'Maël regarde autour de lui : Lény, Thaïna, Robin et Célia ne reculent plus.',
        },
        {
          speaker: 'Maël (un peu déstabilisé, mais cherchant à garder la face)',
          text: 'Bon... de toute façon, votre jeu avait l’air nul.',
        },
        {
          speaker: 'Célia',
          text: 'Viens jouer avec nous si tu veux, Maël, mais chacun son tour et sans ordres. Tu es partant ?',
        },
        {
          speaker: 'Maël (soupirant, puis acceptant)',
          text: "Ouais... d'accord. Mais je choisis mon camp !",
        },
        { speaker: 'Lény', text: "Tant que c'est équitable, ça marche !" },
        { direction: 'Tous les élèves se rassemblent pour chanter.' },
      ],
    },
    song: {
      title: 'Pas de roi dans la cour',
      sunoUrl: 'https://suno.com/s/SP5741FtoCW3YWjL',
      sunoEmbedUrl: 'https://suno.com/embed/51378631-f3f6-4423-8115-856c4dce9b3e',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Certains veulent briller en écrasant les autres,',
            'Dicter toutes les règles, faire des leurs les nôtres.',
            'Mais forcer les copains à marcher au pas,',
            "Ce n'est pas du courage, ça ne tient pas.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Pas de roi dans la cour, pas de petit tyran,',
            'On est tous égaux, petits et grands !',
            "Le vrai pouvoir, c'est de faire grandir l'équipe,",
            "Pas de casser celui qui s'échappe ou qui flippe !",
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            "Quand chacun a sa voix et que personne n'a peur,",
            'La partie est plus belle, plus juste et meilleure.',
            'On dit non aux abus, on dit oui au respect,',
            "C'est ensemble qu'on gagne, c'est un vrai secret !",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Pas de roi dans la cour, pas de petit tyran,',
            'On est tous égaux, petits et grands !',
            "Le vrai pouvoir, c'est de faire grandir l'équipe,",
            "Pas de casser celui qui s'échappe ou qui flippe !",
          ],
        },
        {
          section: 'Final',
          lines: ['Tous égaux dans la cour !'],
        },
      ],
    },
  },

  // ======================== CM2 (3 classes) ========================
  {
    id: 'cm2-1',
    sceneOrder: 13,
    cycle: 'Cycle 3',
    niveau: 'CM2',
    classeLabel: 'CM2 1',
    isConfigured: true,
    skit: {
      title: "Derrière l'écran, il y a un vrai cœur",
      duration: '~4 min',
      decor:
        "Deux espaces sur scène : à gauche, Loan seul dans sa chambre fictive avec un téléphone ou une tablette en carton ; à droite, Ninon, Evan, Tess et Sacha discutent en simulant l'envoi de messages. Le Chœur mime des notifications : \"Ding !\", \"Pop !\".",
      roles: [
        { name: 'Loan', costume: 'Téléphone ou tablette en carton (espace gauche)' },
        { name: 'Evan, Tess, Ninon & Sacha', costume: 'Groupe simulant l’envoi de messages (espace droite)' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Bruitage et rythme des notifications' },
      ],
      lines: [
        {
          direction:
            "Décor : Deux espaces sur scène : à gauche, Loan seul dans sa chambre fictive avec un téléphone ou une tablette en carton ; à droite, Ninon, Evan, Tess et Sacha discutent en simulant l'envoi de messages. Le Chœur mime des notifications : \"Ding !\", \"Pop !\".",
        },
        {
          speaker: 'Evan (tapant sur son écran)',
          text: 'Regardez, j\'ai envoyé un message sur le groupe : "Loan a encore raté sa présentation, trop drôle 😂".',
        },
        {
          speaker: 'Tess',
          text: 'Moi j\'ai ajouté : "Personne ne veut faire binôme avec lui demain."',
        },
        {
          speaker: 'Ninon',
          text: "C'est marrant, derrière un écran on ose dire des trucs qu'on n'oserait pas dire en face...",
        },
        { direction: 'Le Chœur scande au rythme des notifications.' },
        { speaker: 'Chœur Groupe 1', text: 'Un clic, un message envoyé...' },
        { speaker: 'Chœur Groupe 2', text: 'Multiplié par dix, par vingt, par cent...' },
        {
          speaker: 'Chœur Groupe 3',
          text: 'Derrière la vitre, la douleur est pourtant bien réelle !',
        },
        {
          direction:
            "À gauche, Loan regarde son écran, le visage qui s'assombrit. Il pose l'appareil, soupirant.",
        },
        {
          speaker: 'Loan (au public)',
          text: "Le soir, à la maison, je suis censé être en sécurité. Mais quand les messages arrivent, j'ai l'impression que toute la classe est dans ma chambre en train de se moquer de moi. Demain, je n'ai même plus envie d'aller à l'école.",
        },
        { direction: 'À droite, Sacha regarde son propre message et hésite.' },
        {
          speaker: 'Sacha',
          text: 'Attendez... Imaginez si c\'était nous qui recevions ça le soir, tout seuls. Ce n\'est pas juste "pour rigoler", ça fait vraiment mal.',
        },
        {
          speaker: 'Ninon',
          text: 'Sacha a raison. On a écrit des trucs blessants sans réfléchir.',
        },
        {
          speaker: 'Tess',
          text: "Et on peut les supprimer ou écrire un message d'excuse sur le groupe ?",
        },
        {
          speaker: 'Evan (baissant son écran)',
          text: "Ouais... J'envoie un message pour dire que c'était nul et que je suis désolé.",
        },
        {
          direction:
            "Evan mime l'envoi. Loan regarde son écran, s'étonne, puis sourit légèrement.",
        },
        {
          speaker: 'Loan',
          text: "Ils s'excusent... Demain, on pourra en parler calmement.",
        },
        {
          direction:
            'Tous les élèves se rejoignent sur le devant de la scène pour chanter.',
        },
      ],
    },
    song: {
      title: "Derrière l'écran, il y a un vrai cœur",
      sunoUrl: 'https://suno.com/s/cZHdBW8FirbGjZ7N',
      sunoEmbedUrl: 'https://suno.com/embed/aef2f3b1-b883-4449-9a9a-5e349397f50f',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Un écran lumineux au creux de la main,',
            'Un message qui part et qui file au loin.',
            "On croit qu'un smiley efface la dureté,",
            'Mais un mot qui pique peut tout casser.',
          ],
        },
        {
          section: 'Refrain',
          lines: [
            "Derrière l'écran, il y a un vrai cœur,",
            'Qui ressent la peine, la honte ou la peur !',
            "Avant d'envoyer, pense à l'humanité,",
            'Un message gentil peut tout apaiser !',
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            'Le soir à la maison, quand tout devient calme,',
            'Les mots écrits laissent une trace, une flamme.',
            'Pas besoin d’être cruel pour se faire remarquer,',
            "Le vrai courage, c'est d'apprendre à respecter.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            "Derrière l'écran, il y a un vrai cœur,",
            'Qui ressent la peine, la honte ou la peur !',
            "Avant d'envoyer, pense à l'humanité,",
            'Un message gentil peut tout apaiser !',
          ],
        },
        {
          section: 'Final',
          lines: ['Un vrai cœur, toujours.'],
        },
      ],
    },
  },
  {
    id: 'cm2-2',
    sceneOrder: 14,
    cycle: 'Cycle 3',
    niveau: 'CM2',
    classeLabel: 'CM2 2',
    isConfigured: true,
    skit: {
      title: 'Mon image est à moi, respecte mon choix',
      duration: '~4 min',
      decor:
        "La cour ou un coin de la classe. Ambre s'accroupit pour ramasser des affaires ou trébuche légèrement. Luka lève discrètement un téléphone/appareil photo.",
      roles: [
        { name: 'Ambre', costume: 'Élève' },
        { name: 'Luka', costume: 'Avec un téléphone/appareil photo' },
        { name: 'Margaux, Ayden & Lola', costume: 'Camarades' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Observateurs en rythme' },
      ],
      lines: [
        {
          direction:
            "Décor : La cour ou un coin de la classe. Ambre s'accroupit pour ramasser des affaires ou trébuche légèrement. Luka lève discrètement un téléphone/appareil photo.",
        },
        {
          speaker: 'Luka (en riant)',
          text: 'Hé, regardez ! Ambre qui glisse sur ses lacets ! Je vais la montrer à tout le monde !',
        },
        {
          speaker: 'Margaux',
          text: "Non, Luka, ne fais pas ça ! Elle ne veut pas qu'on la prenne en photo !",
        },
        {
          speaker: 'Ayden',
          text: "Trop tard, il a déjà pris la photo ! Regarde comme elle a l'air bête !",
        },
        { direction: 'Le Chœur réagit.' },
        { speaker: 'Chœur Groupe 1', text: 'Une image prise sans demander...' },
        { speaker: 'Chœur Groupe 2', text: 'Peut tourner en boucle et faire honte...' },
        { speaker: 'Chœur Groupe 3', text: "L'image de quelqu'un lui appartient !" },
        {
          direction: "Ambre se relève et s'aperçoit de ce qu'il se passe.",
        },
        {
          speaker: 'Ambre',
          text: "Luka ! Efface cette photo tout de suite ! Je ne t'ai pas donné l'autorisation !",
        },
        {
          speaker: 'Luka',
          text: "Mais c'est drôle ! Tout le monde a déjà glissé une fois !",
        },
        {
          speaker: "Lola (s'avançant vers Luka)",
          text: "C'est peut-être drôle pour toi, mais pas pour Ambre. Tu n'as pas le droit de prendre des photos des gens sans leur accord, et encore moins pour te moquer.",
        },
        {
          speaker: 'Margaux',
          text: "Si tu ne la supprimes pas, on va en parler à l'adulte de surveillance. C'est interdit.",
        },
        {
          direction:
            "Luka regarde Ambre, qui a l'air vraiment contrariée, et les autres élèves qui le désapprouvent.",
        },
        {
          speaker: 'Luka (soupirant, mimant la suppression)',
          text: "Bon, d'accord... Je la supprime. Désolé Ambre.",
        },
        {
          speaker: 'Ambre',
          text: "Merci. Et merci Lola et Margaux d'avoir réagi.",
        },
        {
          speaker: 'Lola',
          text: 'Maintenant, on ramasse tes affaires ensemble et on passe à autre chose ?',
        },
        { speaker: 'Ambre', text: 'Avec plaisir !' },
        { direction: 'Tous les élèves se mettent en place pour chanter.' },
      ],
    },
    song: {
      title: 'Mon image est à moi, respecte mon choix',
      sunoUrl: 'https://suno.com/s/yJ8Ntj6JfKcOxSxq',
      sunoEmbedUrl: 'https://suno.com/embed/31b868b7-e6f5-4353-9bd5-3570419c93e6',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Un déclic rapide, un regard amusé,',
            'Une image volée, un instant exposé.',
            'Mais derrière le cadre, il y a une personne,',
            "Qui mérite qu'on l'écoute et qu'on lui pardonne.",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Mon image est à moi, respecte mon choix,',
            'Pas de moquerie, pas de rire sournois !',
            "Demande avant d'agir, écoute ce qu'on dit,",
            "Le respect mutuel, c'est ça l'esprit !",
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            'On a tous des maladresses, des jours sans élan,',
            "L'important, c'est d'aider, pas de faire semblant.",
            "Partager la joie, jamais l'humiliation,",
            "Voilà la règle d'or de notre génération !",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            'Mon image est à moi, respecte mon choix,',
            'Pas de moquerie, pas de rire sournois !',
            "Demande avant d'agir, écoute ce qu'on dit,",
            "Le respect mutuel, c'est ça l'esprit !",
          ],
        },
        {
          section: 'Final',
          lines: ['Respect pour chacun !'],
        },
      ],
    },
  },
  {
    id: 'cm2-3',
    sceneOrder: 15,
    cycle: 'Cycle 3',
    niveau: 'CM2',
    classeLabel: 'CM2 3',
    isConfigured: true,
    skit: {
      title: 'Ensemble, on construit un monde plus uni',
      duration: '~4 min',
      decor:
        "Au fond, l'Arbre des Mots désormais couvert de feuilles colorées accrochées par les classes précédentes. Au premier plan, les élèves de CM2 regardent l'arbre et se tournent vers le public.",
      roles: [
        { name: 'Iliana, Noah, Salomé, Théo & Manon', costume: 'Élèves de CM2' },
        { name: 'Chœur (Groupes 1, 2 et 3)', costume: 'Chœur solennel et chaleureux' },
      ],
      lines: [
        {
          direction:
            "Décor : Au fond, l'Arbre des Mots désormais couvert de feuilles colorées accrochées par les classes précédentes. Au premier plan, les élèves de CM2 regardent l'arbre et se tournent vers le public.",
        },
        {
          speaker: 'Iliana',
          text: "Bientôt, on va quitter l'école primaire pour aller au collège. Un nouvel endroit, de nouvelles têtes, de nouveaux défis.",
        },
        {
          speaker: 'Noah',
          text: 'Parfois, quand on arrive quelque part de nouveau, on a un peu peur de ne pas trouver sa place ou de se faire remarquer.',
        },
        {
          speaker: 'Salomé',
          text: "C'est pour ça que tout ce qu'on a appris ici compte vraiment.",
        },
        {
          direction: "Le Chœur s'avance d'un pas, solennel et chaleureux.",
        },
        {
          speaker: 'Chœur Groupe 1',
          text: 'Nous avons appris à voir celui qui est seul.',
        },
        {
          speaker: 'Chœur Groupe 2',
          text: 'Nous avons appris à dire stop aux mots qui blessent.',
        },
        {
          speaker: 'Chœur Groupe 3',
          text: 'Nous avons appris que la différence est une richesse.',
        },
        {
          speaker: 'Théo',
          text: "Le harcèlement n'est pas une fatalité. Il commence souvent par de petits gestes ou des silences, et il s'arrête quand on choisit le courage et la bienveillance.",
        },
        {
          speaker: 'Manon',
          text: "En partant au collège, on n'emporte pas seulement nos cahiers : on emporte nos valeurs.",
        },
        {
          speaker: "Iliana (regardant l'Arbre des Mots)",
          text: "Regardez cet arbre. Chaque feuille est différente, mais ensemble elles font un arbre vivant et fort. C'est ça, une vraie communauté.",
        },
        {
          direction:
            'Tous les élèves de la classe — et les représentants des autres classes si prévu — lèvent les bras ou se tiennent par la main pour le grand final musical.',
        },
      ],
    },
    song: {
      title: 'Ensemble, on construit un monde plus uni',
      sunoUrl: 'https://suno.com/s/CMVOLUGHueuP6hCF',
      sunoEmbedUrl: 'https://suno.com/embed/6f80fe2d-a85b-43ae-b845-45ca329b979f',
      lyrics: [
        {
          section: 'Couplet 1',
          lines: [
            'Nous grandissons pas à pas, de la cour au grand chemin,',
            'Avec nos rires, nos doutes et nos rêves dans les mains.',
            'Chaque histoire racontée a laissé une couleur,',
            'Pour faire fleurir la paix au fond de chaque cœur.',
          ],
        },
        {
          section: 'Refrain',
          lines: [
            "Ensemble, on dit non à la violence et à l'oubli,",
            'Ensemble, on construit un monde plus uni !',
            'Une main tendue, un mot qui rassemble,',
            "C'est la force des amis qui avancent ensemble !",
          ],
        },
        {
          section: 'Couplet 2',
          lines: [
            'Demain, au collège ou ailleurs,',
            'Gardons la tête haute et gardons la douceur !',
            "Personne n'est seul quand on sait écouter,",
            "L'empathie est la clé pour tout transformer !",
          ],
        },
        {
          section: 'Refrain',
          lines: [
            "Ensemble, on dit non à la violence et à l'oubli,",
            'Ensemble, on construit un monde plus uni !',
            'Une main tendue, un mot qui rassemble,',
            "C'est la force des amis qui avancent ensemble !",
          ],
        },
        {
          section: 'Final',
          lines: ['À nous de faire briller la lumière !'],
        },
      ],
    },
  },
];

export const NIVEAUX_ORDER: NiveauType[] = ['CP', 'CE1', 'CE2', 'CM1', 'CM2'];
