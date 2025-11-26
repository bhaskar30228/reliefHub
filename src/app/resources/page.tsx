'use client';

import { useState, useMemo, ReactNode } from 'react';

// --- SELF-CONTAINED SVG ICONS ---
type IconProps = {
  size?: number;
  className?: string;
  children: ReactNode;
};

const Icon = ({ size = 16, className = "", children }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

type SimpleIconProps = Omit<IconProps, "children">;

const Search = (props: SimpleIconProps) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Icon>
);
const Plus = (props: SimpleIconProps) => (
  <Icon {...props}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </Icon>
);
const Download = (props: SimpleIconProps) => (
  <Icon {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </Icon>
);
const MapPin = (props: SimpleIconProps) => (
  <Icon {...props}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);

const X = (props: SimpleIconProps) => (
  <Icon {...props}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </Icon>
);
const Building = (props: SimpleIconProps) => (
  <Icon {...props}>
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
    <line x1="8" y1="6" x2="8.01" y2="6" />
    <line x1="12" y1="6" x2="12.01" y2="6" />
    <line x1="16" y1="6" x2="16.01" y2="6" />
    <line x1="8" y1="10" x2="8.01" y2="10" />
    <line x1="12" y1="10" x2="12.01" y2="10" />
    <line x1="16" y1="10" x2="16.01" y2="10" />
    <line x1="8" y1="14" x2="8.01" y2="14" />
    <line x1="12" y1="14" x2="12.01" y2="14" />
    <line x1="16" y1="14" x2="16.01" y2="14" />
  </Icon>
);

// --- MOCK DATA & TYPES ---
const mockData = {
  resources: [
    {
      id: "res1",
      name: "City Hospital",
      type: "Medical",
      location: "123 Health St, Delhi",
      status: "Available",
      capacity: 50,
      currentLoad: 35,
      contact: "555-0101",
    },
    {
      id: "res2",
      name: "Community Shelter",
      type: "Shelter",
      location: "456 Safe Ave, Delhi",
      status: "Full",
      capacity: 100,
      currentLoad: 100,
      contact: "555-0102",
    },
    {
      id: "res3",
      name: "Relief Food Truck",
      type: "Food",
      location: "Connaught Place, Delhi",
      status: "Active",
      capacity: 200,
      currentLoad: 120,
      contact: "555-0103",
    },
    {
      id: "res4",
      name: "Rapid Rescue Team",
      type: "Rescue",
      location: "Sector 29, Gurgaon",
      status: "Available",
      capacity: 10,
      currentLoad: 2,
      contact: "555-0104",
    },
    {
      id: "res5",
      name: "South Delhi Medical Camp",
      type: "Medical",
      location: "Hauz Khas Village, Delhi",
      status: "Active",
      capacity: 30,
      currentLoad: 15,
      contact: "555-0105",
    },
    {
      id: "res6",
      name: "Govt. School Shelter",
      type: "Shelter",
      location: "Karol Bagh, Delhi",
      status: "Available",
      capacity: 150,
      currentLoad: 70,
      contact: "555-0106",
    },
  ],
};

export type Resource = (typeof mockData.resources)[0];

// --- MAIN PAGE COMPONENT ---
export default function ResourcesPage() {
  const [resources] = useState<Resource[]>(mockData.resources);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredResources = useMemo(
    () =>
      resources.filter((resource) => {
        const matchesSearch =
          resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          resource.location.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType =
          typeFilter === "all" || resource.type === typeFilter;
        const matchesStatus =
          statusFilter === "all" || resource.status === statusFilter;
        return matchesSearch && matchesType && matchesStatus;
      }),
    [resources, searchTerm, typeFilter, statusFilter]
  );

  const resourceTypes = [...new Set(mockData.resources.map((r) => r.type))];

  const openModal = (resource: Resource | null = null) => {
    setSelectedResource(resource);
    setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <Header onAddResource={() => openModal()} />
        <FilterControls
          {...{
            searchTerm,
            setSearchTerm,
            typeFilter,
            setTypeFilter,
            statusFilter,
            setStatusFilter,
            resourceTypes,
          }}
        />
        <ResourcesGrid resources={filteredResources} onViewDetails={openModal} />
      </div>
      {isModalOpen && (
        <ResourceModal resource={selectedResource} onClose={closeModal} />
      )}
    </div>
  );
}

// --- SUB-COMPONENTS ---
const Header = ({ onAddResource }: { onAddResource: () => void }) => (
  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
    <div>
      <h1 className="text-4xl font-bold text-gray-900 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
        Relief Resources
      </h1>
      <p className="text-gray-600 mt-2">
        Manage and track all available relief assets.
      </p>
    </div>
    <div className="flex items-center gap-3">
      <button
        onClick={onAddResource}
        className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
      >
        <Plus size={18} /> Add Resource
      </button>
      <button className="flex items-center gap-2 bg-white text-gray-700 px-5 py-2.5 rounded-xl font-semibold border border-gray-200 hover:bg-gray-50 transition-colors">
        <Download size={18} /> Export
      </button>
    </div>
  </div>
);

type FilterControlsProps = {
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  typeFilter: string;
  setTypeFilter: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  resourceTypes: string[];
};

const FilterControls = ({
  searchTerm,
  setSearchTerm,
  typeFilter,
  setTypeFilter,
  statusFilter,
  setStatusFilter,
  resourceTypes,
}: FilterControlsProps) => (
  <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-200/80">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      
      {/* Search input FIXED */}
      <div className="md:col-span-1 relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search by name or location..."
          className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Type filter FIXED */}
      <select
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      >
        <option value="all">All Types</option>
        {resourceTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      {/* Status filter FIXED */}
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      >
        <option value="all">All Status</option>
        <option value="Active">Active</option>
        <option value="Available">Available</option>
        <option value="Full">Full</option>
      </select>
    </div>
  </div>
);

const ResourcesGrid = ({
  resources,
  onViewDetails,
}: {
  resources: Resource[];
  onViewDetails: (r: Resource) => void;
}) => {
  if (resources.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl shadow-lg border border-gray-100 col-span-full">
        <div className="w-20 h-20 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
          <Search className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          No Resources Found
        </h3>
        <p className="text-gray-600">
          Try adjusting your search or filter criteria.
        </p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {resources.map((resource) => (
        <ResourceCard
          key={resource.id}
          resource={resource}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
};

const ResourceCard = ({
  resource,
  onViewDetails,
}: {
  resource: Resource;
  onViewDetails: (r: Resource) => void;
}) => {
  const capacityPercentage = (resource.currentLoad / resource.capacity) * 100;
  const typeStyles: Record<
    Resource["type"],
    { icon: ReactNode; bg: string; text: string; border: string }
  > = {
    Medical: {
      icon: <Plus size={24} />,
      bg: "bg-blue-100",
      text: "text-blue-600",
      border: "border-blue-200",
    },
    Shelter: {
      icon: <Building size={24} />,
      bg: "bg-purple-100",
      text: "text-purple-600",
      border: "border-purple-200",
    },
    Food: {
      icon: (
        <Icon size={24}>
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Z" />
          <path d="M11 22v-6c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v6Z" />
        </Icon>
      ),
      bg: "bg-green-100",
      text: "text-green-600",
      border: "border-green-200",
    },
    Rescue: {
      icon: (
        <Icon size={24}>
          <path d="M10 10H6" />
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M19 12h-3l-1-1-1 1-1-1-1 1-1-1-1 1-1-1-1 1-1-1-1 1" />
          <path d="M8 6V4" />
          <path d="M12 6V4" />
          <path d="M17 15h.01" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
        </Icon>
      ),
      bg: "bg-cyan-100",
      text: "text-cyan-600",
      border: "border-cyan-200",
    },
  };
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transform transition-all duration-300 flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div
          className={`p-3 rounded-xl ${typeStyles[resource.type].bg} ${typeStyles[resource.type].text}`}
        >
          {typeStyles[resource.type].icon}
        </div>
        <StatusBadge status={resource.status} />
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-bold text-gray-900 mb-1">
          {resource.name}
        </h3>
        <p className={`font-semibold mb-3 ${typeStyles[resource.type].text}`}>
          {resource.type}
        </p>
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <MapPin size={16} />
          <span>{resource.location}</span>
        </div>
      </div>
      <div>
        <div className="mb-4">
          <div className="flex justify-between text-sm font-medium text-gray-600 mb-1">
            <span>Capacity</span>
            <span>
              {resource.currentLoad} / {resource.capacity}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2.5 rounded-full"
              style={{ width: `${capacityPercentage}%` }}
            ></div>
          </div>
        </div>
        <button
          onClick={() => onViewDetails(resource)}
          className="w-full bg-gray-800 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-black transition-colors"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: Resource["status"] }) => {
  const styles: Record<Resource["status"], string> = {
    Active: "bg-green-100 text-green-800 border-green-200",
    Available: "bg-blue-100 text-blue-800 border-blue-200",
    Full: "bg-red-100 text-red-800 border-red-200",
  };
  return (
    <span
      className={`px-3 py-1.5 rounded-full text-sm font-semibold border-2 ${styles[status]}`}
    >
      {status}
    </span>
  );
};

const ResourceModal = ({
  resource,
  onClose,
}: {
  resource: Resource | null;
  onClose: () => void;
}) => (
  <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 animate-fade-in">
    <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-8 shadow-2xl relative animate-slide-up">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
      >
        <X size={20} />
      </button>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        {resource ? "Resource Details" : "Add New Resource"}
      </h2>
      <form className="space-y-4">

        <div>
          <label className="text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            defaultValue={resource?.name || ""}
            className="w-full mt-1 p-2 border border-gray-300 rounded-lg text-gray-900"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Type</label>
          <input
            type="text"
            defaultValue={resource?.type || ""}
            className="w-full mt-1 p-2 border border-gray-300 rounded-lg text-gray-900"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Location</label>
          <input
            type="text"
            defaultValue={resource?.location || ""}
            className="w-full mt-1 p-2 border border-gray-300 rounded-lg text-gray-900"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Contact</label>
          <input
            type="text"
            defaultValue={resource?.contact || ""}
            className="w-full mt-1 p-2 border border-gray-300 rounded-lg text-gray-900"
          />
        </div>

        <div className="pt-4 flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            {resource ? "Save Changes" : "Add Resource"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:border-gray-400 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
);
