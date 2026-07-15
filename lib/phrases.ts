// Original French phrases written for Le Molière — never attributed to Molière,
// Hugo, Baudelaire or any real author. These are the Maison's own voice.

export const phrases = [
  "Les belles journées commencent parfois par un croissant.",
  "Ici, la gourmandise prend son temps.",
  "Ce que l'on prépare avec soin se partage avec bonheur.",
  "Il suffit parfois d'un parfum de beurre chaud pour retrouver Paris.",
  "Certains souvenirs commencent par une pâtisserie.",
  "Le déjeuner mérite lui aussi un peu d'élégance.",
  "La France est parfois plus proche qu'on ne le pense.",
  "Un peu de savoir-faire, beaucoup de patience, et toujours une pointe de gourmandise.",
  "Il y a des matins que seul un croissant sait comprendre.",
  "Les bonnes choses ne demandent pas toujours de grands discours.",
  "À table, les frontières deviennent bien petites.",
  "Le bonheur a parfois le parfum du pain chaud.",
  "On ne choisit pas toujours la gourmandise. Parfois, c'est elle qui nous trouve.",
  "Une table bien garnie est déjà une invitation au bonheur.",
  "Les yeux hésitent. La gourmandise, beaucoup moins.",
  "Il existe des voyages qui commencent par une bouchée.",
  "La patience est un ingrédient que l'on ne trouve sur aucune étagère.",
  "Les plus belles recettes ont toujours quelque chose à raconter.",
  "Nous ne cherchons pas à réinventer la France. Seulement à en partager un peu.",
  "Entre deux pâtisseries, il faut parfois savoir être raisonnable. Enfin, presque.",
  "Un petit goût d'ailleurs à emporter chez soi.",
  "Les beaux moments ont souvent une table au milieu.",
  "Dites-nous ce que vous préparez. Nous vous dirons ce que nous pouvons imaginer ensemble.",
  "Les plus belles créations commencent souvent par une idée.",
  "Entre une idée et une création, il y a toujours une conversation.",
  "Les belles créations demandent parfois quelques mots avant le premier geste.",
  "Les meilleures rencontres commencent rarement avec une réservation.",
  "Certaines créations disparaissent en quelques bouchées. Heureusement, les souvenirs restent.",
  "Tromper les yeux. Convaincre le cœur.",
  "Il existe des lieux que l'on visite. Et d'autres dont on se souvient.",
] as const;

export function phraseFor(index: number): string {
  return phrases[index % phrases.length];
}
