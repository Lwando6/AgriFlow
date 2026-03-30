import { Reading } from './mockData';

export function exportCSV(readings: Reading[]) {
  const headers = ['ID', 'Timestamp', 'Temperature (°C)', 'Alert Triggered', 'Alert Type'];
  const rows = readings.map(r => [
    r.id,
    r.timestamp,
    r.temperature,
    r.alert_triggered ? 'Yes' : 'No',
    r.alert_type || ''
  ]);
  
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `agriflow-readings-${Date.now()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
