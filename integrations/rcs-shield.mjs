// RCS Shield documentation. Describes the bot as verified on 4 December 2026:
// simulation mode, security alerts in the private control channel, message
// deletion and timeouts disabled. Update this file if the mode changes.
export const shield = {
  updated: "2026-12-04",
  operator: "Raiju Cloud System",
  contact: "contact@raijucloudsystem.com",
  en: {
    serviceSummary: "Anti-spam and anti-raid monitoring for the RCS Discord server.",
    serviceStatus: "Private · Simulation mode",
    factPurposeValue: "Spam and raid monitoring, security alerts",
    factAccessValue: "RCS server only",
    serviceBody: [
      "RCS Shield watches for message bursts, excessive mentions and certain raid patterns on the RCS Discord server, and alerts moderators to sensitive changes such as new administrator permissions, added bots or deleted channels.",
      "It currently runs in simulation mode: it counts what it would have done and posts alerts in a private moderation channel, but it does not delete messages or time out members.",
      "Detection relies on activity metadata, not on the text of messages. No AI API, no database, no third-party moderation service.",
    ],
    terms: {
      title: "Terms of use",
      intro:
        "These terms describe RCS Shield as it currently operates. They do not replace Discord’s rules or the rules of the RCS server.",
      sections: [
        {
          title: "Service and operator",
          paragraphs: [
            "RCS Shield is an independent Discord application operated by Raiju Cloud System (RCS). Contact: contact@raijucloudsystem.com. It is not operated by Discord.",
          ],
        },
        {
          title: "Private application",
          paragraphs: [
            "RCS Shield is not a public bot. It operates only on the Discord server configured by RCS and ignores other servers and direct messages. Installation is not offered to third parties.",
          ],
        },
        {
          title: "Current operation: simulation and alerts",
          paragraphs: [
            "The bot analyses activity metadata (time, identifiers, channel, number of mentions, member arrivals and permission changes) to detect message bursts, excessive mentions and raid patterns. It does not use message text to decide.",
            "In the current simulation mode, it counts the decisions it would have taken and posts security alerts in a private moderation channel, without notifying the people concerned. It takes no automatic action on messages or members.",
            "The /shield status and /shield help commands are restricted to the server owner, administrators and explicitly authorised roles, in the moderation channel only. Their replies are visible only to the person who used them.",
          ],
        },
        {
          title: "Moderation actions: not active",
          paragraphs: [
            "Message deletion and timeouts are disabled. If RCS enables them in the future, the bot could delete a message recognised as abusive and apply a two-minute timeout to a member who persists. It does not ban, kick, change roles or delete message history.",
            "Enabling these actions would require a separate decision by RCS, and these terms and the privacy policy would be updated before they take effect.",
          ],
        },
        {
          title: "Acceptable use",
          paragraphs: [
            "Follow the server rules and Discord’s rules. Do not try to bypass, overload or misuse the bot, use its commands without authorisation, or deliberately trigger false alerts. Report problems or misuse to contact@raijucloudsystem.com.",
          ],
        },
        {
          title: "Limits and availability",
          paragraphs: [
            "RCS Shield is not a universal protection. It does not block members from joining or prevent a first message from appearing, does not judge the meaning of messages, links or files, ignores other bots and webhooks, and only sees the channels Discord gives it access to.",
            "RCS does not guarantee continuous availability. Outages, Discord API limits or overload may reduce protection. Moderation decisions remain the responsibility of the server’s team. This statement does not limit users’ mandatory legal rights.",
          ],
        },
        {
          title: "Changes",
          paragraphs: [
            "RCS may change, suspend or stop RCS Shield and update these terms. The date at the top of this page shows the latest version.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy policy",
      intro:
        "This page describes what RCS Shield reads, keeps and passes on, and how this static integrations portal handles visits.",
      sections: [
        {
          title: "Operator and purposes",
          paragraphs: [
            "Raiju Cloud System (RCS) runs RCS Shield. Privacy contact: contact@raijucloudsystem.com. Data is used to detect message bursts, excessive mentions and raid patterns, to alert moderators to sensitive server changes and to check who may use the bot’s commands.",
          ],
        },
        {
          title: "What the bot reads",
          paragraphs: [
            "From messages in the channels it can access, the bot uses only metadata: message identifier, author identifier, channel, time, number of mentions and whether the author is a bot or webhook.",
            "It also uses member arrivals (identifier, join date, whether the account is a bot and its sensitive permissions), role and permission changes, channel and role deletions, the channel where webhooks changed and, for /shield commands, the user’s identifier, roles and permissions.",
            "RCS Shield does not request Discord’s privileged Message Content or Presence intents and does not use message text, files, links, images or profiles. If Discord exceptionally delivers message content, the application reduces the event to the metadata above before processing it. It does not read past messages, download the full member list, access audit logs, read direct messages or listen to voice channels.",
          ],
        },
        {
          title: "What is kept in memory",
          paragraphs: [
            "Detection uses temporary counters held only in process memory: recent activity per author and recent message identifiers. An author’s state is removed after at most ten minutes without new activity from that author; detection and deduplication windows are shorter. These counters are size-limited, purged automatically and erased whenever the bot restarts.",
            "The Discord.Net library keeps technical information about the server, channels and roles in memory to stay connected. Its message cache is disabled. There is no database, conversation archive, member history or sanctions file.",
          ],
        },
        {
          title: "Technical logs",
          paragraphs: [
            "The RCS server records the service’s system logs: start and stop events, errors as fixed codes and aggregated counters. The service is designed so that these logs contain no message text, token or list of authors.",
            "No fixed retention period is configured for these logs: they are removed by rotation according to available disk space.",
          ],
        },
        {
          title: "Alerts kept in Discord",
          paragraphs: [
            "Security alerts are posted in a private moderation channel, visible to the people allowed in that channel, with mentions disabled. They cover sensitive permissions added to a role, a promoted member, an added bot, changed webhooks, deleted channels or roles, a surge of arrivals and an account posting in many channels within seconds.",
            "An alert may name the account, role or channel concerned. Alerts are ordinary Discord messages: they remain in Discord, under Discord’s rules and the channel’s permissions, until they are deleted there. Restarting or removing the bot does not delete them.",
          ],
        },
        {
          title: "Recipients and no AI",
          paragraphs: [
            "The bot communicates only with Discord. It uses no artificial intelligence API, analytics API, telemetry or third-party moderation service. RCS does not sell this data or use it for advertising, profiling or model training. Discord’s privacy policy is available at https://discord.com/privacy.",
            "The bot runs on a server administered by RCS. People authorised by RCS may access the server for operation and support.",
          ],
        },
        {
          title: "This static portal",
          paragraphs: [
            "This portal adds no cookies, forms, tracking scripts or application database.",
            "Cloudflare provides hosting and may process technical connection metadata, such as IP addresses and request information, to deliver and protect the website. Its privacy policy is available at https://www.cloudflare.com/privacypolicy/.",
          ],
        },
        {
          title: "Questions and requests",
          paragraphs: [
            "For questions or requests about your data, write to contact@raijucloudsystem.com. Do not send passwords or tokens. Requests about alerts or messages hosted on Discord may also require action by the server’s administrators or the use of Discord’s tools.",
          ],
        },
      ],
    },
  },
  fr: {
    serviceSummary: "Surveillance anti-spam et anti-raid pour le serveur Discord de RCS.",
    serviceStatus: "Privé · Mode simulation",
    factPurposeValue: "Surveillance du spam et des raids, alertes de sécurité",
    factAccessValue: "Serveur RCS uniquement",
    serviceBody: [
      "RCS Shield repère les rafales de messages, les mentions excessives et certains comportements de raid sur le serveur Discord de RCS, et signale aux modérateurs des changements sensibles comme de nouvelles permissions d’administration, l’ajout d’un bot ou la suppression d’un salon.",
      "Il fonctionne actuellement en mode simulation : il compte ce qu’il aurait fait et publie des alertes dans un salon privé de modération, mais il ne supprime aucun message et n’exclut aucun membre.",
      "La détection repose sur des métadonnées d’activité, pas sur le texte des messages. Aucune API d’IA, aucune base de données, aucun service de modération tiers.",
    ],
    terms: {
      title: "Conditions d’utilisation",
      intro:
        "Ces conditions décrivent RCS Shield tel qu’il fonctionne actuellement. Elles ne remplacent ni les règles de Discord ni celles du serveur RCS.",
      sections: [
        {
          title: "Service et responsable",
          paragraphs: [
            "RCS Shield est une application Discord indépendante exploitée par Raiju Cloud System (RCS). Contact : contact@raijucloudsystem.com. Elle n’est pas éditée par Discord.",
          ],
        },
        {
          title: "Application privée",
          paragraphs: [
            "RCS Shield n’est pas un bot public. Il fonctionne uniquement sur le serveur Discord configuré par RCS et ignore les autres serveurs et les messages privés. Son installation n’est pas proposée à des tiers.",
          ],
        },
        {
          title: "Fonctionnement actuel : simulation et alertes",
          paragraphs: [
            "Le bot analyse des métadonnées d’activité (heure, identifiants, salon, nombre de mentions, arrivées de membres et changements de permissions) pour repérer les rafales de messages, les mentions excessives et les comportements de raid. Il n’utilise pas le texte des messages pour décider.",
            "En mode simulation, il compte les décisions qu’il aurait prises et publie des alertes de sécurité dans un salon privé de modération, sans notifier les personnes concernées. Il n’applique aucune action automatique aux messages ni aux membres.",
            "Les commandes /shield status et /shield help sont réservées au propriétaire du serveur, aux administrateurs et aux rôles explicitement autorisés, dans le seul salon de modération. Leurs réponses ne sont visibles que par la personne qui les utilise.",
          ],
        },
        {
          title: "Actions de modération : non actives",
          paragraphs: [
            "La suppression de messages et les exclusions temporaires sont désactivées. Si RCS les active un jour, le bot pourra supprimer un message reconnu comme abusif et appliquer une exclusion temporaire de deux minutes à un membre qui insiste. Il ne bannit pas, n’expulse pas, ne modifie pas les rôles et ne supprime pas d’historique.",
            "Leur activation nécessiterait une décision distincte de RCS, et ces conditions ainsi que la politique de confidentialité seraient mises à jour avant leur entrée en vigueur.",
          ],
        },
        {
          title: "Utilisation acceptable",
          paragraphs: [
            "Respectez les règles du serveur et celles de Discord. Ne cherchez pas à contourner, saturer ou détourner le bot, à utiliser ses commandes sans autorisation ou à provoquer volontairement de fausses alertes. Signalez les problèmes ou abus à contact@raijucloudsystem.com.",
          ],
        },
        {
          title: "Limites et disponibilité",
          paragraphs: [
            "RCS Shield n’est pas une protection universelle. Il n’empêche ni l’arrivée de membres ni la parution d’un premier message, ne juge pas le sens des messages, des liens ou des fichiers, ignore les autres bots et les webhooks, et ne voit que les salons auxquels Discord lui donne accès.",
            "RCS ne garantit pas une disponibilité permanente. Une interruption, une limite de l’API Discord ou une saturation peut réduire la protection. Les décisions de modération restent de la responsabilité de l’équipe du serveur. Cette précision ne limite pas les droits impératifs des utilisateurs.",
          ],
        },
        {
          title: "Modifications",
          paragraphs: [
            "RCS peut modifier, suspendre ou arrêter RCS Shield et mettre à jour ces conditions. La date en haut de cette page indique la dernière version.",
          ],
        },
      ],
    },
    privacy: {
      title: "Politique de confidentialité",
      intro:
        "Cette page décrit ce que RCS Shield lit, conserve et transmet, et la manière dont ce portail statique d’intégrations traite les visites.",
      sections: [
        {
          title: "Responsable et finalités",
          paragraphs: [
            "Raiju Cloud System (RCS) exploite RCS Shield. Contact confidentialité : contact@raijucloudsystem.com. Les données servent à repérer les rafales de messages, les mentions excessives et les comportements de raid, à alerter les modérateurs de changements sensibles du serveur et à vérifier qui peut utiliser les commandes du bot.",
          ],
        },
        {
          title: "Ce que le bot lit",
          paragraphs: [
            "Dans les messages des salons auxquels il a accès, le bot n’utilise que des métadonnées : identifiant du message, identifiant de l’auteur, salon, heure, nombre de mentions et indication bot ou webhook.",
            "Il utilise aussi les arrivées de membres (identifiant, date d’arrivée, indication bot et permissions sensibles), les changements de rôles et de permissions, les suppressions de salons et de rôles, le salon dont les webhooks ont changé et, pour les commandes /shield, l’identifiant, les rôles et les permissions de la personne.",
            "RCS Shield ne demande pas les intentions privilégiées Message Content et Presence de Discord et n’utilise ni le texte, ni les fichiers, ni les liens, ni les images, ni les profils. Si Discord lui transmet exceptionnellement un contenu, l’application réduit l’événement aux métadonnées ci-dessus avant tout traitement. Le bot ne lit pas les anciens messages, ne télécharge pas la liste complète des membres, n’accède pas aux journaux d’audit, ne lit pas les messages privés et n’écoute pas les salons vocaux.",
          ],
        },
        {
          title: "Ce qui est conservé en mémoire",
          paragraphs: [
            "La détection utilise des compteurs temporaires conservés uniquement dans la mémoire du processus : activité récente par auteur et identifiants de messages récents. L’état d’un auteur est supprimé au plus tard dix minutes après sa dernière activité ; les fenêtres de détection et de dédoublonnage sont plus courtes. Ces compteurs sont limités en taille, purgés automatiquement et effacés à chaque redémarrage du bot.",
            "La bibliothèque Discord.Net garde en mémoire des informations techniques sur le serveur, les salons et les rôles pour maintenir la connexion. Son cache de messages est désactivé. Il n’y a ni base de données, ni archive des conversations, ni historique des membres, ni fichier de sanctions.",
          ],
        },
        {
          title: "Journaux techniques",
          paragraphs: [
            "Le serveur de RCS enregistre les journaux système du service : démarrages, arrêts, erreurs sous forme de codes fixes et compteurs agrégés. Le service est conçu pour que ces journaux ne contiennent ni texte de message, ni jeton, ni liste d’auteurs.",
            "Aucune durée de conservation fixe n’est configurée pour ces journaux : ils sont supprimés par rotation selon l’espace disque disponible.",
          ],
        },
        {
          title: "Alertes conservées dans Discord",
          paragraphs: [
            "Les alertes de sécurité sont publiées dans un salon privé de modération, visibles par les personnes autorisées dans ce salon, sans notification. Elles portent sur les permissions sensibles ajoutées à un rôle, un membre promu, un bot ajouté, des webhooks modifiés, des salons ou rôles supprimés, un afflux d’arrivées et un compte publiant dans de nombreux salons en quelques secondes.",
            "Une alerte peut nommer le compte, le rôle ou le salon concerné. Les alertes sont des messages Discord ordinaires : elles restent dans Discord, selon les règles de Discord et les permissions du salon, jusqu’à leur suppression. Redémarrer ou retirer le bot ne les supprime pas.",
          ],
        },
        {
          title: "Destinataires et absence d’IA",
          paragraphs: [
            "Le bot communique uniquement avec Discord. Il n’utilise aucune API d’intelligence artificielle ou d’analyse, aucune télémétrie et aucun service de modération tiers. RCS ne vend pas ces données et ne les utilise ni pour la publicité, ni pour le profilage, ni pour l’entraînement de modèles. La politique de confidentialité de Discord est disponible sur https://discord.com/privacy.",
            "Le bot fonctionne sur un serveur administré par RCS. Les personnes habilitées par RCS peuvent accéder à ce serveur pour l’exploitation et le support.",
          ],
        },
        {
          title: "Ce portail statique",
          paragraphs: [
            "Ce portail n’ajoute ni cookies, ni formulaires, ni scripts de suivi, ni base de données applicative.",
            "Cloudflare assure l’hébergement et peut traiter des métadonnées techniques de connexion, comme les adresses IP et les informations des requêtes, pour distribuer et protéger le site. Sa politique de confidentialité est disponible sur https://www.cloudflare.com/privacypolicy/.",
          ],
        },
        {
          title: "Questions et demandes",
          paragraphs: [
            "Pour toute question ou demande concernant vos données, écrivez à contact@raijucloudsystem.com. N’envoyez aucun mot de passe ni jeton. Une demande concernant des alertes ou des messages hébergés par Discord peut également nécessiter l’intervention des administrateurs du serveur ou l’utilisation des outils de Discord.",
          ],
        },
      ],
    },
  },
};
