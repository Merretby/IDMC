/*
 * French dictionary: primary language and source of truth for the dictionary shape.
 * en.ts must provide exactly the same keys (enforced by the Dict type).
 * Business content comes from the IDMC brochure and graphic charter; nothing is invented.
 */

const nb = ' ' // non-breaking space before French\u00a0: ? ! punctuation

export const fr = {
  meta: {
    siteTitle: 'IDMC — International Dental & Medical Concept',
    ogLocale: 'fr_FR',
  },

  nav: {
    home: 'Accueil',
    about: 'À propos',
    supply: 'Supply',
    academy: 'Academy',
    solution: 'Solution',
    contactUs: 'Nous contacter',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    mainNav: 'Navigation principale',
    mobileNav: 'Navigation mobile',
    homeAria: 'IDMC — retour à l’accueil',
    skip: 'Aller au contenu',
    language: 'Choix de la langue',
    switchTo: { fr: 'Afficher le site en français', en: 'View the website in English' },
    backToTop: 'Retour en haut',
  },

  footer: {
    description:
      'Un partenaire de santé intégré, qui réunit équipements, formation et solutions au service des professionnels et des structures de santé.',
    navigate: 'Navigation',
    divisions: 'Nos pôles',
    contact: 'Contact',
    home: 'Accueil',
    about: 'À propos d’IDMC',
    contactLink: 'Nous contacter',
    footerNav: 'Navigation de pied de page',
    rights: (year: number) => `© ${year} IDMC — International Dental & Medical Concept. Tous droits réservés.`,
    backToTop: 'Retour en haut',
  },

  divisions: {
    supply: {
      baseline: 'Redéfinir les contours d’une pratique moderne',
      description:
        'Des solutions en équipements médicaux et dentaires, de l’approvisionnement à la distribution, jusqu’à l’installation et au service après-vente.',
      services: ['Importation et distribution', 'Logistique et distribution', 'Installation, maintenance et service après-vente'],
      cta: 'Découvrir Supply',
      imageAlt: 'Un cabinet dentaire lumineux et entièrement équipé',
      role: 'Équiper',
      roleText: 'Fournir et installer les équipements nécessaires.',
      short: 'Équipements médicaux et dentaires',
    },
    academy: {
      baseline: 'Élever les standards de compétences par un parcours d’excellence progressif',
      description:
        'Accompagner les professionnels de santé dans leur développement grâce à la formation, à l’apprentissage spécialisé et au perfectionnement professionnel.',
      services: ['Management de la santé', 'Formations certifiantes', 'Formations diplômantes'],
      cta: 'Découvrir Academy',
      imageAlt: 'Des professionnels de santé assistant à une session de formation',
      role: 'Former',
      roleText: 'Accompagner la formation et le développement des compétences.',
      short: 'Formation des professionnels de santé',
    },
    solution: {
      baseline: 'Intégrateur global de solutions pour la création et la performance des structures de santé',
      description:
        'Accompagner les structures de santé dans la conception, l’organisation et l’amélioration de leurs activités grâce à des solutions intégrées.',
      services: ['Accélération de projets de santé', 'Gestion des ressources humaines', 'Solutions e-Santé'],
      cta: 'Découvrir Solution',
      imageAlt: 'Une équipe travaillant ensemble lors d’un atelier de planification',
      role: 'Concevoir',
      roleText: 'Concevoir et développer la structure de santé.',
      short: 'Conseil, RH et e-Santé',
    },
  },

  enquiry: {
    general: { label: 'Demande générale', hint: 'IDMC dans son ensemble' },
    supply: { label: 'Supply', hint: 'Équipements et devis' },
    academy: { label: 'Academy', hint: 'Formations et programmes' },
    solution: { label: 'Solution', hint: 'Projets, RH et e-Santé' },
  },

  common: {
    discover: 'Découvrir',
    learnMore: 'En savoir plus',
    enquire: 'Se renseigner',
  },

  home: {
    metaDescription:
      'IDMC — International Dental & Medical Concept. Équipements médicaux et dentaires, formation des professionnels de santé et solutions intégrées pour les structures de santé.',
    hero: {
      eyebrow: 'International Dental & Medical Concept',
      title1: 'Inspirer le changement.',
      title2: 'Améliorer la santé.',
      lead: 'À la croisée de l’expertise médicale, des équipements de pointe et des solutions innovantes, IDMC accompagne les professionnels de santé dans le développement de leurs activités.',
      discover: 'Découvrir IDMC',
      explore: 'Découvrir nos pôles',
      imageAlt: 'Un cabinet dentaire moderne et ses équipements cliniques',
    },
    intro: {
      eyebrow: 'Qui sommes-nous',
      title: 'Votre partenaire pour le développement du secteur de la santé',
      text: 'International Dental & Medical Concept (IDMC) réunit trois domaines d’expertise complémentaires\u00a0: la fourniture d’équipements médicaux et dentaires, la formation des professionnels de santé et le développement de solutions intégrées pour les structures de santé.',
      expertise: {
        supply: 'Équipements médicaux et dentaires.',
        academy: 'Formation et développement des professionnels de santé.',
        solution: 'Conseil et solutions digitales pour les structures de santé.',
      },
    },
    divisions: {
      eyebrow: 'Nos pôles',
      title: 'Trois pôles, un seul partenaire santé.',
      lead: 'Chaque pôle dispose de sa propre expertise et de sa propre identité. Ensemble, ils couvrent l’ensemble du cycle de vie d’une activité de santé.',
    },
    approach: {
      eyebrow: 'Approche intégrée',
      title: 'Trois pôles d’expertise. Une vision intégrée.',
      text: 'De la conception d’un projet de santé à son équipement et au développement des compétences, IDMC rassemble des expertises complémentaires pour accompagner les professionnels et les organisations du secteur médical.',
      button: 'Construisons votre projet',
      startKicker: 'Point de départ',
      startTitle: 'Votre projet de santé',
      aria: 'Comment les trois pôles collaborent sur un projet de santé',
    },
    why: {
      eyebrow: 'Pourquoi IDMC',
      title: 'Un partenaire pensé pour la santé.',
      imageAlt: 'Deux mains jointes dans un geste de soin et de soutien',
      items: [
        {
          title: 'Une expertise santé intégrée',
          text: 'Un seul partenaire pour les équipements, la formation et l’organisation\u00a0: chaque étape d’un projet de santé parle le même langage.',
        },
        {
          title: 'Des solutions en équipements médicaux et dentaires',
          text: 'Approvisionnement, distribution, installation et service après-vente, organisés autour des réalités de la pratique clinique.',
        },
        {
          title: 'Le développement professionnel',
          text: 'Des parcours de formation qui aident les professionnels et les équipes de santé à renforcer leurs compétences et à suivre l’évolution de leur métier.',
        },
        {
          title: 'L’accompagnement de projets de santé',
          text: 'Un accompagnement de la première idée jusqu’à l’ouverture d’un cabinet ou d’une clinique\u00a0: planification, structuration et coordination.',
        },
        {
          title: 'La transformation digitale',
          text: 'Des approches e-Santé qui aident les structures à améliorer les parcours de soins, leur fonctionnement et l’expérience patient.',
        },
      ],
    },
    cta: {
      title: 'Construisons ensemble l’avenir de la santé.',
      text: `Vous avez un projet dans le secteur de la santé ou recherchez une expertise adaptée à vos besoins${nb}? Échangeons sur votre projet.`,
      button: 'Nous contacter',
    },
  },

  about: {
    metaTitle: 'À propos',
    metaDescription:
      'À propos d’IDMC — International Dental & Medical Concept\u00a0: trois domaines d’expertise complémentaires en équipements, formation et solutions intégrées pour la santé.',
    hero: {
      eyebrow: 'À propos',
      title: 'À propos d’IDMC',
      lead: 'International Dental & Medical Concept (IDMC) s’articule autour de trois domaines d’expertise complémentaires\u00a0: la fourniture d’équipements médicaux et dentaires, la formation des professionnels de santé et les solutions intégrées pour les structures de santé.',
      imageAlt: 'Visuel architectural d’un bâtiment IDMC portant le logo et la signature IDMC',
    },
    context: {
      eyebrow: 'Notre contexte',
      title: 'La santé se transforme. Les besoins de ceux qui la font vivre aussi.',
      p1: 'Au Maroc, le système de santé traverse aujourd’hui un tournant décisif. Porté par une réforme structurante d’envergure, il s’oriente vers un modèle plus intégré et résolument centré sur le patient.',
      p2: 'Dans cet environnement en pleine mutation, les professionnels de santé font face à des défis majeurs. C’est au cœur de cette dynamique qu’est née IDMC, forte de près de 25 ans d’expertise, pour les accompagner avec une compréhension fine et opérationnelle de leurs enjeux.',
      challengesAria: 'Les défis des professionnels de santé',
      challenges: [
        'L’évolution des modèles organisationnels',
        'Des exigences renforcées en qualité et conformité',
        'L’intégration du digital',
        'L’optimisation des ressources humaines et financières',
      ],
    },
    vm: {
      eyebrow: 'Vision et mission',
      title: 'Ce qui anime IDMC',
      visionLabel: 'Notre vision',
      visionTitle: 'Inspirer le changement. Améliorer la santé.',
      visionText:
        'Être un partenaire de santé engagé, dont l’approche intégrée contribue à de meilleurs environnements de soins — pour les professionnels, pour les structures et, au final, pour les patients.',
      missionLabel: 'Notre mission',
      missionTitle: 'Traduire les ambitions en solutions concrètes.',
      missionText:
        'Accompagner les professionnels et les structures de santé avec des équipements, des formations et des solutions intégrées, parfaitement alignés avec leurs réalités et les évolutions du secteur.',
    },
    approach: {
      eyebrow: 'Notre approche',
      title: 'Une capacité d’intégration globale.',
      intro: 'L’action d’IDMC repose sur quatre principes.',
      items: [
        {
          title: 'Intégration globale',
          text: 'Équipements, formation et accompagnement organisationnel réunis, pour considérer chaque projet dans sa globalité.',
        },
        {
          title: 'Performance',
          text: 'Des solutions conçues pour aider les structures de santé à mieux fonctionner, sur les plans opérationnel, humain et financier.',
        },
        {
          title: 'Expérience patient',
          text: 'Un modèle de santé toujours plus centré sur le patient exige des environnements, des équipes et des outils pensés pour lui.',
        },
        {
          title: 'Valeur à long terme',
          text: 'Des partenariats construits dans la durée, avec un accompagnement qui se poursuit bien au-delà de la livraison d’un projet.',
        },
      ],
    },
    divisions: {
      eyebrow: 'Nos pôles d’expertise',
      title: 'Supply. Academy. Solution.',
      intro: 'Trois domaines d’expertise, chacun avec son équipe et son identité, au service d’un même objectif.',
    },
    commitment: {
      eyebrow: 'Notre engagement',
      title: 'Engagés pour le développement de la santé.',
      text: 'IDMC incarne bien plus qu’une entreprise\u00a0: une vision engagée, portée par une capacité d’intégration globale centrée sur la performance, l’expérience patient et la création de valeur à long terme.',
      quote:
        '« Rejoindre IDMC, c’est activer un véritable levier d’accélération et faire le choix d’un partenaire capable de traduire vos ambitions en solutions concrètes, parfaitement alignées avec vos réalités et les évolutions du secteur. »',
      role: 'CEO & Co-Founder, IDMC',
    },
    cta: {
      title: 'Parlons de votre projet de santé.',
      text: 'Équipements, formation ou accompagnement de projet\u00a0: notre équipe vous oriente vers l’expertise adaptée.',
      button: 'Contacter IDMC',
    },
  },

  supply: {
    metaTitle: 'Supply — Équipements médicaux et dentaires',
    metaDescription:
      'IDMC Supply\u00a0: équipements médicaux et dentaires — importation et distribution, logistique et distribution, installation, maintenance et service après-vente.',
    hero: {
      titleA: 'Équiper les professionnels de santé.',
      titleB: 'Accompagner l’excellence.',
      text: 'Des solutions en équipements médicaux et dentaires conçues pour accompagner les professionnels et les établissements de santé.',
      primary: 'Demander un devis',
      secondary: 'Nos services',
    },
    services: {
      eyebrow: 'Nos services',
      title: 'De l’approvisionnement au service après-vente, un interlocuteur unique.',
      intro: 'IDMC Supply accompagne les professionnels de santé tout au long de la vie de leurs équipements.',
      items: [
        {
          title: 'Importation et distribution',
          text: 'L’accès à une offre diversifiée et innovante, portée par un portefeuille étendu et sélectif de fournisseurs internationaux, leaders mondiaux dans le domaine des dispositifs médicaux.',
        },
        {
          title: 'Logistique et distribution',
          text: 'Une plateforme logistique performante, conçue pour assurer un acheminement rapide, fiable et conforme aux standards de haut niveau, pour une distribution maîtrisée à l’échelle africaine.',
        },
        {
          title: 'Installation, maintenance et service après-vente',
          text: 'Un dispositif dédié et une équipe de techniciens qualifiés assurant l’installation, l’accompagnement à l’usage, une maintenance fiable et un suivi efficace des garanties, dans une logique de continuité et d’excellence opérationnelle.',
        },
      ],
    },
    categories: {
      eyebrow: 'Catégories d’équipements',
      title: 'Les domaines que nous équipons.',
      lead: 'Catégories d’équipements présentées à titre indicatif. La disponibilité dépend de chaque projet — sélectionnez une catégorie pour lancer une demande.',
      subject: (name: string) => `Demande${nb}: ${name}`,
      ariaPrefix: 'Se renseigner sur',
      items: [
        { name: 'Équipements dentaires', alt: 'Un praticien soignant un patient sur un fauteuil dentaire équipé' },
        { name: 'Équipements médicaux', alt: 'Une salle d’intervention médicale propre et équipée' },
        { name: 'Imagerie médicale et radiologie', alt: 'Un praticien examinant des radiographies dentaires' },
        { name: 'Instruments dentaires', alt: 'Une praticienne tenant des instruments d’examen dentaire' },
        { name: 'Stérilisation et hygiène', alt: 'Un laboratoire clinique propre et équipé' },
        { name: 'Équipements cliniques', alt: 'Une équipe clinique travaillant avec des moniteurs et des équipements' },
      ],
    },
    process: {
      eyebrow: 'Notre fonctionnement',
      title: 'Le processus Supply.',
      intro: 'Un parcours clair, de votre première demande au suivi dans la durée.',
      aria: 'Processus IDMC Supply',
      steps: [
        { title: 'Demande client', text: 'Vous nous présentez vos besoins, votre projet et vos contraintes.' },
        { title: 'Sélection des produits', text: 'Nous vous aidons à identifier les équipements adaptés à votre pratique.' },
        { title: 'Devis', text: 'Vous recevez un devis clair et personnalisé.' },
        { title: 'Commande et livraison', text: 'Votre commande est traitée et livrée par notre logistique.' },
        { title: 'Installation', text: 'Des techniciens qualifiés installent et mettent en service les équipements.' },
        { title: 'Service après-vente', text: 'Maintenance, suivi des garanties et assistance technique.' },
      ],
    },
    cta: {
      title: `Vous recherchez des équipements médicaux ou dentaires${nb}?`,
      text: 'Présentez-nous votre cabinet ou votre établissement et les équipements envisagés. L’équipe Supply reviendra vers vous avec une proposition adaptée.',
      button: 'Demander un devis',
    },
  },

  academy: {
    metaTitle: 'Academy — Formation des professionnels de santé',
    metaDescription:
      'IDMC Academy\u00a0: formation et développement des professionnels de santé — management de la santé, formations certifiantes et formations diplômantes.',
    hero: {
      titleA: 'Le savoir au service de',
      titleB: 'l’évolution de la santé.',
      text: 'Développer l’expertise en santé grâce à la formation professionnelle, à l’apprentissage spécialisé et à la formation continue.',
      primary: 'Contacter Academy',
      secondary: 'Nos programmes',
    },
    programmes: {
      eyebrow: 'Nos programmes',
      title: 'Trois façons de développer votre expertise.',
      intro: 'Un parcours d’excellence progressif, pour les praticiens comme pour les équipes de santé.',
      items: [
        {
          title: 'Management de la santé',
          text: 'Un coaching personnalisé, individuel ou collectif, visant à renforcer la performance des organisations de santé en combinant pilotage des résultats, développement des talents et alignement stratégique.',
        },
        {
          title: 'Formations certifiantes',
          text: 'Des programmes de formation professionnelle, certifiants le cas échéant, pour renforcer les savoirs et les pratiques multidisciplinaires grâce à une approche moderne, portée par des formateurs et des leaders d’opinion de référence.',
        },
        {
          title: 'Formations diplômantes',
          text: 'Des opportunités de développement académique et professionnel avancé\u00a0: des programmes multidisciplinaires de niveau post-universitaire intégrant les avancées scientifiques et technologiques récentes, pour accélérer la montée en compétences.',
        },
      ],
    },
    areas: {
      eyebrow: 'Domaines d’apprentissage',
      title: 'Les thématiques que nous privilégions.',
      lead: 'Domaines présentés à titre indicatif. Le contenu et les dates des programmes sont communiqués sur demande — sélectionnez une thématique pour interroger l’équipe Academy.',
      subject: (name: string) => `Domaine de formation${nb}: ${name}`,
      ariaPrefix: 'Se renseigner sur',
      photos: {
        conference: 'Un public assistant à une conférence professionnelle',
        clinical: 'Deux cliniciens échangeant devant une image numérique à l’écran',
        learning: 'Des apprenants travaillant ensemble autour d’un ordinateur',
      },
      items: [
        { name: 'Excellence clinique', text: 'Perfectionner la pratique clinique et la prise en charge.' },
        { name: 'Management de la santé', text: 'Piloter les équipes, les organisations et la performance.' },
        { name: 'Technologies médicales', text: 'Maîtriser les équipements et les nouvelles techniques.' },
        { name: 'Santé numérique', text: 'Comprendre les outils digitaux et l’e-Santé.' },
        { name: 'Développement professionnel', text: 'Faire évoluer ses compétences tout au long de sa carrière.' },
      ],
    },
    process: {
      eyebrow: 'Votre parcours de formation',
      title: 'De la découverte au certificat.',
      intro: 'Les étapes d’un parcours de formation avec IDMC Academy.',
      aria: 'Processus IDMC Academy',
      steps: [
        { title: 'Découverte des programmes', text: 'Explorez les parcours adaptés à vos objectifs.' },
        { title: 'Inscription', text: 'Inscrivez-vous individuellement ou pour votre équipe.' },
        { title: 'Confirmation', text: 'Recevez la confirmation et les informations pratiques.' },
        { title: 'Formation', text: 'Participez aux sessions animées par des formateurs expérimentés.' },
        { title: 'Évaluation', text: 'Évaluez les connaissances et compétences acquises.' },
        { title: 'Certificat', text: 'Recevez un certificat, le cas échéant.' },
      ],
    },
    cta: {
      title: 'Investissez dans votre développement professionnel.',
      text: 'Présentez-nous vos objectifs ou les besoins de formation de votre équipe. L’équipe Academy vous aidera à trouver le parcours adapté.',
      button: 'Contacter Academy',
    },
  },

  solution: {
    metaTitle: 'Solution — Conseil en santé et e-Santé',
    metaDescription:
      'IDMC Solution\u00a0: accélération de projets de santé, gestion des ressources humaines et solutions e-Santé pour les structures de santé.',
    hero: {
      titleA: 'Concevoir des solutions',
      titleB: 'pour la santé de demain.',
      text: 'Accompagner les structures de santé dans le développement, l’organisation et la transformation de leurs activités.',
      primary: 'Discutons de votre projet',
      secondary: 'Nos domaines d’intervention',
    },
    services: {
      eyebrow: 'Nos services',
      title: 'Créer et faire progresser les structures de santé.',
      intro: 'Trois domaines d’intervention, combinables, pour accompagner une structure de santé dans sa création, sa croissance et sa transformation.',
      items: [
        {
          title: 'Accélération de projets de santé',
          text: 'En tant qu’intégrateur global de solutions dédiées à la création et à la performance des structures de santé, IDMC Solution accompagne de bout en bout la conception, la structuration et le déploiement de cabinets et cliniques aux standards modernes.',
          points: [
            'Planification de projets de santé',
            'Évaluation des besoins de l’établissement',
            'Organisation et planification opérationnelle',
            'Coordination de projet',
          ],
          imageAlt: 'Un intérieur professionnel moderne et lumineux',
        },
        {
          title: 'Gestion des ressources humaines',
          text: 'Le pilotage stratégique du capital humain médical, de l’identification des talents à leur intégration, afin de structurer des équipes performantes, engagées et alignées avec les enjeux des structures de santé.',
          points: [
            'Accompagnement au recrutement en santé',
            'Organisation des équipes',
            'Planification des ressources humaines',
            'Intégration professionnelle',
          ],
          imageAlt: 'Deux collègues célébrant une avancée lors d’une réunion',
        },
        {
          title: 'Solutions e-Santé',
          text: 'La transformation digitale comme levier d’optimisation des parcours de soins, de performance des structures de santé et d’amélioration de l’expérience patient, grâce à des approches technologiques intégrées.',
          points: [
            'Transformation digitale en santé',
            'Concepts de gestion digitale des patients',
            'Intégration des technologies de santé',
            'Solutions opérationnelles digitales',
          ],
          imageAlt: 'Un praticien travaillant sur un ordinateur portable à côté d’un stéthoscope',
        },
      ],
    },
    method: {
      eyebrow: 'Notre méthodologie',
      title: 'Une démarche structurée pour chaque projet.',
      intro: 'Chaque mission suit la même méthodologie rigoureuse, adaptée à votre contexte.',
      aria: 'Méthodologie IDMC Solution',
      steps: [
        { title: 'Premier échange', text: 'Une première discussion autour de votre projet et de vos ambitions.' },
        { title: 'Analyse des besoins', text: 'Une étude détaillée des besoins, des contraintes et du contexte.' },
        { title: 'Proposition', text: 'Une proposition sur mesure et un périmètre d’accompagnement.' },
        { title: 'Planification', text: 'Organisation, calendrier et ressources définis ensemble.' },
        { title: 'Mise en œuvre', text: 'Un déploiement coordonné avec les acteurs concernés.' },
        { title: 'Suivi', text: 'Un accompagnement continu pour des résultats durables.' },
      ],
    },
    integrated: {
      eyebrow: 'Une offre intégrée',
      title: 'Votre projet, accompagné par tout IDMC.',
      text: 'Lorsque le projet le nécessite, IDMC Solution travaille main dans la main avec IDMC Supply pour les équipements et avec IDMC Academy pour la formation des équipes — un seul partenaire, une seule vision.',
      imageAlt: 'Un professionnel de santé utilisant un smartphone',
    },
    cta: {
      title: `Vous avez un projet de santé${nb}?`,
      text: 'Présentez votre projet à l’équipe Solution — qu’il s’agisse d’un nouveau cabinet, d’une clinique ou de la transformation de votre organisation.',
      button: 'Discutons de votre projet',
    },
  },

  contact: {
    metaTitle: 'Contact',
    metaDescription:
      'Contactez IDMC — International Dental & Medical Concept. Envoyez une demande générale ou contactez les équipes Supply, Academy ou Solution.',
    hero: {
      eyebrow: 'Contact',
      title: 'Contactez notre équipe',
      lead: 'Que vous équipiez un cabinet, formiez une équipe ou développiez une structure de santé, présentez-nous votre besoin\u00a0: l’équipe IDMC concernée reviendra vers vous.',
    },
    direct: {
      title: 'Joindre IDMC directement',
      email: 'E-mail',
      phone: 'Téléphone',
    },
    teams: {
      title: `Quelle équipe${nb}?`,
      supply: 'Équipements, devis, installation et service après-vente.',
      academy: 'Formations, programmes et développement professionnel.',
      solution: 'Projets de santé, ressources humaines et e-Santé.',
    },
    form: {
      typeLegend: 'Type de demande',
      name: 'Nom complet',
      email: 'Adresse e-mail',
      phone: 'Téléphone',
      organization: 'Organisation',
      subject: 'Objet',
      preferred: 'Mode de contact souhaité',
      preferredOptions: { email: 'Par e-mail', phone: 'Par téléphone', either: 'Indifférent' },
      message: 'Votre message',
      required: 'Les champs marqués d’un * sont obligatoires.',
      sendingTo: 'Destinataire\u00a0:',
      submit: 'Envoyer le message',
      sending: 'Envoi en cours…',
    },
    errors: {
      name: 'Veuillez indiquer votre nom complet.',
      emailRequired: 'Veuillez indiquer votre adresse e-mail.',
      emailInvalid: 'Veuillez indiquer une adresse e-mail valide (ex. nom@clinique.ma).',
      phoneInvalid: 'Veuillez indiquer un numéro de téléphone valide.',
      phoneRequired: 'Veuillez ajouter un numéro de téléphone pour que nous puissions vous appeler.',
      subject: 'Veuillez préciser l’objet de votre demande.',
      message: 'Veuillez décrire votre demande en quelques mots (20 caractères minimum).',
    },
    success: {
      thanks: (name: string) => `Merci, ${name}.`,
      prepared: (team: string) => `Votre demande pour ${team} a bien été préparée.`,
      demoTitle: 'Site de démonstration.',
      demoText: (team: string) =>
        `Ce prototype n’envoie pas de messages\u00a0: rien n’a été transmis à IDMC. Sur le site en production, ce formulaire transmettra votre demande à l’équipe ${team}.`,
      summary: { type: 'Demande', email: 'E-mail', organization: 'Organisation', subject: 'Objet' },
      again: 'Nouvelle demande',
      home: 'Retour à l’accueil',
    },
  },

  notFound: {
    metaTitle: 'Page introuvable',
    metaDescription: 'La page que vous recherchez n’existe pas.',
    eyebrow: 'Erreur 404',
    title: 'Cette page n’existe pas.',
    lead: 'Le lien est peut-être obsolète, ou l’adresse contient une erreur.',
    home: 'Retour à l’accueil',
    contact: 'Contacter IDMC',
  },
}

export type Dict = typeof fr
