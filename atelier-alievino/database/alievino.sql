CREATE DATABASE IF NOT EXISTS alievino_db
CHARACTER SET utf8 COLLATE utf8_general_ci;
USE alievino_db;

CREATE DATABASE IF NOT EXISTS alievino_db
CHARACTER SET utf8 COLLATE utf8_general_ci;
USE alievino_db;

CREATE TABLE IF NOT EXISTS `abonnes` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(150) NOT NULL,
  `date_abonnement` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=5 ;

--
-- Contenu de la table `abonnes`
--

INSERT INTO `abonnes` (`id`, `email`, `date_abonnement`) VALUES
(1, 'emmanueljoatham0@gmail.com', '2026-10-24 20:25:29'),
(2, 'irjoathamemmanuelinfo@gmail.com', '2026-10-30 21:19:16'),
(3, 'elvismudekereza@gmail.com', '2026-10-31 14:52:58'),
(4, 'bayukwajirwaishara@gmail.com', '2026-11-09 12:52:51');

-- --------------------------------------------------------

--
-- Structure de la table `activites`
--

CREATE TABLE IF NOT EXISTS `activites` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `titre` varchar(200) NOT NULL,
  `description` text,
  `image_url` varchar(500) DEFAULT NULL,
  `date_activite` date DEFAULT NULL,
  `lieu` varchar(200) DEFAULT NULL,
  `actif` tinyint(1) DEFAULT '1',
  `date_creation` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=7 ;

--
-- Contenu de la table `activites`
--

