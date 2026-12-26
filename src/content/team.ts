import type { Locale } from "@/content/i18n";
import type { TeamMember } from "@/types/team";

export const teamCopy = {
  fr: {
    metadataTitle: "Équipe RCS | Raiju Cloud System",
    metadataDescription:
      "Les personnes, rôles et compétences qui composent Raiju Cloud System.",
    eyebrow: "RCS // TEAM DIRECTORY",
    title: "Une équipe identifiable. Des rôles explicites.",
    lead: "RCS documente les personnes qui contribuent réellement à la structure, leurs responsabilités, leurs domaines de travail et leurs certifications.",
    back: "RETOUR À LA PRÉSENTATION",
    principlesTitle: "Principes d’équipe",
    principles: [
      "Identité publique vérifiable",
      "Rôle et périmètre explicites",
      "Compétences documentées",
      "Aucune équipe fictive",
    ],
    directoryEyebrow: "01 // DIRECTORY",
    directoryTitle: "Membres de RCS",
    directoryLead:
      "Découvrez les personnes qui contribuent à RCS et leurs domaines de travail. Cette page évolue avec les contributions réelles.",
    specialties: "DOMAINES",
    certifications: "CERTIFICATIONS",
    showCertifications: "AFFICHER",
    hideCertifications: "REPLIER",
    issued: "ÉMISE",
    credential: "IDENTIFIANT",
    noCertifications: "Aucune certification renseignée.",
    type: {
      direction: "DIRECTION",
      member: "MEMBRE",
      collaborator: "COLLABORATION",
    },
    adminEyebrow: "02 // ADMINISTRATION",
    adminTitle: "Ajouter un membre",
    adminLead:
      "Accès réservé. Le formulaire applique la même structure de données à chaque nouveau membre.",
  },
  en: {
    metadataTitle: "RCS Team | Raiju Cloud System",
    metadataDescription:
      "The people, roles and capabilities behind Raiju Cloud System.",
    eyebrow: "RCS // TEAM DIRECTORY",
    title: "Identifiable people. Explicit roles.",
    lead: "RCS documents the people who genuinely contribute to the structure, their responsibilities, fields of work and certifications.",
    back: "BACK TO PRESENTATION",
    principlesTitle: "Team principles",
    principles: [
      "Verifiable public identity",
      "Explicit role and scope",
      "Documented capabilities",
      "No fictional team",
    ],
    directoryEyebrow: "01 // DIRECTORY",
    directoryTitle: "RCS members",
    directoryLead:
      "Meet the people contributing to RCS and their fields of work. This page evolves with real contributions.",
    specialties: "FIELDS",
    certifications: "CERTIFICATIONS",
    showCertifications: "SHOW",
    hideCertifications: "COLLAPSE",
    issued: "ISSUED",
    credential: "CREDENTIAL",
    noCertifications: "No certification listed.",
    type: {
      direction: "DIRECTION",
      member: "MEMBER",
      collaborator: "COLLABORATION",
    },
    adminEyebrow: "02 // ADMINISTRATION",
    adminTitle: "Add a member",
    adminLead:
      "Restricted access. The form applies the same data structure to every new member.",
  },
  nl: {
    metadataTitle: "RCS-team | Raiju Cloud System",
    metadataDescription:
      "De personen, rollen en vaardigheden achter Raiju Cloud System.",
    eyebrow: "RCS // TEAM DIRECTORY",
    title: "Identificeerbare mensen. Duidelijke rollen.",
    lead: "RCS documenteert de personen die werkelijk bijdragen aan de structuur, hun verantwoordelijkheden, werkgebieden en certificeringen.",
    back: "TERUG NAAR PRESENTATIE",
    principlesTitle: "Teamprincipes",
    principles: [
      "Verifieerbare publieke identiteit",
      "Duidelijke rol en reikwijdte",
      "Gedocumenteerde vaardigheden",
      "Geen fictief team",
    ],
    directoryEyebrow: "01 // DIRECTORY",
    directoryTitle: "RCS-leden",
    directoryLead:
      "Ontdek de mensen die bijdragen aan RCS en hun werkgebieden. Deze pagina evolueert met echte bijdragen.",
    specialties: "DOMEINEN",
    certifications: "CERTIFICERINGEN",
    showCertifications: "TONEN",
    hideCertifications: "INKLAPPEN",
    issued: "UITGEGEVEN",
    credential: "REFERENTIE",
    noCertifications: "Geen certificering vermeld.",
    type: {
      direction: "DIRECTIE",
      member: "LID",
      collaborator: "SAMENWERKING",
    },
    adminEyebrow: "02 // BEHEER",
    adminTitle: "Een lid toevoegen",
    adminLead:
      "Beperkte toegang. Het formulier past dezelfde gegevensstructuur toe op elk nieuw lid.",
  },
} as const;

