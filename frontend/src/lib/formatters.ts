export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatKM(km: number | undefined | null): string {
  if (km === undefined || km === null) return '---';
  return `${new Intl.NumberFormat('en-IN').format(km)} KM`;
}

function toDDMMYYYY(d: Date): string {
  if (isNaN(d.getTime())) return '';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  return toDDMMYYYY(new Date(dateStr));
}

export function formatDateTime(dateStr: string): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '';
  return `${toDDMMYYYY(d)}, ${d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;
}

export function formatLocalizedDate(date: Date | string, _lang: 'en' | 'ta' = 'en'): string {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  return toDDMMYYYY(d);
}

export function formatLocalizedDateTime(date: Date | string, lang: 'en' | 'ta' = 'en'): string {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  if (isNaN(d.getTime())) return '';
  return `${toDDMMYYYY(d)}, ${d.toLocaleTimeString(lang === 'ta' ? 'ta-IN' : 'en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;
}

export function triggerDriverHaptic(pattern: number[] = [40]): void {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore vibration error on unsupported platforms
    }
  }
}