INSERT INTO `activites` (`id`, `titre`, `description`, `image_url`, `date_activite`, `lieu`, `actif`, `date_creation`) VALUES
(1, 'ETUDE DE PROJETS', 'dans cedfhfdlbkln fgdijkhf sgdkgjhfjkn nshgdk sgdhhfkjk kkj11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111', NULL, NULL, NULL, 0, '2026-10-22 20:58:57'),
(2, 'GENIE-CIVIL', 'PrÃ©sentation GÃ©nÃ©rale\nActeur passionnÃ© du secteur du BÃ¢timent et des Travaux Publics (BTP), j''interviens Ã  chaque Ã©tape clÃ© du cycle de vie des ouvrages d''art, des infrastructures de transport et des bÃ¢timents. Mon travail consiste Ã  transformer des concepts architecturaux et des besoins d''amÃ©nagement en structures rÃ©elles, sÃ»res, durables et Ã©conomiquement viables.\n\nDomaines d''Expertise et ActivitÃ©s Principales\n1. Ã%tudes Techniques et Conception\nAnalyse et ModÃ©lisation : Dimensionnement des structures (bÃ©ton armÃ©, charpente mÃ©tallique, bois) selon les normes et rÃ©glementations en vigueur (Eurocodes / standards internationaux).\n\nConception AssistÃ©e par Ordinateur (DAO/CAO) : RÃ©alisation de plans de coffrage, de ferraillage et de schÃ©mas d''exÃ©cution via les logiciels spÃ©cialisÃ©s (AutoCAD, Revit, Robot Structural Analysis).\n\nÃ%tudes GÃ©otechniques : Analyse de la nature des sols pour dÃ©terminer le type de fondations adaptÃ©es (superficielles ou profondes).\n\n2. Gestion et Conduite de Chantier\nPlanification et Organisation : Ã%tablissement des plannings d''exÃ©cution, ordonnancement des tÃ¢ches et gestion de la logistique d''approvisionnement des matÃ©riaux.\n\nCoordination des Ã%quipes : Encadrement des chefs de chantier, ouvriers et sous-traitants pour garantir le respect des dÃ©lais et des exigences de qualitÃ©.\n\nSuivi BudgÃ©taire : ContrÃ´le des coÃ»ts, gestion des mÃ©trÃ©s et optimisation des ressources financiÃ¨res du projet.\n\n3. ContrÃ´le QualitÃ©, SÃ©curitÃ© et Environnement (QSE)\nSupervision Technique : VÃ©rification de la conformitÃ© des travaux par rapport aux plans d''exÃ©cution et aux cahiers des charges.\n\nApplication des Normes : Mise en Å"uvre stricte des rÃ¨gles de sÃ©curitÃ© sur le chantier pour prÃ©venir les risques professionnels.\n\nDÃ©marche Ã%coresponsable : IntÃ©gration de solutions durables, gestion des dÃ©chets de chantier et choix de matÃ©riaux Ã  faible empreinte carbone.\n\nCompÃ©tences ClÃ©s & Outils\nLogiciels : AutoCAD, Revit (BIM), Robot Structural Analysis, MS Project / Primavera.\n\nSavoir-faire : Calcul de structures, mÃ©trÃ© et devis estimatif, gestion de projet, suivi de chantier.\n\nSavoir-Ãªtre : Rigueur technique, esprit d''analyse, leadership, capacitÃ© de rÃ©solution de problÃ¨mes et rÃ©activitÃ©.\n\nObjectif Professionnel\nGarantir la fiabilitÃ©, la sÃ©curitÃ© et la pÃ©rennitÃ© de chaque projet d''infrastructure, tout en rÃ©pondant aux enjeux environnementaux et Ã©conomiques de la construction moderne.', NULL, NULL, NULL, 1, '2026-10-22 21:24:15'),
(3, 'CONSTRICTION DES MAISONS ', 'onception et ModÃ©lisation 3D\nDu plan architectural au modÃ¨le numÃ©rique\nChaque projet dÃ©bute par une Ã©tude gÃ©otechnique et structurelle rigoureuse. Nos ingÃ©nieurs modÃ©lisent l''intÃ©gralitÃ© du bÃ¢timent en 3D (BIM), permettant de calculer au millimÃ¨tre prÃ¨s le dimensionnement des charpentes, des ossatures et des rÃ©servations pour les rÃ©seaux.\n\n2\nDÃ©coupe et Assemblage des Structures\nMaitrise des matÃ©riaux en environnement contrÃ´lÃ©\nAu sein de notre atelier, les matÃ©riaux (bois, acier ou Ã©lÃ©ments prÃ©fa bÃ©ton) sont dÃ©coupÃ©s et assemblÃ©s Ã  l''abri des intempÃ©ries. Ce contrÃ´le strict de l''hygromÃ©trie et des tempÃ©ratures garantit la prÃ©cision des assemblages et supprime les dÃ©fauts d''alignement.\n\n3\nPrÃ©-Ã©quipement et Isolation\nIntÃ©gration technique directement en atelier\nLes panneaux de murs et de planchers sont Ã©quipÃ©s de leurs isolants thermiques et acoustiques, \ndes gaines Ã©lectriques et des conduits de plomberie. Cette Ã©tape rÃ©duit drastiquement les ponts \nthermiques et garantit une Ã©tanchÃ©itÃ© Ã  l''air optimale.\n\n4\nContrÃ´le QualitÃ© et PrÃ©-RÃ©ception\nVÃ©rification stricte avant transport\nAvant tout dÃ©part, chaque module fait l''objet d''une inspection technique approfondie :\n conformitÃ© des dimensions, rÃ©sistance des points de levage et vÃ©rification des \nassemblages selon les normes de sÃ©curitÃ© du BTP.\n\n5\nTransport et Montage Express sur Site\nL''assemblage final en quelques jours\nLes Ã©lÃ©ments prÃ©fabriquÃ©s sont acheminÃ©s sur le terrain. GrÃ¢ce aux fondations \nprÃ©parÃ©es en parallÃ¨le, le montage de la structure principale s''effectue en\n un temps record, rÃ©duisant les nuisances de chantier de plus de 60 %.\n\nLes Avantages de la MÃ©thode ALIEVINO', NULL, NULL, NULL, 1, '2026-10-23 12:06:19'),
(4, 'BON MATIN', 'Avant tout dÃ©part, chaque module fait l''objet d''une inspection technique approfondie : conformitÃ© des dimensions, rÃ©sistance des points de levage et vÃ©rification des assemblages selon les normes de sÃ©curitÃ© du BTP.\n\n5\nTransport et Montage Express sur Site\nL''assemblage final en quelques jours\nLes Ã©lÃ©ments prÃ©fabriquÃ©s sont acheminÃ©s sur le terrain. GrÃ¢ce aux fondations prÃ©parÃ©es en parallÃ¨le, le montage de la structure principale s''effectue en un temps record, rÃ©duisant les nuisances de chantier de plus de 60 %.\n\nLes Avantages de la MÃ©thode ALIEVINO', NULL, NULL, NULL, 1, '2026-10-23 12:33:09'),
(5, 'SALUTATION', 'Vertical : Le tableau de gauche, qui prÃ©sente un encadrement et un format vertical (portrait) reprÃ©sentant une personne en train de tisser.   \nJPG\n\nHorizontal : Le tableau de droite, qui prÃ©sente un encadrement et un format horizontal (paysage) reprÃ©sentant des montagnes et un paysage sous un coucher de soleil, ainsi que le long meuble en bois (la console) et les planches du mur en arriÃ¨re-plan.', NULL, NULL, NULL, 1, '2026-10-23 16:55:07'),
(6, 'PROJET DE CONCEPTION D''APPLICATION ALIEVINO', 'II.1. PRÃ‰SENTATION DU CADRE Dâ€™Ã‰TUDE\n INTRODUCTION\nLa gestion administrative, financiÃ¨re et spirituelle dâ€™une institution ecclÃ©siale contemporaine requiert une gouvernance rigoureuse. Face Ã  l''augmentation de la taille des communautÃ©s, l''empirisme et la gestion mÃ©morielle atteignent rapidement leurs limites structurelles. Lâ€™Ã©glise Â« Vivons pour le Seigneur JÃ©sus-Christ Â» (VPS) fait face Ã  des dÃ©fis complexes liÃ©s Ã  une gestion manuelle et fragmentÃ©e de ses donnÃ©es. Cette situation engendre des asymÃ©tries d''information, des pertes de temps opÃ©rationnels et un manque de visibilitÃ© holistique sur les activitÃ©s et la trÃ©sorerie.\n\nLe prÃ©sent projet sâ€™inscrit dans l''effort de modernisation des structures non marchandes de la ville de Bukavu. Il vise Ã  concevoir et Ã  implÃ©menter un systÃ¨me dâ€™information intÃ©grÃ© pour lâ€™Ã©glise VPS, capable d''automatiser les processus mÃ©tier et d''offrir une plateforme centralisÃ©e pour le suivi des membres, des actes ecclÃ©siastiques, des contributions financiÃ¨res et de la communication interne.\nPRESENTATION DE Lâ€™ENTREPRISE\nHISTORIQUE DE L''Ã‰GLISE VIVONS POUR LE SEIGNEUR (VPS)\n1. HISTORIQUE\nL''Ã‰glise Vivons Pour le Seigneur (VPS) est nÃ©e durant la pÃ©riode de la pandÃ©mie de la COVID-19. Ã€ cette Ã©poque, les autoritÃ©s avaient interdit les rassemblements publics, y compris les cultes dans les Ã©glises.\nFace Ã  cette situation, le Pasteur Justin Rubeshuza Buduge, accompagnÃ© du Serviteur de Dieu Innocent et de leurs Ã©pouses, a commencÃ© Ã  organiser des moments de priÃ¨re, de mÃ©ditation de la Parole de Dieu et de communion fraternelle dans un cadre familial.\nProgressivement, d''autres croyants se sont joints Ã  cette initiative, notamment Guylain Buduge, Madame Rehema, Madame Buzigire, ainsi que plusieurs autres fidÃ¨les. L''objectif Ã©tait de rechercher la prÃ©sence de Dieu Ã  travers la priÃ¨re, l''enseignement de la Parole et l''intercession.\nPar la suite, le groupe a commencÃ© Ã  organiser des temps de priÃ¨re dans diffÃ©rents lieux, notamment sur les montagnes situÃ©es vers le camp Sayo. Au cours de ces rencontres, plusieurs personnes ont tÃ©moignÃ© de guÃ©risons, de la visitation du Saint-Esprit, de dÃ©livrances et de nombreuses bÃ©nÃ©dictions.\n', NULL, NULL, NULL, 1, '2026-11-11 14:26:13');

