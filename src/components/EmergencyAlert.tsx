import { EmergencyAlert as EmergencyAlertType } from '../lib/types';

interface EmergencyAlertProps {
  alert: EmergencyAlertType;
}

export default function EmergencyAlert({ alert }: EmergencyAlertProps) {
  const getSeverityColor = (severity: EmergencyAlertType['severity']) => {
    switch (severity) {
      case 'Critical': return 'bg-red-100 border-red-400 text-red-800';
      case 'High': return 'bg-orange-100 border-orange-400 text-orange-800';
      case 'Medium': return 'bg-yellow-100 border-yellow-400 text-yellow-800';
      default: return 'bg-blue-100 border-blue-400 text-blue-800';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours === 1) return '1 hour ago';
    return `${diffInHours} hours ago`;
  };

  return (
    <div className={`border-l-4 px-4 py-2 rounded ${getSeverityColor(alert.severity)}`}>
      <div className="flex items-center justify-between">
        <div>
          <span className="font-semibold">{alert.type}</span>
          <span className="mx-2">•</span>
          <span>{alert.location}</span>
        </div>
        <span className="text-sm opacity-75">{formatTime(alert.timestamp)}</span>
      </div>
      <p className="text-sm mt-1">{alert.message}</p>
    </div>
  );
}