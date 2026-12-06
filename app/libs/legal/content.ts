// Text of the legal notice and privacy policy, per language.
//
// Inline syntax inside strings:
//   {key}         a value from LEGAL / CONTACT / HOST (see LegalRichText);
//                 a null LEGAL value shows as a "[TO COMPLETE]" marker
//   [text](href)  a link; hrefs starting with "/" are localised internal links
//
// A line with `when: key` is left out when LEGAL[key] is false (not applicable);
// a line with `unless: key` is shown only when LEGAL[key] is false.
import type { LegalKey } from "~/libs/constant/legal";

export type LegalLine =
  | string
  | { text: string; when: LegalKey }
  | { text: string; unless: LegalKey };
export type LegalBlock = LegalLine | { list: LegalLine[] };
export interface LegalSection {
  title: string;
  blocks: LegalBlock[];
  when?: LegalKey;
}
export interface LegalDoc {
  title: string;
  intro?: string;
  sections: LegalSection[];
}

export type LegalLocale = "en" | "fr";

/** Labels used in the "[TO COMPLETE: …]" markers. */
export const GAP_LABELS: Record<LegalLocale, Record<LegalKey, string>> = {
  en: {
    publisherName: "registered business name",
    tradeName: "trading name",
    legalForm: "legal form",
    shareCapital: "share capital",
    siret: "SIRET number",
    registration: "business register entry",
    vatNumber: "VAT number",
    publicationDirector: "publication director",
    mediator: "consumer mediator",
  },
  fr: {
    publisherName: "dénomination ou nom de l'entreprise",
    tradeName: "nom commercial",
    legalForm: "forme juridique",
    shareCapital: "capital social",
    siret: "numéro SIRET",
    registration: "immatriculation",
    vatNumber: "numéro de TVA",
    publicationDirector: "directeur de la publication",
    mediator: "médiateur de la consommation",
  },
};

export const LEGAL_NOTICE: Record<LegalLocale, LegalDoc> = {
  en: {
    title: "Legal notice",
    intro:
      "This page gives the information that French law (article 1-1 of the LCEN, law no. 2004-575 of 21 June 2004) requires every professional website to publish.",
    sections: [
      {
        title: "Website publisher",
        blocks: [
          "This website, autourdumondeconsult.com, is published by:",
          {
            list: [
              "{publisherName}",
              { text: "Trading as: {tradeName}", when: "tradeName" },
              "Legal form: {legalForm}",
              { text: "Share capital: {shareCapital}", when: "shareCapital" },
              "Registered address: {address}",
              "SIRET: {siret}",
              { text: "Registration: {registration}", when: "registration" },
              { text: "VAT number: {vatNumber}", when: "vatNumber" },
              {
                text: "VAT: not applicable, article 293 B of the French Tax Code (CGI)",
                unless: "vatNumber",
              },
              "Phone: {phone}",
              "Email: {email}",
            ],
          },
        ],
      },
      {
        title: "Publication director",
        blocks: ["{publicationDirector}, who can be reached at {email}."],
      },
      {
        title: "Hosting",
        blocks: [
          "The website is hosted by:",
          {
            list: [
              "{hostName}",
              "{hostAddress}",
              "Phone: {hostPhone}",
              "Website: [netlify.com]({hostWebsite})",
            ],
          },
        ],
      },
      {
        title: "General information only",
        blocks: [
          "The information on this website is general. It describes our services and does not replace advice on your own situation. Visa and immigration rules change often, and decisions are always made by the relevant authorities.",
        ],
      },
      {
        title: "Intellectual property",
        blocks: [
          "The texts, logo, layout and other content of this website belong to the publisher unless stated otherwise. You may not copy, reproduce or reuse them, in whole or in part, without our written permission. Photos and icons from third parties remain the property of their owners.",
        ],
      },
      {
        title: "Personal data",
        blocks: [
          "How we handle the information you send us is explained in our [privacy policy](/privacy).",
        ],
      },
      {
        title: "Consumer mediation",
        when: "mediator",
        blocks: [
          "If you are a consumer and a dispute with us cannot be settled directly, you can refer it free of charge to the following consumer mediator (French Consumer Code, articles L.612-1 and following): {mediator}.",
        ],
      },
    ],
  },
  fr: {
    title: "Mentions légales",
    intro:
      "Cette page présente les informations que tout site professionnel doit publier en application de l'article 1-1 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN).",
    sections: [
      {
        title: "Éditeur du site",
        blocks: [
          "Le site autourdumondeconsult.com est édité par :",
          {
            list: [
              "{publisherName}",
              { text: "Exerçant sous le nom : {tradeName}", when: "tradeName" },
              "Forme juridique : {legalForm}",
              { text: "Capital social : {shareCapital}", when: "shareCapital" },
              "Adresse : {address}",
              "SIRET : {siret}",
              { text: "Immatriculation : {registration}", when: "registration" },
              { text: "N° de TVA intracommunautaire : {vatNumber}", when: "vatNumber" },
              { text: "TVA non applicable, article 293 B du CGI", unless: "vatNumber" },
              "Téléphone : {phone}",
              "E-mail : {email}",
            ],
          },
        ],
      },
      {
        title: "Directeur de la publication",
        blocks: ["{publicationDirector}, joignable à l'adresse {email}."],
      },
      {
        title: "Hébergement",
        blocks: [
          "Le site est hébergé par :",
          {
            list: [
              "{hostName}",
              "{hostAddress}",
              "Téléphone : {hostPhone}",
              "Site web : [netlify.com]({hostWebsite})",
            ],
          },
        ],
      },
      {
        title: "Informations générales",
        blocks: [
          "Les informations de ce site sont générales. Elles présentent nos services et ne remplacent pas un conseil adapté à votre situation. Les règles en matière de visas et d'immigration évoluent souvent, et les décisions relèvent toujours des autorités compétentes.",
        ],
      },
      {
        title: "Propriété intellectuelle",
        blocks: [
          "Sauf mention contraire, les textes, le logo, la mise en page et les autres contenus de ce site appartiennent à l'éditeur. Toute copie, reproduction ou réutilisation, totale ou partielle, est interdite sans notre autorisation écrite. Les photos et icônes provenant de tiers restent la propriété de leurs auteurs.",
        ],
      },
      {
        title: "Données personnelles",
        blocks: [
          "Le traitement des informations que vous nous transmettez est décrit dans notre [politique de confidentialité](/privacy).",
        ],
      },
      {
        title: "Médiation de la consommation",
        when: "mediator",
        blocks: [
          "Si vous êtes consommateur et qu'un litige avec nous n'a pas pu être réglé à l'amiable, vous pouvez saisir gratuitement le médiateur de la consommation suivant (articles L.612-1 et suivants du Code de la consommation) : {mediator}.",
        ],
      },
    ],
  },
};