export const founder: TeamMember = {
  id: "RCS-TM-001",
  name: "Hugues Henrotte",
  orcid: "https://orcid.org/0009-0009-7729-6552",
  type: "direction",
  translations: {
    fr: {
      role: "Fondateur & Directeur des systèmes",
      bio: "Fondateur de Raiju Cloud System. Son travail porte sur le développement web, Linux, les environnements serveur, l’automatisation et l’orchestration IA supervisée.",
    },
    en: {
      role: "Founder & Systems Director",
      bio: "Founder of Raiju Cloud System. His work focuses on web development, Linux, server environments, automation and supervised AI orchestration.",
    },
    nl: {
      role: "Oprichter & Systems Director",
      bio: "Oprichter van Raiju Cloud System. Zijn werk richt zich op webontwikkeling, Linux, serveromgevingen, automatisering en begeleide AI-orchestration.",
    },
  },
  specialties: [
    "WEB SYSTEMS",
    "LINUX",
    "INFRASTRUCTURE",
    "AUTOMATION",
    "AI ORCHESTRATION",
  ],
  certifications: [
    {
      provider: "Hugging Face × Gradio",
      title:
        "NeurIPS 2026 × ML Intern Repro Hackathon — Certificate of participation",
      issued: "2026-12",
      credentialId: "NR26-7PZT-ZFSK",
      credentialUrl:
        "https://huggingface.co/datasets/ysharma/neurips26-certificates/resolve/main/certificates/NR26-7PZT-ZFSK.png",
    },
    {
      provider: "Hugging Face",
      title: "Hugging Face Agents Course",
      issued: "2026-11",
      credentialId: "RaijuCloudSystem",
      credentialUrl:
        "https://huggingface.co/datasets/agents-course/final-certificates/resolve/main/certificates/RaijuCloudSystem/2026-11-19.png",
    },
    {
      provider: "Hugging Face",
      title: "Fundamentals of Agents",
      issued: "2026-11",
      credentialId: "RaijuCloudSystem",
      credentialUrl:
        "https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/RaijuCloudSystem/2026-11-16.png",
    },
    {
      provider: "IBM",
      title: "Build an AI Agent",
      issued: "2026-09",
      credentialId: "CREDLY-3dfee891-aad9-4890-856d-d7c1472b7a4e",
    },
    {
      provider: "Amazon Web Services (AWS)",
      title: "AWS Knowledge: Cloud Essentials - Training Badge",
      issued: "2026-08",
    },
    {
      provider: "Microsoft",
      title:
        "Microsoft Applied Skills : Migrer des charges de travail SQL Server vers Azure SQL Database",
      issued: "2026-08",
      credentialId: "FF1896B698E90600",
    },
    {
      provider: "Microsoft",
      title:
        "Microsoft Applied Skills : Créer un agent dans Microsoft Copilot Studio",
      issued: "2026-08",
      credentialId: "8DDAC1CBF710F1DE",
    },
    {
      provider: "Google",
      title: "Create a Secure Data Lake on Cloud Storage Skill Badge",
      issued: "2026-04",
    },
    {
      provider: "Google",
      title: "Cloud Architecture: Design, Implement, and Manage Skill Badge",
      issued: "2026-04",
    },
    {
      provider: "Google",
      title:
        "Migrate MySQL data to Cloud SQL using Database Migration Service Skill Badge",
      issued: "2026-04",
    },
    {
      provider: "Google",
      title: "The Basics of Google Cloud Compute Skill Badge",
      issued: "2026-03",
    },
  ],
};

export const jacobMatthews: TeamMember = {
  id: "RCS-TM-002",
  name: "Jacob Matthews",
  type: "member",
  translations: {
    fr: {
      role: "Membre — Cybersécurité & investigation numérique",
      bio: "Étudiant en cybersécurité au Coleg Gwent et compétiteur WorldSkills, Jacob développe une expérience pratique en investigation numérique, réponse aux incidents, OSINT, virtualisation et infrastructure auto-hébergée. Son homelab Proxmox VE lui sert à expérimenter avec les réseaux, les serveurs, les outils de sécurité et les systèmes d’IA locaux.",
    },
    en: {
      role: "Member — Cybersecurity & Digital Forensics",
      bio: "A Cyber Security student at Coleg Gwent and WorldSkills competitor, Jacob develops hands-on experience in digital forensics, incident response, OSINT, virtualisation and self-hosted infrastructure. He uses his Proxmox VE homelab to experiment with networking, servers, security tooling and local AI systems.",
    },
    nl: {
      role: "Lid — Cyberbeveiliging & digitale forensiek",
      bio: "Als student cyberbeveiliging aan Coleg Gwent en WorldSkills-deelnemer bouwt Jacob praktijkervaring op in digitale forensiek, incidentrespons, OSINT, virtualisatie en zelfgehoste infrastructuur. In zijn Proxmox VE-homelab experimenteert hij met netwerken, servers, beveiligingstools en lokale AI-systemen.",
    },
  },
  specialties: [
    "CYBERSECURITY",
    "DIGITAL FORENSICS",
    "INCIDENT RESPONSE",
    "OSINT",
    "HOMELAB INFRASTRUCTURE",
  ],
  certifications: [
    {
      provider: "CyberFirst",
      title: "CyberFirst Advanced course",
      issued: "2026-07",
    },
    {
      provider: "WorldSkills",
      title: "Regional Finalist — WorldSkills Cyber Security Competition",
      issued: "2026-04",
    },
  ],
};

export const malikaKayo: TeamMember = {
  id: "RCS-TM-003",
  name: "Malika Kayo",
  type: "member",
  translations: {
    fr: {
      role: "Membre · Cybersécurité",
      bio: "Malika rejoint Raiju Cloud System en tant que membre de l’équipe cybersécurité.",
    },
    en: {
      role: "Member · Cybersecurity",
      bio: "Malika joins Raiju Cloud System as a member of the cybersecurity team.",
    },
    nl: {
      role: "Lid · Cyberbeveiliging",
      bio: "Malika sluit zich aan bij Raiju Cloud System als lid van het cyberbeveiligingsteam.",
    },
  },
  specialties: ["CYBERSECURITY"],
  certifications: [],
};

export const officialTeamMembers: TeamMember[] = [
  founder,
  jacobMatthews,
  malikaKayo,
];

export function localizedMember(member: TeamMember, locale: Locale) {
  return { ...member, ...member.translations[locale] };
}
