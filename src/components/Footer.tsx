export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Disaster Relief Resource Finder</h3>
            <p className="text-gray-400 text-sm">
              A centralized platform for disaster relief coordination using MERN stack and AI technologies.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Emergency Help</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Report Incident</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Volunteer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Emergency: 108</li>
              <li>Support: support@relief.org</li>
              <li>NGO Portal: ngo@relief.org</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Project Info</h4>
            <p className="text-gray-400 text-sm">
              BCA Final Year Project<br/>
              Tecnia Institute of Advanced Studies<br/>
              Developed by Mansi Tiwari
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; 2024 Disaster Relief Resource Finder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}