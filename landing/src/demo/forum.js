// Demo forum content: fictional members and discussions.

export const FORUM_CATEGORIES = [
  'Export et douane',
  'Prix et marchés',
  'Logistique et froid',
  'Normes et certifications',
  'Opportunités d’affaires',
  'Groupes d’exportateurs',
]

export const threads = [
  {
    id: 't1',
    title: 'Délais de dédouanement au port d’Alger en ce moment ?',
    category: 'Export et douane',
    author: { name: 'Youssef A.', role: 'Exportateur', city: 'Biskra' },
    lastActivity: 'il y a 2 h',
    summary: [
      'Dédouanement en 24 à 36 h en moyenne cette semaine, plus long le vendredi.',
      'Deux membres conseillent d’envoyer les documents au transitaire la veille du chargement.',
      'Le certificat phytosanitaire reste la première cause de retard.',
    ],
    posts: [
      { author: 'Youssef A.', role: 'Exportateur · Biskra', when: 'hier, 18:20', text: 'Bonjour à tous. J’ai deux camions de tomates qui partent jeudi pour Marseille. Vous constatez des délais en ce moment au passage au port d’Alger ?' },
      { author: 'Salma K.', role: 'Transitaire · Alger', when: 'hier, 19:02', text: 'Entre 24 et 36 h cette semaine si le dossier est complet. Évitez le vendredi après-midi, c’est plus chargé.' },
      { author: 'Hicham B.', role: 'Exportateur · Blida', when: 'aujourd’hui, 08:15', text: 'Même constat. Mon conseil : envoyez tout au transitaire la veille, surtout le certificat phyto. C’est lui qui bloque le plus souvent chez nous.' },
      { author: 'Youssef A.', role: 'Exportateur · Biskra', when: 'il y a 2 h', text: 'Merci, je fais partir les documents mercredi soir.' },
    ],
  },
  {
    id: 't2',
    title: 'Cherche 3 exportateurs pour grouper un conteneur reefer vers Dakar',
    category: 'Opportunités d’affaires',
    author: { name: 'Nadia E.', role: 'Exportatrice', city: 'Alger' },
    lastActivity: 'il y a 5 h',
    summary: [
      'Groupage d’un 40’ reefer prévu fin janvier vers Dakar.',
      'Deux exportateurs intéressés (agrumes et pommes de terre).',
      'Il manque environ 8 palettes pour remplir le conteneur.',
    ],
    posts: [
      { author: 'Nadia E.', role: 'Exportatrice · Alger', when: 'il y a 1 j', text: 'J’ai 12 palettes de pommes pour Dakar fin janvier. Qui serait partant pour compléter un 40’ reefer à frais partagés ?' },
      { author: 'Omar T.', role: 'Exportateur · Mostaganem', when: 'il y a 20 h', text: 'Intéressé pour 6 palettes d’oranges. Même température de transport ?' },
      { author: 'Nadia E.', role: 'Exportatrice · Alger', when: 'il y a 18 h', text: 'Je vise +4 °C, compatible avec les agrumes. Il reste environ 8 places.' },
      { author: 'Rachid M.', role: 'Producteur · El Oued', when: 'il y a 5 h', text: 'Je peux proposer des pommes de terre, je vous écris en privé.' },
    ],
  },
  {
    id: 't3',
    title: 'Retour d’expérience : passer la certification GlobalG.A.P. en tant que petite exploitation',
    category: 'Normes et certifications',
    author: { name: 'Fatima Z.', role: 'Productrice', city: 'Lioua' },
    lastActivity: 'hier',
    summary: [
      'Compter 6 à 9 mois de préparation pour une première certification.',
      'La certification de groupe via une coopérative réduit nettement les coûts.',
      'Le registre des traitements est le point le plus contrôlé lors de l’audit.',
    ],
    posts: [
      { author: 'Fatima Z.', role: 'Productrice · Lioua', when: 'il y a 3 j', text: 'On vient d’obtenir GlobalG.A.P. pour 4 ha de serres. Je partage ce qu’on a appris si ça peut aider.' },
      { author: 'Karim L.', role: 'Exportateur · Biskra', when: 'il y a 2 j', text: 'Super. Combien de temps vous a pris la préparation ?' },
      { author: 'Fatima Z.', role: 'Productrice · Lioua', when: 'hier', text: 'Environ 8 mois. On est passés par la coopérative pour une certification de groupe, beaucoup moins cher. L’auditeur a surtout vérifié le registre des traitements.' },
    ],
  },
  {
    id: 't4',
    title: 'Chambre froide pour dattes : quelle température pour un stockage de 4 mois ?',
    category: 'Logistique et froid',
    author: { name: 'Ahmed O.', role: 'Producteur', city: 'Tolga' },
    lastActivity: 'il y a 2 j',
    summary: [
      'Pour un stockage long, la plupart recommandent entre −2 °C et 0 °C.',
      'La fumigation avant mise en chambre est jugée indispensable.',
      'Un membre conseille de séparer les variétés molles et sèches.',
    ],
    posts: [
      { author: 'Ahmed O.', role: 'Producteur · Tolga', when: 'il y a 4 j', text: 'Je veux garder mes Deglet Nour jusqu’au Ramadan. Vous stockez à quelle température ?' },
      { author: 'Souf Froid', role: 'Prestataire · El Oued', when: 'il y a 3 j', text: 'Entre −2 et 0 °C pour plusieurs mois, après fumigation. Nous séparons aussi les variétés molles des sèches.' },
      { author: 'Ahmed O.', role: 'Producteur · Tolga', when: 'il y a 2 j', text: 'Merci, très clair.' },
    ],
  },
  {
    id: 't5',
    title: 'Groupe « Agrumes export 2027 » : planning de campagne',
    category: 'Groupes d’exportateurs',
    group: { members: 14 },
    author: { name: 'Karim L.', role: 'Exportateur', city: 'Biskra' },
    lastActivity: 'il y a 3 j',
    summary: [
      'Le groupe partage les dates de chargement prévues pour éviter les pics au port.',
      'Proposition de négocier ensemble un tarif de transport frigorifique.',
      'Prochain point d’échange prévu mi-janvier.',
    ],
    posts: [
      { author: 'Karim L.', role: 'Exportateur · Biskra', when: 'il y a 6 j', text: 'Je propose qu’on partage nos dates de chargement prévues pour janvier à mars. On pourra aussi négocier ensemble le transport.' },
      { author: 'Hicham B.', role: 'Exportateur · Blida', when: 'il y a 5 j', text: 'Bonne idée. De mon côté, 3 chargements par semaine à partir du 15 janvier.' },
      { author: 'Karim L.', role: 'Exportateur · Biskra', when: 'il y a 3 j', text: 'Je fais un tableau récapitulatif et on se fait un point mi-janvier.' },
    ],
  },
  {
    id: 't6',
    title: 'Prix de la clémentine : vous tenez vos prix ou vous suivez le marché ?',
    category: 'Prix et marchés',
    author: { name: 'Omar T.', role: 'Exportateur', city: 'Mostaganem' },
    lastActivity: 'il y a 4 j',
    summary: [
      'Les cours baissent légèrement sur Rungis depuis deux semaines.',
      'Plusieurs membres privilégient les contrats de programme pour stabiliser leurs prix.',
    ],
    posts: [
      { author: 'Omar T.', role: 'Exportateur · Mostaganem', when: 'il y a 5 j', text: 'Les prix baissent un peu à Rungis. Vous tenez vos prix ou vous suivez ?' },
      { author: 'Nadia E.', role: 'Exportatrice · Alger', when: 'il y a 4 j', text: 'Je travaille surtout en programme avec deux clients, ça amortit les variations.' },
    ],
  },
]
