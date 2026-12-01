export type DirectoryResource = {
  label: string;
  detail: string;
  href: string;
  kind: "official" | "document" | "portal" | "news";
};

export type DirectoryUpdate = {
  date: string;
  title: string;
  detail: string;
  href: string;
};

export type DirectoryTopic = {
  id: string;
  number: string;
  title: string;
  status: string;
  summary: string;
  structure: string[];
  structureNote: string;
  updates: DirectoryUpdate[];
  newsletterNote: string;
  resources: DirectoryResource[];
  sources: string[];
};

const nisStructure = "https://immigration.gov.ng/nis-structure/";
const nisNews = "https://immigration.gov.ng/category/news/";

export const nisTopics: DirectoryTopic[] = [
  {
    id: "passport",
    number: "01",
    title: "Passport and Other Travel Documents",
    status: "Official NIS Directorate",
    summary:
      "The NIS structure names the Passport and Other Travel Documents Directorate. The domestic portal supports fresh applications, renewals or re-issues, and data corrections. Applicants generally complete the process online and attend their selected NIS office for biometric capture.",
    structure: [
      "NIS lists this Directorate in its published organisational structure.",
      "The public passport portal supports applications and application-status tasks.",
      "NIS also publishes information about the ECOWAS Travel Certificate.",
    ],
    structureNote:
      "The NIS structure page and management profile give inconsistent descriptions of the Directorate head’s rank/title. Its structure page also contains an internal division-count inconsistency. This directory does not state a head’s title or division count as settled.",
    updates: [
      {
        date: "29 Sep 2025",
        title: "NIS addresses technical challenges on the contactless passport application system",
        detail:
          "NIS reported challenges for some diaspora applicants and said remedial work was underway. This dated release does not confirm the system’s current status.",
        href: "https://immigration.gov.ng/nis-addresses-technical-challenges-on-contactless-passport-application-system/",
      },
      {
        date: "28 Aug 2025",
        title: "NIS announces an upward review of standard passport fees",
        detail:
          "NIS said revised domestic fees took effect on 1 September 2025. Check the current official portal before paying; fees may change.",
        href: "https://immigration.gov.ng/nigeria-immigration-service-announces-upward-review-of-nigerian-standard-passport-fees/",
      },
    ],
    newsletterNote:
      "No Directorate-specific newsletter or news archive was verified. The link below is the central NIS news archive, not a Directorate-only feed.",
    resources: [
      { label: "NIS passport information", detail: "Official passport types and application guidance.", href: "https://immigration.gov.ng/passports/", kind: "official" },
      { label: "Domestic passport application portal", detail: "Official online application and status portal.", href: "https://passport.immigration.gov.ng/", kind: "portal" },
      { label: "Renewal of passport", detail: "NIS Information Centre guidance.", href: "https://immigration.gov.ng/info-center/renewal-of-passport/", kind: "official" },
      { label: "Replacement of a lost passport", detail: "NIS Information Centre guidance.", href: "https://immigration.gov.ng/info-center/how-to-apply-for-the-replacement-of-lost-passport/", kind: "official" },
      { label: "NIS Service Level Agreement — April 2026", detail: "Published service targets and requirements; verify current terms with NIS.", href: "https://immigration.gov.ng/wp-content/uploads/2026/04/SERVICE-LEVEL-AGREEMENT-2026_.pdf", kind: "document" },
      { label: "ECOWAS Travel Certificate", detail: "NIS information on this regional travel document.", href: "https://immigration.gov.ng/ecowas-travel-certificate/", kind: "official" },
      { label: "Central NIS news archive", detail: "Service-wide news, not a Directorate-specific newsletter.", href: nisNews, kind: "news" },
    ],
    sources: [nisStructure, "https://immigration.gov.ng/passports/", "https://passport.immigration.gov.ng/", "https://immigration.gov.ng/wp-content/uploads/2026/04/SERVICE-LEVEL-AGREEMENT-2026_.pdf"],
  },
  {
    id: "visa",
    number: "02",
    title: "Visa and Residency",
    status: "Official NIS Directorate",
    summary:
      "The NIS organisational structure lists the Visa and Residency Directorate and names Visa, State Coordination / Export Processing Zone (EPZ), and Residency as divisions. NIS publishes class-based visa guidance and online e-Visa and e-CERPAC resources.",
    structure: [
      "Visa",
      "State Coordination / Export Processing Zone (EPZ)",
      "Residency",
    ],
    structureNote:
      "These division names are transcribed from the NIS structure page. No separate Directorate service counter was confirmed. Do not treat the general NIS headquarters address as a dedicated Visa and Residency office.",
    updates: [
      {
        date: "NIS news item",
        title: "Sensitization workshop on implementation of Nigeria Visa Policy 2025",
        detail:
          "NIS reported a workshop for retired officers and Free Trade Zone operators, with sessions covering topics including e-Visa, Regular Visa, e-CERPAC, e-TWP, Landing/Exit Card, and Amnesty.",
        href: "https://immigration.gov.ng/nis-organizes-sensitization-workshop-on-implementation-of-nigeria-visa-policy-2025-for-retired-officers-and-free-trade-zone-operators/",
      },
    ],
    newsletterNote:
      "No Directorate-specific newsletter was confirmed. The NIS News and Press Release archives are Service-wide sources.",
    resources: [
      { label: "NIS visa classes", detail: "Official category information; requirements vary by class.", href: "https://immigration.gov.ng/nigerian-visa/", kind: "official" },
      { label: "NIS Information Centre", detail: "Official visa and immigration guidance pages.", href: "https://immigration.gov.ng/info-center/", kind: "official" },
      { label: "Nigeria e-Visa portal", detail: "Official online application portal.", href: "https://evisa.immigration.gov.ng/", kind: "portal" },
      { label: "NIS e-CERPAC information", detail: "Official residence-permit information; follow class-specific instructions.", href: "https://immigration.gov.ng/e-cerpac-combined-expatriate-residence-permit-and-aliens-card/", kind: "official" },
      { label: "e-CERPAC application portal", detail: "Official online portal.", href: "https://cerpac.immigration.gov.ng/lobby", kind: "portal" },
      { label: "NIS Service Level Agreement — April 2026", detail: "Published service guidance; verify current requirements with NIS.", href: "https://immigration.gov.ng/wp-content/uploads/2026/04/SERVICE-LEVEL-AGREEMENT-2026_.pdf", kind: "document" },
      { label: "Central NIS news archive", detail: "Service-wide news, not a Directorate-only newsletter.", href: nisNews, kind: "news" },
      { label: "Central NIS press-release archive", detail: "Service-wide press releases.", href: "https://immigration.gov.ng/category/press-release/", kind: "news" },
    ],
    sources: [nisStructure, "https://immigration.gov.ng/nigerian-visa/", "https://immigration.gov.ng/info-center/", "https://evisa.immigration.gov.ng/"],
  },
  {
    id: "border",
    number: "03",
    title: "Border Management",
    status: "Official NIS Directorate",
    summary:
      "The NIS organisational structure lists the Border Management Directorate. Its divisional areas cover land posts and patrols, airports and aerial patrols, seaports and marine patrols, and Border Services.",
    structure: [
      "Land Control Post and Land Patrol",
      "Airport Control and Aerial Patrol",
      "Seaport Control and Marine Patrol",
      "Border Services",
    ],
    structureNote:
      "These areas are listed on the NIS structure page. A separate public directory of border posts or Directorate service counter was not verified. The available National Border Management Strategy is for 2019–2023 and is historical, not a current strategy.",
    updates: [
      {
        date: "NIS news item",
        title: "NIS trains 87 personnel on the Border Control and Immigration Management System",
        detail:
          "NIS reported completion of a specialized BCIMS training programme at Service Headquarters in Abuja. The accessible article text does not state the event date.",
        href: "https://immigration.gov.ng/nigeria-immigration-service-advances-technology-driven-border-management-trains-87-personnel-on-border-control-and-immigration-management-system-bcims/",
      },
      {
        date: "13 Nov 2025",
        title: "NIS and IOM deepen strategic collaboration on border governance and migration management",
        detail:
          "NIS reported a strategic engagement meeting in Lagos. This is a Service-wide update, not a Directorate newsletter.",
        href: "https://immigration.gov.ng/nis-and-iom-deepen-strategic-collaboration-on-border-governance-migration-management/",
      },
    ],
    newsletterNote:
      "No Directorate-specific newsletter was located. The NIS Border-tag page is a general tag archive, not a dedicated Directorate feed; use the central News archive for Service-wide updates.",
    resources: [
      { label: "NIS organisational structure", detail: "Official Directorate and divisional-area listing.", href: nisStructure, kind: "official" },
      { label: "NIS Vision and Mission", detail: "Official Service mission includes border security and migration management.", href: "https://immigration.gov.ng/vision-and-mission/", kind: "official" },
      { label: "National Border Management Strategy 2019–2023", detail: "Historical NIS-hosted strategy; not presented as current policy.", href: "https://immigration.gov.ng/wp-content/uploads/2026/03/NIS-NATIONAL-BORDER-MANAGEMENT-STRATEGY-2019-2023.pdf", kind: "document" },
      { label: "Central NIS news archive", detail: "Service-wide news, not a Directorate-only newsletter.", href: nisNews, kind: "news" },
      { label: "NIS Border-tag archive", detail: "General tag page; includes content not specific to this Directorate.", href: "https://immigration.gov.ng/tag/border/", kind: "news" },
    ],
    sources: [nisStructure, "https://immigration.gov.ng/vision-and-mission/", "https://immigration.gov.ng/wp-content/uploads/2026/03/NIS-NATIONAL-BORDER-MANAGEMENT-STRATEGY-2019-2023.pdf"],
  },
  {
    id: "migration",
    number: "04",
    title: "Migration",
    status: "Official NIS Directorate",
    summary:
      "The NIS organisational structure lists the Migration Directorate and identifies Regular Migration and Irregular Migration as its divisions. NIS’s general mandate includes migration management, but the sources reviewed do not establish a separate public-facing service counter for this Directorate.",
    structure: ["Regular Migration", "Irregular Migration"],
    structureNote:
      "Division names are shown as listed by NIS. Service-wide NIS duties should not be presented as Directorate-only functions, and the general NIS contact channel is not a verified Migration Directorate helpdesk.",
    updates: [
      {
        date: "20 Dec 2025",
        title: "NIS flags off 2025 Anti-Smuggling of Migrants Week",
        detail:
          "NIS reported that the Migration Directorate conducted the sensitization week at Service Headquarters in Abuja, including public awareness activities.",
        href: "https://immigration.gov.ng/nigeria-immigration-service-flags-off-2025-anti-smuggling-of-migrants-week/",
      },
      {
        date: "13 Sep 2026",
        title: "NIS participates in a sub-forum on migration management cooperation in China",
        detail:
          "NIS reported participation in an international migration-management forum. This is a Service-wide news item.",
        href: "https://immigration.gov.ng/nis-participates-in-sub-forum-on-migration-management-cooperation-in-china/",
      },
    ],
    newsletterNote:
      "No Migration Directorate-specific newsletter was located. The NIS News archive is a central Service-wide feed.",
    resources: [
      { label: "NIS organisational structure", detail: "Official Directorate and division listing.", href: nisStructure, kind: "official" },
      { label: "National Migration Policy 2015", detail: "Policy document hosted on the NIS website; published as Nigeria’s 2015 policy.", href: "https://immigration.gov.ng/wp-content/uploads/2026/03/national_migration_policy_2015.pdf", kind: "document" },
      { label: "NIS core mandate", detail: "Service-wide mandate; not a Directorate-specific procedure guide.", href: "https://immigration.gov.ng/our-core-mandate/", kind: "official" },
      { label: "NIS history", detail: "Service history including the Migration Directorate’s introduction.", href: "https://immigration.gov.ng/nis-history/", kind: "official" },
      { label: "NIS general contact page", detail: "Service-wide contact details, not a Directorate helpdesk.", href: "https://immigration.gov.ng/contact-us/", kind: "official" },
      { label: "Central NIS news archive", detail: "Service-wide news, not a Directorate-only newsletter.", href: nisNews, kind: "news" },
    ],
    sources: [nisStructure, "https://immigration.gov.ng/our-core-mandate/", "https://immigration.gov.ng/wp-content/uploads/2026/03/national_migration_policy_2015.pdf"],
  },
  {
    id: "investigation",
    number: "05",
    title: "Investigation and Compliance",
    status: "Official NIS Directorate",
    summary:
      "The NIS structure lists an Investigation and Compliance Directorate. Its structure page and the official organogram show different division labels; this directory preserves that discrepancy rather than guessing which list is current.",
    structure: [
      "NIS structure page: Investigation; Intelligence / Surveillance; Compliance.",
      "NIS organogram: Investigation; Compliance; Inspectorate.",
    ],
    structureNote:
      "The official sources reviewed do not reconcile the different division lists or establish a Directorate-specific public service process. General NIS mandate information is Service-wide, not proof of this Directorate’s detailed functions.",
    updates: [
      {
        date: "11 Oct 2024",
        title: "NIS news item mentions an Investigation and Compliance officer at a Service-wide event",
        detail:
          "The article reports that an officer represented the Comptroller General during an International Customer Week / SERVICOM event. This is a passing mention, not a Directorate operational update.",
        href: "https://immigration.gov.ng/comptroller-general-nis-receives-excellence-in-leadership-award-decorated-servicom-champion/",
      },
    ],
    newsletterNote:
      "No Directorate-specific newsletter or operational news item was identified. Link the central NIS News archive only as a Service-wide source.",
    resources: [
      { label: "NIS organisational structure", detail: "Official Directorate listing; its division list differs from the organogram.", href: nisStructure, kind: "official" },
      { label: "NIS organogram", detail: "Official organisational chart; division labels differ from the structure page.", href: "https://immigration.gov.ng/wp-content/uploads/2026/04/NIS-Organogram-v2.pdf", kind: "document" },
      { label: "NIS core mandate", detail: "Service-wide mandate; not a Directorate procedure or contact guide.", href: "https://immigration.gov.ng/our-core-mandate/", kind: "official" },
      { label: "NIS Service Level Agreement — April 2026", detail: "Service-wide customer/service information.", href: "https://immigration.gov.ng/wp-content/uploads/2026/04/SERVICE-LEVEL-AGREEMENT-2026_.pdf", kind: "document" },
      { label: "Central NIS news archive", detail: "Service-wide news, not a Directorate-only newsletter.", href: nisNews, kind: "news" },
    ],
    sources: [nisStructure, "https://immigration.gov.ng/wp-content/uploads/2026/04/NIS-Organogram-v2.pdf", "https://immigration.gov.ng/our-core-mandate/"],
  },
];
