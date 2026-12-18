// Instellingen van de collega-app. Vul deze vijf waarden in na de aanmelding bij Microsoft (zie LEESMIJ.md).
window.VB_CONFIG = {
  // Microsoft Entra → App-registratie → Overzicht → "Map-id (tenant)"
  tenantId: '838cdb31-5139-4edf-aabb-baeea3e2fc10',
  // Microsoft Entra → App-registratie → Overzicht → "Toepassings-id (client)"
  clientId: 'f3f8b926-6646-486c-82c7-458cbf829920',
  // Het adres van de SharePoint-site, in twee delen.
  // Voorbeeld: https://vanbeets.sharepoint.com/sites/collega-app
  siteHost: 'vanbeets.sharepoint.com',
  sitePath: '/sites/Collega-app',
  // Wie het Beheer-menu ziet (agenda bijwerken, rapportages kopiëren). Werk-e-mailadressen, kleine letters.
  beheerders: ['pepijn@vanbeets.nl', 'andre@vanbeets.nl'],
  // Wie oude rapportages mag opruimen (wist ze definitief uit SharePoint). Alleen beheerders uit de lijst hierboven.
  opruimers: ['pepijn@vanbeets.nl']
};
