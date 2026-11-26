import { BRAND_CONFIG } from '../../../config/brandConfig';

/**
 * Generates and triggers download of a standardized vCard (.vcf)
 * formatted for instant import into iOS Contacts, Google Contacts, and Android devices.
 */
export function downloadGarudaVCard(): void {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${BRAND_CONFIG.brandName} (${BRAND_CONFIG.baseHubs})`,
    `N:Travels;Garuda;;;`,
    `ORG:${BRAND_CONFIG.brandName};Charter & Tours`,
    `TITLE:VIP Tour Coach Concierge`,
    `TEL;TYPE=CELL,VOICE,PREF:${BRAND_CONFIG.conciergePhone}`,
    `TEL;TYPE=WORK,VOICE:${BRAND_CONFIG.conciergePhone}`,
    `ADR;TYPE=WORK:;;${BRAND_CONFIG.baseHubs};Tamil Nadu;;India`,
    `NOTE:${BRAND_CONFIG.vehicleClass} (${BRAND_CONFIG.registrationNumber}). Luxury 23-passenger push-back seating coach with full overhead & rear luggage bays. South India Tourist Charters.`,
    `URL:https://garudatravels.in`,
    'END:VCARD',
  ].join('\r\n');

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.setAttribute('download', 'Garuda_Travels_Namakkal.vcf');
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