-- --------------------------------------------------------

--
-- Structure de la table `actualites`
--

CREATE TABLE IF NOT EXISTS `actualites` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `titre` varchar(200) NOT NULL,
  `contenu` text NOT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `auteur_id` int(11) DEFAULT NULL,
  `publiee` tinyint(1) DEFAULT '1',
  `date_publication` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `auteur_id` (`auteur_id`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=5 ;

--
-- Contenu de la table `actualites`
--

INSERT INTO `actualites` (`id`, `titre`, `contenu`, `image_url`, `auteur_id`, `publiee`, `date_publication`) VALUES
(1, 'Nouvelle Collection 2024', 'Découvrez notre nouvelle gamme artisanale pour cette saison.', NULL, 1, 1, '2026-10-21 10:50:42'),
(2, 'Participation Salon', 'Nous serons présents au salon des artisans créateurs.', NULL, 1, 1, '2026-10-21 10:50:42'),
(3, 'FORMATION EN ENGINS LOURDS', 'vener voir', NULL, 1, 1, '2026-10-23 14:43:59'),
(4, 'BIENVENUS CHEZ NOUS ', 'correst', NULL, 1, 1, '2026-10-23 15:06:55');

-- --------------------------------------------------------

--
-- Structure de la table `formations`
--

CREATE TABLE IF NOT EXISTS `formations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `titre` varchar(200) NOT NULL,
  `description` text,
  `photo_principale` varchar(255) DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `date_debut` date DEFAULT NULL,
  `date_fin` date DEFAULT NULL,
  `prix` decimal(10,2) DEFAULT NULL,
  `places_disponibles` int(11) DEFAULT '0',
  `actif` tinyint(1) DEFAULT '1',
  `date_creation` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=7 ;

--
-- Contenu de la table `formations`
--

INSERT INTO `formations` (`id`, `titre`, `description`, `photo_principale`, `image_url`, `date_debut`, `date_fin`, `prix`, `places_disponibles`, `actif`, `date_creation`) VALUES
(1, 'Céramique Débutant', 'Apprenez les bases de la céramique', NULL, NULL, '2024-12-01', '2024-12-15', '250.00', 7, 0, '2026-10-21 10:50:42'),
(2, 'Ébénisterie', 'Travail du bois avancé', NULL, NULL, '2024-11-15', '2024-12-15', '450.00', 4, 0, '2026-10-21 10:50:42'),
(3, 'ENGINS LOURDS', 'Conduit des engins lourds ', NULL, NULL, '2026-10-26', '2026-10-31', '100.00', 18, 0, '2026-10-21 18:41:27'),
(4, 'ENGINS LOURDS', 'ersdtyfugi srdfghjkl', NULL, NULL, NULL, NULL, '10.00', 1, 0, '2026-10-22 12:08:48'),
(5, 'HEBERGEMENT', 'NNGFFD', 'uploads/real_1792698495.jpg', NULL, NULL, NULL, NULL, 0, 1, '2026-10-22 21:48:15'),
(6, 'HEBERGEMENT', 'L''HÃ©bergement : Concept, Typologies et Enjeux\r\nL''hÃ©bergement dÃ©signe l''action d''accueillir, d''abriter ou de stocker temporairement ou durablement des personnes, des Ã©quipements ou des donnÃ©es. Qu''il s''agisse de rÃ©pondre Ã  un besoin fondamental de logement, de faciliter les dÃ©placements touristiques ou d''assurer la prÃ©sence en ligne d''une entreprise, l''hÃ©bergement repose sur la mise Ã  disposition d''une infrastructure adaptÃ©e.\r\n\r\n1. L''HÃ©bergement Touristique et HÃ´telier\r\nDans le secteur du BTP, de l''immobilier et du tourisme, l''hÃ©bergement englobe l''ensemble des structures destinÃ©es Ã  recevoir des voyageurs et rÃ©sidents temporaires.\r\n\r\nHÃ´tellerie classique : HÃ´tels, rÃ©sidences de tourisme et motels offrant un service complet (nuitÃ©e, restauration, entretien).\r\n\r\nHÃ©bergement alternatif et collaboratif : Chambres d''hÃ´tes, gÃ®tes, locations meublÃ©es entre particuliers (type Airbnb).\r\n\r\nHÃ©bergement de plein air : Campings, Ã©colodges et structures lÃ©gÃ¨res intÃ©grÃ©es dans l''environnement.\r\n\r\n2. L''HÃ©bergement Informatique et Web\r\nEn ingÃ©nierie numÃ©rique, l''hÃ©bergement consiste Ã  mettre Ã  disposition des serveurs informatiques connectÃ©s Ã  Internet pour stocker des sites web, des applications ou des bases de donnÃ©es.\r\n\r\nHÃ©bergement MutualisÃ© : Plusieurs sites partagent les ressources d''un mÃªme serveur (solution Ã©conomique pour dÃ©buter).\r\n\r\nServeur DÃ©diÃ© / VPS : Serveur physique ou virtuel rÃ©servÃ© Ã  un seul client pour une performance et une sÃ©curitÃ© maximales.\r\n\r\nHÃ©bergement Cloud : Infrastructure distribuÃ©e sur plusieurs serveurs offrant une grande flexibilitÃ© et une haute disponibilitÃ©.\r\n\r\n3. L''HÃ©bergement Social et d''Urgence\r\nSur le plan sociÃ©tal, l''hÃ©bergement constitue un levier d''aide et de protection publique envers les populations vulnÃ©rables.', 'uploads/real_1792754935.jpg', NULL, NULL, NULL, NULL, 0, 1, '2026-10-23 13:28:55');

-- --------------------------------------------------------

--
-- Structure de la table `galerie`
--

CREATE TABLE IF NOT EXISTS `galerie` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `titre` varchar(200) NOT NULL,
  `sous_titre` varchar(255) DEFAULT NULL,
  `description` text,
  `details` text,
  `image_url` varchar(500) NOT NULL,
  `categorie` varchar(100) DEFAULT NULL,
  `ordre_affichage` int(11) DEFAULT '0',
  `actif` tinyint(1) DEFAULT '1',
  `id_utilisateur` int(11) DEFAULT NULL,
  `date_creation` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `id_utilisateur` (`id_utilisateur`),
  KEY `idx_actif` (`actif`),
  KEY `idx_ordre` (`ordre_affichage`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=10 ;

--
-- Contenu de la table `galerie`
--

INSERT INTO `galerie` (`id`, `titre`, `sous_titre`, `description`, `details`, `image_url`, `categorie`, `ordre_affichage`, `actif`, `id_utilisateur`, `date_creation`) VALUES
(1, 'Création Artisanale', NULL, 'Pièce unique en bois', NULL, 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1200', 'Bois', 1, 0, NULL, '2026-10-21 10:50:42'),
(2, 'Collection Céramique', NULL, 'Art de la table', NULL, 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1200', 'Céramique', 2, 0, NULL, '2026-10-21 10:50:42'),
(3, 'Sculpture', NULL, 'Travail traditionnel', NULL, 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1200', 'Sculpture', 3, 0, NULL, '2026-10-21 10:50:42'),
(4, 'Textile', NULL, 'Tissage main', NULL, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', 'Textile', 4, 0, NULL, '2026-10-21 10:50:42'),
(5, 'Verre Soufflé', NULL, 'Art du verre', NULL, 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1200', 'Verre', 5, 1, NULL, '2026-10-21 10:50:42'),
(6, 'MAISON MUHUNGU', 'PAPA SHABA', 'Nous avion dsfhhqdshgfhf', 'pour arriver Ã  la finissage de notre maison nous avions utliser', 'uploads/img_6ad8c769ac654.jpg', NULL, 3, 1, 1, '2026-10-21 16:08:41'),
(7, 'HEBERGEMENT', 'gggg', 'gfdffg hfrt hfrdf', 'toujours', 'uploads/gal_1792670506.jpg', NULL, 0, 1, 1, '2026-10-22 14:01:46'),
(8, 'TABLIER', 'NOS CHAMBRES', 'DNBJFBV   .KJDHFHVN KJFHJDF ', 'emmanuel jotaham! ', 'uploads/gal_1792683979.jpg', NULL, 0, 1, 1, '2026-10-22 17:46:19'),
(9, 'MAISON ENCOURS DE CONSTRUICTIONS', 'ETS JOATHAM', 'Nous sommes dans la commune d''ibanda ', ' notre produit est ;z', 'uploads/gal_1793441798.jpg', NULL, 0, 1, NULL, '2026-10-31 11:16:38');

-- --------------------------------------------------------

--
-- Structure de la table `historique_logs`
--

CREATE TABLE IF NOT EXISTS `historique_logs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_utilisateur` int(11) DEFAULT NULL,
  `action` varchar(100) NOT NULL,
  `table_concernee` varchar(100) DEFAULT NULL,
  `id_enregistrement` int(11) DEFAULT NULL,
  `details` text,
  `adresse_ip` varchar(45) DEFAULT NULL,
  `user_agent` varchar(500) DEFAULT NULL,
  `date_action` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `id_utilisateur` (`id_utilisateur`),
  KEY `idx_date` (`date_action`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=16 ;

--
-- Contenu de la table `historique_logs`
--

INSERT INTO `historique_logs` (`id`, `id_utilisateur`, `action`, `table_concernee`, `id_enregistrement`, `details`, `adresse_ip`, `user_agent`, `date_action`) VALUES
(1, 1, 'Ajout produit', 'produits', 4, 'PRODUIT', '127.0.0.1', NULL, '2026-10-21 16:31:55'),
(2, 1, 'Inscription formation', 'inscriptions_formation', 0, NULL, '127.0.0.1', NULL, '2026-10-21 16:35:17'),
(3, 1, 'Nouvelle question', 'questions', 3, 'combien vous vendez ces produits', '127.0.0.1', NULL, '2026-10-21 16:38:21'),
(4, 1, 'Ajout utilisateur', 'utilisateurs', 7, 'EMMANUEL JOATHAM (emmanueljoatham0@gmail.com)', '127.0.0.1', NULL, '2026-10-21 17:08:32'),
(5, 1, 'Ajout produit', 'produits', 5, 'MAJIWE', '127.0.0.1', NULL, '2026-10-21 18:39:07'),
(6, 1, 'Ajout formation', 'formations', 3, NULL, '127.0.0.1', NULL, '2026-10-21 18:41:27'),
(7, 7, 'Inscription formation', 'inscriptions_formation', 0, NULL, '127.0.0.1', NULL, '2026-10-21 18:48:38'),
(8, 1, 'Mouvement stock entree', 'mouvements_stock', 3, '1 Ã- MAJIWE', '127.0.0.1', NULL, '2026-10-21 20:43:39'),
(9, 1, 'Mouvement stock entree', 'mouvements_stock', 4, '1 Ã- MAJIWE', '127.0.0.1', NULL, '2026-10-21 20:43:45'),
(10, 1, 'Mouvement stock sortie', 'mouvements_stock', 5, '2 Ã- MAJIWE', '127.0.0.1', NULL, '2026-10-21 20:55:45'),
(11, 1, 'Ajout utilisateur', 'utilisateurs', 8, 'joa joatham (joatham@gmail.com)', '127.0.0.1', NULL, '2026-10-21 21:14:36'),
(12, 7, 'Inscription formation', 'inscriptions_formation', 0, NULL, '127.0.0.1', NULL, '2026-10-21 21:35:46'),
(13, 14, 'RÃ©ponse question', 'questions', 3, 'pourquoi vous voulez vendre', '127.0.0.1', NULL, '2026-10-21 21:41:32'),
(14, 1, 'Ajout produit', 'produits', 6, 'MAJIWE', '127.0.0.1', NULL, '2026-10-22 11:39:14'),
(15, 1, 'Ajout produit', 'produits', 7, 'MAJIWE', '127.0.0.1', NULL, '2026-10-22 11:39:19');

-- --------------------------------------------------------

--
-- Structure de la table `inscriptions_formation`
--

CREATE TABLE IF NOT EXISTS `inscriptions_formation` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_formation` int(11) NOT NULL,
  `id_utilisateur` int(11) NOT NULL,
  `statut` enum('en_attente','validee','refusee') DEFAULT 'en_attente',
  `date_inscription` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `id_formation` (`id_formation`),
  KEY `id_utilisateur` (`id_utilisateur`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=5 ;

--
-- Contenu de la table `inscriptions_formation`
--

INSERT INTO `inscriptions_formation` (`id`, `id_formation`, `id_utilisateur`, `statut`, `date_inscription`) VALUES
(1, 1, 1, 'en_attente', '2026-10-21 16:35:17'),
(2, 3, 7, 'en_attente', '2026-10-21 18:48:38'),
(3, 2, 7, 'en_attente', '2026-10-21 21:35:46'),
(4, 3, 1, 'en_attente', '2026-10-22 17:51:35');

-- --------------------------------------------------------

--
-- Structure de la table `mouvements_stock`
--

CREATE TABLE IF NOT EXISTS `mouvements_stock` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_produit` int(11) NOT NULL,
  `type_mouvement` enum('entree','sortie') NOT NULL,
  `quantite` int(11) NOT NULL,
  `motif` varchar(255) DEFAULT NULL,
  `id_utilisateur` int(11) DEFAULT NULL,
  `date_mouvement` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `id_produit` (`id_produit`),
  KEY `id_utilisateur` (`id_utilisateur`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=13 ;

--
-- Contenu de la table `mouvements_stock`
--

INSERT INTO `mouvements_stock` (`id`, `id_produit`, `type_mouvement`, `quantite`, `motif`, `id_utilisateur`, `date_mouvement`) VALUES
(1, 4, 'entree', 4, 'Stock initial', 1, '2026-10-21 16:31:55'),
(2, 5, 'entree', 1, 'Stock initial', 1, '2026-10-21 18:39:07'),
(3, 5, 'entree', 1, 'vente', 1, '2026-10-21 20:43:39'),
(4, 5, 'entree', 1, 'vente', 1, '2026-10-21 20:43:45'),
(5, 5, 'sortie', 2, 'vente', 1, '2026-10-21 20:55:45'),
(6, 5, 'sortie', 1, 'vente', 1, '2026-10-21 21:12:46'),
(7, 9, 'entree', 2000000, 'Stock initial', 1, '2026-10-22 11:42:33'),
(8, 10, 'entree', 2147483647, 'Stock initial', 1, '2026-10-22 11:56:06'),
(9, 11, 'entree', 20, 'Stock initial', 1, '2026-10-22 14:03:38'),
(10, 12, 'entree', 10, 'Stock initial', 1, '2026-10-22 14:20:49'),
(11, 13, 'entree', 12, 'Stock initial', 1, '2026-10-22 17:48:26'),
(12, 12, 'entree', 20, 'construction', 1, '2026-10-23 14:34:41');

-- --------------------------------------------------------

--
-- Structure de la table `parametres`
--

CREATE TABLE IF NOT EXISTS `parametres` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nom_proprietaire` varchar(150) NOT NULL,
  `texte_presentation` text,
  `image_url` varchar(255) DEFAULT NULL,
  `texte_defilant` text,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=3 ;

--
-- Contenu de la table `parametres`
--

INSERT INTO `parametres` (`id`, `nom_proprietaire`, `texte_presentation`, `image_url`, `texte_defilant`) VALUES
(1, 'Ir EMMANUEL JOATHAM', 'la prioritÃ©', 'uploads/owner_6adb6236095f1.png', 'A BUKUKAVU SUD-KIVU'),
(2, 'Propriétaire ALIEVINO', 'Bienvenue à l''atelier ALIEVINO. Passionné d''artisanat, je crée des pièces uniques.', 'https://via.placeholder.com/300x400?text=Photo', NULL);

-- --------------------------------------------------------

--
-- Structure de la table `produits`
--

CREATE TABLE IF NOT EXISTS `produits` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nom` varchar(200) NOT NULL,
  `description` text,
  `image_url` varchar(500) DEFAULT NULL,
  `prix` decimal(10,2) DEFAULT NULL,
  `stock` int(11) DEFAULT '0',
  `categorie` varchar(100) DEFAULT NULL,
  `actif` tinyint(1) DEFAULT '1',
  `date_creation` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=14 ;

--
-- Contenu de la table `produits`
--

INSERT INTO `produits` (`id`, `nom`, `description`, `image_url`, `prix`, `stock`, `categorie`, `actif`, `date_creation`) VALUES
(1, 'Vase Artisanal', 'Vase en céramique fait main', 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500', '45.00', 15, 'Céramique', 0, '2026-10-21 10:50:42'),
(2, 'Bol en Bois', 'Bol sculpté traditionnel', 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500', '32.00', 8, 'Bois', 0, '2026-10-21 10:50:42'),
(3, 'Panier Tissé', 'Panier en osier naturel', 'https://images.unsplash.com/photo-1594224457860-02d75c7d78e5?w=500', '28.00', 20, 'Vannerie', 0, '2026-10-21 10:50:42'),
(4, 'PRODUIT', 'bonne qualitÃ©', 'uploads/img_6ad8ccdb69e71.jpg', '50.00', 4, 'BLOC', 1, '2026-10-21 16:31:55'),
(5, 'MAJIWE', 'Moellon de bonne qualitÃ© pour la rÃ©alisation des gros oeuvres', NULL, '12.00', 0, 'BASALTE', 0, '2026-10-21 18:39:07'),
(6, 'MAJIWE', 'gdgdgyegfg  gdhghsgg hghsgduh', 'uploads/img_6ad9d9c253830.jpg', '12.00', 0, 'BASALTE', 1, '2026-10-22 11:39:14'),
(7, 'MAJIWE', 'gdgdgyegfg  gdhghsgg hghsgduh', 'uploads/img_6ad9d9c71ef7f.jpg', '12.00', 0, 'BASALTE', 0, '2026-10-22 11:39:19'),
(8, 'MAJIWE', 'qualitÃ©', 'uploads/prod_6ad9da4798e5d.jpg', '12.00', 0, 'BASALTE', 0, '2026-10-22 11:41:27'),
(9, 'BLOC', 'NOUS JHHGFER FFJGHJJFG SRGITYI', NULL, '5.00', 2000000, '5', 0, '2026-10-22 11:42:33'),
(10, 'LOC', 'pour vos construiction  utiliser ces blocs', NULL, '20000.00', 2147483647, '1', 0, '2026-10-22 11:56:06'),
(11, 'correct', 'hytui tyioio uyt', NULL, '20.00', 20, '1', 0, '2026-10-22 14:03:38'),
(12, 'brique', 'vdffygh ytfgjh', 'uploads/prod_1792671649.jpg', '0.40', 30, '1', 1, '2026-10-22 14:20:49'),
(13, 'BETON', 'rt ytreyzr urteuy kohnghkjjg hdhkjfhk ', 'uploads/prod_1792684106.jpg', '5.00', 12, '2', 1, '2026-10-22 17:48:26');

-- --------------------------------------------------------

--
-- Structure de la table `questions`
--

CREATE TABLE IF NOT EXISTS `questions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_produit` int(11) DEFAULT NULL,
  `id_utilisateur` int(11) DEFAULT NULL,
  `question` text NOT NULL,
  `reponse` text,
  `id_repondeur` int(11) DEFAULT NULL,
  `statut` enum('en_attente','repondue') DEFAULT 'en_attente',
  `date_question` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `date_reponse` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `id_produit` (`id_produit`),
  KEY `id_utilisateur` (`id_utilisateur`),
  KEY `id_repondeur` (`id_repondeur`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=4 ;

--
-- Contenu de la table `questions`
--

INSERT INTO `questions` (`id`, `id_produit`, `id_utilisateur`, `question`, `reponse`, `id_repondeur`, `statut`, `date_question`, `date_reponse`) VALUES
(1, 1, 4, 'Est-ce résistant au four ?', NULL, NULL, 'en_attente', '2026-10-21 10:50:45', NULL),
(2, 2, 4, 'Quel type de bois utilisez-vous ?', NULL, NULL, 'en_attente', '2026-10-21 10:50:45', NULL),
(3, 1, 1, 'combien vous vendez ces produits', 'pourquoi vous voulez vendre', 14, 'repondue', '2026-10-21 16:38:20', '2026-10-21 21:41:32');

-- --------------------------------------------------------

--
-- Structure de la table `realisations_photos`
--

CREATE TABLE IF NOT EXISTS `realisations_photos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_realisation` int(11) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `id_realisation` (`id_realisation`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=7 ;

--
-- Contenu de la table `realisations_photos`
--

INSERT INTO `realisations_photos` (`id`, `id_realisation`, `image_url`) VALUES
(1, 5, 'uploads/real_gal_1792698495_0.jpg'),
(2, 5, 'uploads/real_gal_1792698495_1.jpg'),
(3, 6, 'uploads/real_gal_1792754935_0.jpg'),
(4, 6, 'uploads/real_gal_1792754935_1.jpg'),
(5, 6, 'uploads/real_gal_1792754936_2.jpg'),
(6, 6, 'uploads/real_gal_1792754936_3.jpg');

-- --------------------------------------------------------

--
-- Structure de la table `utilisateurs`
--

CREATE TABLE IF NOT EXISTS `utilisateurs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nom` varchar(100) NOT NULL,
  `prenom` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `mot_de_passe` varchar(255) NOT NULL,
  `telephone` varchar(20) DEFAULT NULL,
  `role` enum('admin','direction_technique','commercial','visiteur') NOT NULL DEFAULT 'visiteur',
  `avatar` varchar(255) DEFAULT NULL,
  `actif` tinyint(1) DEFAULT '1',
  `derniere_connexion` datetime DEFAULT NULL,
  `date_creation` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `date_modification` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `idx_role` (`role`),
  KEY `idx_email` (`email`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=15 ;

--
-- Contenu de la table `utilisateurs`
--

INSERT INTO `utilisateurs` (`id`, `nom`, `prenom`, `email`, `mot_de_passe`, `telephone`, `role`, `avatar`, `actif`, `derniere_connexion`, `date_creation`, `date_modification`) VALUES
(1, 'ALIEVINO', 'Admin', 'admin@alievino.com', 'Admin@2024', NULL, 'admin', NULL, 1, NULL, '2026-10-21 10:50:42', NULL),
(2, 'Directeur', 'Technique', 'tech@alievino.com', '$2y$10$e0NRV2qzXDx1zvKY5tGZKecXnHHZXlNT0nZP9hj4ZOQ8M1l9EkVHq', NULL, 'direction_technique', NULL, 1, NULL, '2026-10-21 10:50:42', NULL),
(3, 'Responsable', 'Commercial', 'commerce@alievino.com', '$2y$10$e0NRV2qzXDx1zvKY5tGZKecXnHHZXlNT0nZP9hj4ZOQ8M1l9EkVHq', NULL, 'commercial', NULL, 1, NULL, '2026-10-21 10:50:42', NULL),
(4, 'Visiteur', 'Demo', 'visiteur@alievino.com', '$2y$10$e0NRV2qzXDx1zvKY5tGZKecXnHHZXlNT0nZP9hj4ZOQ8M1l9EkVHq', NULL, 'visiteur', NULL, 1, NULL, '2026-10-21 10:50:42', NULL),
(7, 'JOATHAM', 'EMMANUEL', 'emmanueljoatham0@gmail.com', '765432emman.', '0995809432', 'visiteur', NULL, 1, NULL, '2026-10-21 17:08:32', NULL),
(8, 'joatham', 'joa', 'joatham@gmail.com', '123456', '852978839', 'commercial', NULL, 1, NULL, '2026-10-21 21:14:35', NULL),
(12, 'joatham', 'namegabe', 'nam@gmail.com', '123456', '0995809432', 'admin', NULL, 1, NULL, '2026-10-21 21:33:55', NULL),
(13, 'SOL', 'SOL', 'sol@gmai.com', '      ', '0995809432', 'direction_technique', NULL, 1, NULL, '2026-10-21 21:37:20', NULL),
(14, 'emm', 'na', 'emman@gmail.com', '000000', '0998525855', 'direction_technique', NULL, 1, NULL, '2026-10-21 21:40:27', NULL);

--
-- Contraintes pour les tables exportées
--

--
-- Contraintes pour la table `actualites`
--
ALTER TABLE `actualites`
  ADD CONSTRAINT `actualites_ibfk_1` FOREIGN KEY (`auteur_id`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `galerie`
--
ALTER TABLE `galerie`
  ADD CONSTRAINT `galerie_ibfk_1` FOREIGN KEY (`id_utilisateur`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `historique_logs`
--
ALTER TABLE `historique_logs`
  ADD CONSTRAINT `historique_logs_ibfk_1` FOREIGN KEY (`id_utilisateur`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `inscriptions_formation`
--
ALTER TABLE `inscriptions_formation`
  ADD CONSTRAINT `inscriptions_formation_ibfk_1` FOREIGN KEY (`id_formation`) REFERENCES `formations` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `inscriptions_formation_ibfk_2` FOREIGN KEY (`id_utilisateur`) REFERENCES `utilisateurs` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `mouvements_stock`
--
ALTER TABLE `mouvements_stock`
  ADD CONSTRAINT `mouvements_stock_ibfk_1` FOREIGN KEY (`id_produit`) REFERENCES `produits` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `mouvements_stock_ibfk_2` FOREIGN KEY (`id_utilisateur`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `questions`
--
ALTER TABLE `questions`
  ADD CONSTRAINT `questions_ibfk_1` FOREIGN KEY (`id_produit`) REFERENCES `produits` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `questions_ibfk_2` FOREIGN KEY (`id_utilisateur`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `questions_ibfk_3` FOREIGN KEY (`id_repondeur`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `realisations_photos`
--
ALTER TABLE `realisations_photos`
  ADD CONSTRAINT `realisations_photos_ibfk_1` FOREIGN KEY (`id_realisation`) REFERENCES `formations` (`id`) ON DELETE CASCADE;
