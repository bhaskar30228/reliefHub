import { HelpRequest } from '../lib/types';
import { Clock, Users, MapPin } from 'lucide-react';

interface RequestCardProps {
  request: HelpRequest;
}

export default function RequestCard({ request }: RequestCardProps) {
  const getUrgencyColor = (urgency: HelpRequest['urgency']) => {
    switch (urgency) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const getStatusColor = (status?: HelpRequest['status']) => {
    switch (status) {
      case 'In Progress': return 'border-l-orange-500 bg-gradient-to-r from-orange-50 to-white';
      case 'Resolved': return 'border-l-green-500 bg-gradient-to-r from-green-50 to-white';
      default: return 'border-l-red-500 bg-gradient-to-r from-red-50 to-white';
    }
  };

  const getStatusIcon = (status?: HelpRequest['status']) => {
    switch (status) {
      case 'In Progress': return '🔄';
      case 'Resolved': return '✅';
      default: return '⏳';
    }
  };

  return (
    <div className={`border-l-4 rounded-lg p-4 hover-lift ${getStatusColor(request.status)}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getUrgencyColor(request.urgency)}`}>
            {request.urgency}
          </span>
          {request.status && (
            <span className="flex items-center gap-1 text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
              {getStatusIcon(request.status)} {request.status}
            </span>
          )}
        </div>
        <span className="flex items-center gap-1 text-xs text-gray-500">
          <Clock className="w-3 h-3" />
          {request.timestamp}
        </span>
      </div>
      
      <h3 className="font-semibold text-gray-900 mb-2 text-lg">{request.type} Assistance</h3>
      
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
        <MapPin className="w-4 h-4" />
        {request.location}
      </div>
      
      <p className="text-sm text-gray-700 mb-3 line-clamp-2">{request.description}</p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
            {request.category}
          </span>
          {request.peopleAffected && (
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {request.peopleAffected} people
            </span>
          )}
        </div>
        <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-blue-600 hover:to-purple-700 transition-all">
          Respond
        </button>
      </div>
    </div>
  );
}