export const PRIVACY_POLICY: Record<LegalLocale, LegalDoc> = {
  en: {
    title: "Privacy policy",
    intro:
      "This policy explains what personal data we collect through this website, why, how long we keep it and what your rights are under the GDPR and French data protection law.",
    sections: [
      {
        title: "Who is responsible for your data",
        blocks: [
          "The data controller is {publisherName}, {address}. For any question about your data, write to {email}.",
        ],
      },
      {
        title: "What we collect",
        blocks: [
          {
            list: [
              "Contact form: your name, email address, phone number (optional), the service you are interested in and your message.",
              "Email, phone or WhatsApp: whatever you choose to send us when you contact us directly.",
              "Technical data: your IP address, used for a few minutes to protect the contact form from abuse, and the standard connection logs kept by our host.",
            ],
          },
          "Please do not send passport scans, identity documents, health information or other sensitive documents through the contact form. If we need documents to work on your file, we will tell you how to send them.",
        ],
      },
      {
        title: "Why we use it, and on what legal basis",
        blocks: [
          {
            list: [
              "To answer your enquiry and, if you wish, prepare a quote: steps taken at your request before a possible contract (GDPR article 6(1)(b)).",
              "To protect the contact form from spam and abuse, and to keep the website secure: our legitimate interest (GDPR article 6(1)(f)).",
            ],
          },
          "We do not sell your data, use it for advertising, or add you to a mailing list.",
        ],
      },
      {
        title: "Who receives it",
        blocks: [
          "Your messages are read only by our team. To run the website we use the following service providers, who process data on our behalf:",
          {
            list: [
              "Netlify, Inc. (United States): hosts the website and processes the contact form.",
              "Resend (Plus Five Five, Inc., United States): delivers contact form messages to our inbox.",
              "Google (Gmail): provides the mailbox where your enquiries and emails arrive.",
            ],
          },
          "These providers are based in the United States. Transfers rely on the EU–US Data Privacy Framework where the provider is certified, or on the European Commission's standard contractual clauses.",
        ],
      },
      {
        title: "How long we keep it",
        blocks: [
          {
            list: [
              "Enquiries that do not lead to a contract: up to 3 years after our last contact with you.",
              "If you become a client: for the length of our work together, then as long as the law requires (for example, 10 years for accounting records).",
              "IP address for form protection: up to 10 minutes, in memory only.",
              "Email delivery logs at Resend: up to 30 days.",
            ],
          },
        ],
      },
      {
        title: "Cookies",
        blocks: [
          "This website sets one cookie, i18n_redirected, which remembers your language (English or French) for up to one year. It is needed for the site to work as you expect, so it does not require your consent. We use no analytics, advertising or tracking cookies.",
          "The map in the contact section only loads if you click “Show map”. Google may then set its own cookies. Links to WhatsApp, Instagram and Google Maps take you to those services, which apply their own privacy policies.",
        ],
      },
      {
        title: "Your rights",
        blocks: [
          "You can ask to access, correct or delete your data, to restrict or object to its use, and to receive it in a portable format. You can also give instructions on what happens to your data after your death. Write to {email}; we answer within one month.",
          "If you think we have not respected your rights, you can complain to the CNIL, 3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, or online at [cnil.fr](https://www.cnil.fr/en/complaints).",
        ],
      },
      {
        title: "Changes",
        blocks: [
          "We may update this policy when our services or providers change. The date at the top of the page shows the latest version.",
        ],
      },
    ],
  },
  fr: {
    title: "Politique de confidentialité",
    intro:
      "Cette politique explique quelles données personnelles nous recueillons via ce site, pourquoi, combien de temps nous les conservons et quels sont vos droits au titre du RGPD et de la loi Informatique et Libertés.",
    sections: [
      {
        title: "Responsable du traitement",
        blocks: [
          "Le responsable du traitement est {publisherName}, {address}. Pour toute question sur vos données, écrivez à {email}.",
        ],
      },
      {
        title: "Données recueillies",
        blocks: [
          {
            list: [
              "Formulaire de contact : votre nom, votre adresse e-mail, votre numéro de téléphone (facultatif), le service qui vous intéresse et votre message.",
              "E-mail, téléphone ou WhatsApp : ce que vous choisissez de nous envoyer lorsque vous nous contactez directement.",
              "Données techniques : votre adresse IP, utilisée quelques minutes pour protéger le formulaire contre les abus, et les journaux de connexion habituels conservés par notre hébergeur.",
            ],
          },
          "Merci de ne pas envoyer de copie de passeport, de pièce d'identité, d'information médicale ou d'autre document sensible via le formulaire. Si nous avons besoin de documents pour traiter votre dossier, nous vous indiquerons comment nous les transmettre.",
        ],
      },
      {
        title: "Finalités et bases légales",
        blocks: [
          {
            list: [
              "Répondre à votre demande et, si vous le souhaitez, établir un devis : mesures précontractuelles prises à votre demande (article 6.1.b du RGPD).",
              "Protéger le formulaire contre le spam et les abus, et assurer la sécurité du site : notre intérêt légitime (article 6.1.f du RGPD).",
            ],
          },
          "Nous ne vendons pas vos données, ne les utilisons pas à des fins publicitaires et ne vous inscrivons à aucune liste de diffusion.",
        ],
      },
      {
        title: "Destinataires",
        blocks: [
          "Vos messages sont lus uniquement par notre équipe. Pour faire fonctionner le site, nous faisons appel aux prestataires suivants, qui traitent des données pour notre compte :",
          {
            list: [
              "Netlify, Inc. (États-Unis) : héberge le site et traite le formulaire de contact.",
              "Resend (Plus Five Five, Inc., États-Unis) : achemine les messages du formulaire vers notre boîte de réception.",
              "Google (Gmail) : fournit la messagerie où arrivent vos demandes et vos e-mails.",
            ],
          },
          "Ces prestataires sont établis aux États-Unis. Les transferts reposent sur le cadre de protection des données UE–États-Unis (Data Privacy Framework) lorsque le prestataire y est certifié, ou sur les clauses contractuelles types de la Commission européenne.",
        ],
      },
      {
        title: "Durées de conservation",
        blocks: [
          {
            list: [
              "Demandes sans suite : jusqu'à 3 ans après notre dernier échange.",
              "Si vous devenez client : pendant toute la durée de notre collaboration, puis pendant les durées imposées par la loi (par exemple 10 ans pour les pièces comptables).",
              "Adresse IP pour la protection du formulaire : jusqu'à 10 minutes, en mémoire uniquement.",
              "Journaux d'envoi des e-mails chez Resend : jusqu'à 30 jours.",
            ],
          },
        ],
      },
      {
        title: "Cookies",
        blocks: [
          "Ce site dépose un seul cookie, i18n_redirected, qui mémorise votre langue (anglais ou français) pendant un an au maximum. Il est nécessaire au bon fonctionnement du site et ne requiert donc pas votre consentement. Nous n'utilisons aucun cookie de mesure d'audience, de publicité ou de suivi.",
          "La carte de la section contact ne se charge que si vous cliquez sur « Afficher la carte ». Google peut alors déposer ses propres cookies. Les liens vers WhatsApp, Instagram et Google Maps vous dirigent vers ces services, qui appliquent leur propre politique de confidentialité.",
        ],
      },
      {
        title: "Vos droits",
        blocks: [
          "Vous pouvez demander l'accès à vos données, leur rectification ou leur effacement, la limitation de leur traitement, vous y opposer et en obtenir la portabilité. Vous pouvez aussi définir des directives sur le sort de vos données après votre décès. Écrivez à {email} ; nous répondons dans un délai d'un mois.",
          "Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, ou en ligne sur [cnil.fr](https://www.cnil.fr/fr/plaintes).",
        ],
      },
      {
        title: "Modifications",
        blocks: [
          "Nous pouvons mettre à jour cette politique lorsque nos services ou nos prestataires changent. La date en haut de page indique la dernière version.",
        ],
      },
    ],
  },
};
