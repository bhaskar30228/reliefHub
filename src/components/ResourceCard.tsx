import { Resource } from '../lib/types';

interface ResourceCardProps {
  resource: Resource;
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  const getStatusColor = (status: Resource['status']) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Available': return 'bg-blue-100 text-blue-800';
      case 'Full': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md border-l-4 border-green-500 hover:shadow-lg transition-shadow">
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(resource.status)}`}>
            {resource.status}
          </span>
          <span className="text-xs text-gray-500">{resource.type}</span>
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-1">{resource.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{resource.location}</p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
            Capacity: {resource.capacity}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-600">Contact: {resource.contact}</span>
          <button className="text-xs bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition-colors">
            Contact
          </button>
        </div>
      </div>
    </div>
  );
}