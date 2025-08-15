import React, { useState } from 'react';

// --- Helper Components ---

// Icon component for easily rendering SVG icons
const Icon = ({ path, className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

// --- SVG Icons ---
const ICONS = {
  fingerprint: "M12 3.5c-3.2 0-6 2.8-6 6.2 0 1.2.4 2.4.9 3.4-.4 1.4-1.4 4.1-1.4 4.1s3.1-1.3 4.4-1.4c1 .5 2.1.9 3.2.9s2.2-.3 3.2-.9c1.3.1 4.4 1.4 4.4 1.4s-1-2.7-1.4-4.1c.5-1 .9-2.1.9-3.4C18 6.3 15.2 3.5 12 3.5zm0 11c-1.8 0-3.3-1.5-3.3-3.3s1.5-3.3 3.3-3.3 3.3 1.5 3.3 3.3-1.5 3.3-3.3 3.3zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z",
  face: "M9 11.75c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25zm6 0c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-4c-1.48 0-2.75-.81-3.45-2H15.5c-.69 1.19-1.97 2-3.5 2z",
  cloud: "M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z",
  check: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z",
  user: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
  logout: "M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z",
  arrowRight: "M10 17l5-5-5-5v10z",
  camera: "M12 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm-2-8C8.9 4 8 4.9 8 6h8c0-1.1-.9-2-2-2h-4zM20 6h-3.17L15 4H9L7.17 6H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-8 13c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z",
  document: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z",
  print: "M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z",
  medical: "M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z",
  exam: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"
};

// --- Main App Component ---
export default function App() {
  // State to manage the current page view
  const [currentPage, setCurrentPage] = useState('login');
  const [officerId, setOfficerId] = useState('');

  // Function to handle successful login
  const handleLogin = (id) => {
    setOfficerId(id);
    setCurrentPage('dashboard');
  };
  
  // Function to handle logout
  const handleLogout = () => {
    setOfficerId('');
    setCurrentPage('login');
  };

  // Render different pages based on the current state
  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <LoginPage onLogin={handleLogin} />;
      case 'dashboard':
        return <DashboardPage officerId={officerId} onLogout={handleLogout} setCurrentPage={setCurrentPage} />;
      case 'biometric':
        return <BiometricPage officerId={officerId} setCurrentPage={setCurrentPage} />;
      case 'applicationForm':
        return <ApplicationFormPage officerId={officerId} setCurrentPage={setCurrentPage} />;
      case 'review':
        return <ReviewPage officerId={officerId} setCurrentPage={setCurrentPage} />;
      case 'licencePreview':
        return <LicencePreviewPage officerId={officerId} setCurrentPage={setCurrentPage} />;
      default:
        return <LoginPage onLogin={handleLogin} />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      {renderPage()}
    </div>
  );
}

// --- Page Components ---

// Login Page
const LoginPage = ({ onLogin }) => {
  const [officerId, setOfficerId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (officerId.trim()) {
      onLogin(officerId);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Motor Traffic Department</h1>
          <p className="mt-2 text-sm text-gray-600">Driving Licence Issuing System</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <h2 className="text-xl font-semibold text-center text-gray-800">Officer Login</h2>
          <p className="text-sm text-center text-gray-500">Enter your credentials to access the system</p>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="officer-id" className="sr-only">Officer ID</label>
              <input
                id="officer-id"
                name="officer-id"
                type="text"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Officer ID (e.g., IMD001)"
                value={officerId}
                onChange={(e) => setOfficerId(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Password (any 6+ characters)"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">Remember me for 30 days</label>
            </div>
            <div className="text-sm">
              <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">Forgot your password?</a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign In
            </button>
          </div>
        </form>
        <div className="text-center text-xs text-gray-500">
          <p>Demo Credentials: Officer ID: IMD001, IMD002, or IMD003. Password: Any 6+ characters.</p>
          <p className="mt-2">© 2024 Motor Traffic Department</p>
          <p className="font-semibold">Secure Government System - Authorized Personnel Only</p>
        </div>
      </div>
    </div>
  );
};

// Dashboard Page
const DashboardPage = ({ officerId, onLogout, setCurrentPage }) => {
  const stats = [
    { label: "Today's Processed", value: 23, color: "text-blue-500" },
    { label: "Pending Review", value: 8, color: "text-yellow-500" },
    { label: "In Progress", value: 5, color: "text-orange-500" },
    { label: "Verified & Ready", value: 18, color: "text-green-500" },
  ];

  const recentApps = [
    { name: "K.A. Silva", id: "DL001234", status: "verification", time: "2 mins ago", color: "bg-yellow-100 text-yellow-800" },
    { name: "S.M. Fernando", id: "DL001235", status: "completed", time: "15 mins ago", color: "bg-green-100 text-green-800" },
    { name: "A.R. Perera", id: "DL001236", status: "biometric", time: "32 mins ago", color: "bg-blue-100 text-blue-800" },
    { name: "M.N. Wijesinghe", id: "DL001237", status: "pending", time: "1 hour ago", color: "bg-gray-100 text-gray-800" },
  ];

  return (
    <div className="p-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Motor Traffic Department</h1>
          <p className="text-gray-600">Driving Licence Issuing System</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="font-semibold">{officerId}</p>
            <p className="text-sm text-gray-500">Colombo Branch</p>
          </div>
          <button onClick={onLogout} className="flex items-center space-x-2 text-sm text-red-500 hover:text-red-700">
            <Icon path={ICONS.logout} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <main>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map(stat => (
            <div key={stat.label} className="bg-white p-6 rounded-lg shadow">
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">New Driving Licence Application</h2>
            </div>
            <p className="text-gray-600 mb-4">Begin the driving licence issuance process by capturing biometric data and fetching citizen information from SLUDI system.</p>
            <button onClick={() => setCurrentPage('biometric')} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
              Start New Application Process
            </button>
            <div className="mt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Recent Applications</h3>
                <a href="#" className="text-sm text-blue-600 hover:underline">View All →</a>
              </div>
              <div className="space-y-4">
                {recentApps.map(app => (
                  <div key={app.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <Icon path={ICONS.user} className="w-6 h-6 text-gray-500" />
                      </div>
                      <div>
                        <p className="font-semibold">{app.name}</p>
                        <p className="text-sm text-gray-500">{app.id}</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className={`px-2 py-1 text-xs font-medium rounded-full ${app.color}`}>{app.status}</span>
                       <p className="text-xs text-gray-400 mt-1">{app.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-4">Application Process Flow</h3>
              <ol className="relative border-l border-gray-200">
                <li className="mb-6 ml-4">
                  <div className="absolute w-3 h-3 bg-blue-600 rounded-full mt-1.5 -left-1.5 border border-white"></div>
                  <h4 className="font-semibold">1. Biometric Capture & SLUDI</h4>
                </li>
                <li className="mb-6 ml-4">
                  <div className="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -left-1.5 border border-white"></div>
                  <h4 className="font-semibold text-gray-500">2. Auto-Fill Forms & Documents</h4>
                </li>
                <li className="mb-6 ml-4">
                  <div className="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -left-1.5 border border-white"></div>
                  <h4 className="font-semibold text-gray-500">3. EQD Review Quality Check</h4>
                </li>
                <li className="ml-4">
                  <div className="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -left-1.5 border border-white"></div>
                  <h4 className="font-semibold text-gray-500">4. Issue Print & Complete</h4>
                </li>
              </ol>
            </div>
             <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                 <button className="w-full flex items-center space-x-3 text-left p-3 bg-gray-100 rounded-lg hover:bg-gray-200">
                    <Icon path={ICONS.fingerprint} className="w-5 h-5 text-gray-600" />
                    <span>Capture Biometric</span>
                 </button>
                 <button className="w-full flex items-center space-x-3 text-left p-3 bg-gray-100 rounded-lg hover:bg-gray-200">
                    <Icon path={ICONS.user} className="w-5 h-5 text-gray-600" />
                    <span>View Applications</span>
                 </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Biometric Capture Page
const BiometricPage = ({ officerId, setCurrentPage }) => {
  const [step, setStep] = useState(1);

  const steps = [
    { id: 1, name: "Fingerprint Scan", icon: ICONS.fingerprint },
    { id: 2, name: "Facial Recognition", icon: ICONS.face },
    { id: 3, name: "SLUDI Integration", icon: ICONS.cloud },
    { id: 4, name: "DMT Verification", icon: ICONS.document },
    { id: 5, name: "Data Verification", icon: ICONS.user },
  ];

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      setCurrentPage('applicationForm');
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">Fingerprint Scanning</h3>
            <p className="text-gray-600 mb-6">Position the applicant's right thumb on the biometric scanner</p>
            <div className="w-40 h-40 mx-auto bg-gray-200 rounded-lg flex items-center justify-center mb-6">
              <Icon path={ICONS.fingerprint} className="w-20 h-20 text-gray-400" />
            </div>
            <button onClick={handleNext} className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
              Start Fingerprint Scan
            </button>
            <p className="text-xs text-gray-500 mt-4">Ensure the scanner surface is clean and the applicant's finger is dry for optimal capture quality.</p>
          </div>
        );
      case 2:
        return (
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">Facial Recognition & Verification</h3>
            <p className="text-gray-600 mb-6">Ensure the applicant looks directly at the camera with good lighting</p>
            <div className="w-40 h-40 mx-auto bg-gray-200 rounded-lg flex items-center justify-center mb-6">
              <Icon path={ICONS.camera} className="w-20 h-20 text-gray-400" />
            </div>
            <button onClick={handleNext} className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
              Capture Photo
            </button>
          </div>
        );
      case 3:
        return (
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">Connect to SLUDI System</h3>
            <p className="text-gray-600 mb-6">Retrieving citizen information from National Digital Identity System</p>
            <div className="w-40 h-40 mx-auto bg-gray-200 rounded-lg flex items-center justify-center mb-6">
              <div className="animate-spin rounded-full h-20 w-20 border-t-2 border-b-2 border-blue-500"></div>
            </div>
            <button onClick={handleNext} className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
              Connect to SLUDI
            </button>
          </div>
        );
      case 4:
        return (
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">DMT Verification</h3>
            <p className="text-gray-600 mb-6">Verifying medical and written test results</p>
            
            <div className="max-w-md mx-auto bg-gray-50 p-6 rounded-lg mb-6">
              <div className="flex items-center justify-between mb-4 p-3 bg-white rounded-lg">
                <div className="flex items-center">
                  <Icon path={ICONS.medical} className="w-6 h-6 text-green-500 mr-3" />
                  <span>Medical Test</span>
                </div>
                <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">Passed</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                <div className="flex items-center">
                  <Icon path={ICONS.exam} className="w-6 h-6 text-green-500 mr-3" />
                  <span>Written Test</span>
                </div>
                <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">Passed</span>
              </div>
            </div>
            
            <button onClick={handleNext} className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
              Verify DMT Results
            </button>
          </div>
        );
      case 5:
        return (
          <div className="text-center">
            <Icon path={ICONS.check} className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Data Verification Complete</h3>
            <div className="my-6">
              <button onClick={handleNext} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                Proceed to Application Form
              </button>
              <button onClick={() => setCurrentPage('dashboard')} className="w-full mt-2 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300">
                Save as Draft
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-8">
      <button onClick={() => setCurrentPage('dashboard')} className="text-sm text-blue-600 hover:underline mb-4">
        &larr; Back to Dashboard
      </button>
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <header className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Biometric Data Capture</h2>
          <p className="text-gray-600">Step {step} of 5</p>
          <p className="text-sm text-gray-500">Officer: {officerId}</p>
        </header>

        <div className="mb-8">
          <p className="text-sm text-gray-600 mb-2">Capture Progress</p>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${step * 20}%` }}></div>
          </div>
          <div className="flex justify-between mt-2">
            {steps.map(s => (
              <div key={s.id} className={`text-center w-1/5 ${step >= s.id ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`mx-auto w-8 h-8 rounded-full flex items-center justify-center mb-1 ${step >= s.id ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                  {step > s.id ? <Icon path={ICONS.check} className="w-5 h-5" /> : <Icon path={s.icon} className="w-5 h-5" />}
                </div>
                <p className="text-xs">{s.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-50 p-6 rounded-lg">
            {renderStepContent()}
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-semibold mb-4">Captured Information</h3>
            {step < 5 ? (
              <div className="text-center text-gray-500 py-10">
                <p>No data captured yet</p>
                <p className="text-sm">Complete the biometric capture process to view citizen information</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-3 bg-white rounded-lg">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                    <Icon path={ICONS.user} className="w-8 h-8 text-gray-500" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">Kasun Asanka Silva</p>
                    <p className="text-sm text-gray-500">NIC: 199925801234</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="font-semibold">Date of Birth:</span> 1999-09-15</div>
                  <div><span className="font-semibold">Gender:</span> Male</div>
                  <div><span className="font-semibold">Civil Status:</span> Single</div>
                  <div><span className="font-semibold">Profession:</span> Software Engineer</div>
                  <div className="col-span-2"><span className="font-semibold">Address:</span> No. 123, Galle Road, Colombo 03</div>
                  <div className="col-span-2"><span className="font-semibold">Medical Test:</span> Passed (2024-01-15)</div>
                  <div className="col-span-2"><span className="font-semibold">Written Test:</span> Passed (2024-01-20)</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Application Form Page
const ApplicationFormPage = ({ officerId, setCurrentPage }) => {
  const [activeTab, setActiveTab] = useState('personal');
  
  const renderTabContent = () => {
    switch(activeTab) {
      case 'personal': return <PersonalTab />;
      case 'contact': return <ContactTab />;
      case 'documents': return <DocumentsTab />;
      case 'photo': return <PhotoTab />;
      default: return <PersonalTab />;
    }
  };

  return (
    <div className="p-8">
      <button onClick={() => setCurrentPage('dashboard')} className="text-sm text-blue-600 hover:underline mb-4">
        &larr; Back to Dashboard
      </button>
      <header className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Driving Licence Application Form</h2>
          <p className="text-gray-600">Application ID: DL001238</p>
        </div>
        <div className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">Auto-Filled from SLUDI</div>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 bg-white p-8 rounded-lg shadow-lg">
          <div className="border-b border-gray-200 mb-6">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button onClick={() => setActiveTab('personal')} className={`${activeTab === 'personal' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Personal</button>
              <button onClick={() => setActiveTab('contact')} className={`${activeTab === 'contact' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Contact</button>
              <button onClick={() => setActiveTab('documents')} className={`${activeTab === 'documents' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Documents</button>
              <button onClick={() => setActiveTab('photo')} className={`${activeTab === 'photo' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Photo</button>
            </nav>
          </div>
          
          <div>{renderTabContent()}</div>

          <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end space-x-4">
             <button onClick={() => setCurrentPage('dashboard')} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300">Save as Draft</button>
             <button onClick={() => setCurrentPage('review')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Submit for EQD Review</button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-right">All required information has been captured and verified.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="font-semibold mb-4">Application Status</h3>
          <ul className="space-y-4">
            <li className="flex items-center text-green-600">
              <Icon path={ICONS.check} className="w-5 h-5 mr-3" />
              <div>
                <p className="font-medium">Biometric Captured</p>
                <p className="text-sm text-gray-500">Completed</p>
              </div>
            </li>
            <li className="flex items-center text-green-600">
              <Icon path={ICONS.check} className="w-5 h-5 mr-3" />
              <div>
                <p className="font-medium">SLUDI Data Retrieved</p>
                <p className="text-sm text-gray-500">Completed</p>
              </div>
            </li>
            <li className="flex items-center text-green-600">
              <Icon path={ICONS.check} className="w-5 h-5 mr-3" />
              <div>
                <p className="font-medium">DMT Verification</p>
                <p className="text-sm text-gray-500">Completed</p>
              </div>
            </li>
            <li className="flex items-center text-blue-600">
              <div className="w-5 h-5 mr-3 flex-shrink-0"><div className="w-4 h-4 mt-0.5 ml-0.5 border-2 border-blue-600 rounded-full"></div></div>
              <div>
                <p className="font-medium">Form Completion</p>
                <p className="text-sm text-gray-500">In Progress</p>
              </div>
            </li>
             <li className="flex items-center text-gray-400">
              <div className="w-5 h-5 mr-3 flex-shrink-0"><div className="w-4 h-4 mt-0.5 ml-0.5 border-2 border-gray-400 rounded-full"></div></div>
              <div>
                <p className="font-medium">EQD Review</p>
                <p className="text-sm text-gray-500">Pending</p>
              </div>
            </li>
          </ul>
          <h3 className="font-semibold mt-8 mb-4">Data Sources</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center"><Icon path={ICONS.user} className="w-4 h-4 mr-2 text-gray-500"/>SLUDI Personal Information</li>
            <li className="flex items-center"><Icon path={ICONS.check} className="w-4 h-4 mr-2 text-gray-500"/>Birth Certificate</li>
            <li className="flex items-center"><Icon path={ICONS.fingerprint} className="w-4 h-4 mr-2 text-gray-500"/>Photo & Fingerprint</li>
            <li className="flex items-center"><Icon path={ICONS.medical} className="w-4 h-4 mr-2 text-gray-500"/>Medical Test Results</li>
            <li className="flex items-center"><Icon path={ICONS.exam} className="w-4 h-4 mr-2 text-gray-500"/>Written Test Results</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// EQD Review Page
const ReviewPage = ({ officerId, setCurrentPage }) => {
    const initialQueue = [
        { id: 'DL001238', name: 'K.A. Silva', dob: '1999-09-15', status: 'completed', statusColor: 'bg-green-100 text-green-800' },
        { id: 'DL001239', name: 'S.M. Fernando', dob: '1985-03-20', status: 'rejected', statusColor: 'bg-red-100 text-red-800' },
        { id: 'DL001240', name: 'A.R. Perera', dob: '1992-11-01', status: 'pending', statusColor: 'bg-yellow-100 text-yellow-800' },
    ];
    const [reviewQueue, setReviewQueue] = useState(initialQueue);
    const [selectedApp, setSelectedApp] = useState(reviewQueue[0]);

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <header className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">EQD - Document Quality Review</h2>
                    <p className="text-gray-600">Examine Quality of Documents</p>
                </div>
                <div className="flex items-center space-x-4">
                    <button onClick={() => setCurrentPage('dashboard')} className="text-sm text-blue-600 hover:underline">
                        &larr; Back to Dashboard
                    </button>
                    <div className="text-right">
                        <p className="font-semibold">{officerId}</p>
                        <p className="text-sm text-gray-500">EQD Officer</p>
                    </div>
                </div>
            </header>

            <div className="flex space-x-8">
                {/* Left Column: Review Queue */}
                <div className="w-1/3 bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold mb-4">Review Queue</h3>
                    <div className="space-y-3">
                        {reviewQueue.map(app => (
                            <button key={app.id} onClick={() => setSelectedApp(app)}
                                className={`w-full text-left p-3 rounded-lg border-2 ${selectedApp.id === app.id ? 'border-blue-500 bg-blue-50' : 'border-transparent hover:bg-gray-100'}`}>
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold">{app.name}</p>
                                        <p className="text-sm text-gray-500">{app.id}</p>
                                    </div>
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${app.statusColor}`}>{app.status}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Column: Document Review Details */}
                <div className="w-2/3 bg-white p-6 rounded-lg shadow-md">
                    <div className="flex justify-between items-start mb-6 pb-6 border-b">
                        <div>
                            <h3 className="text-xl font-bold">Document Review - {selectedApp.id}</h3>
                            <p className="text-gray-600">{selectedApp.name}</p>
                            <p className="text-sm text-gray-500">DOB: {selectedApp.dob}</p>
                        </div>
                        <div className={`px-3 py-1 text-sm font-medium rounded-full ${selectedApp.statusColor}`}>{selectedApp.status}</div>
                    </div>

                    <div className="mb-6 pb-6 border-b">
                        <h4 className="text-lg font-semibold mb-4">Quality Assessment</h4>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <h5 className="font-semibold text-sm flex items-center"><Icon path={ICONS.document} className="w-4 h-4 mr-2 text-gray-500" />Documents</h5>
                                <ul className="mt-2 text-sm space-y-1 pl-2">
                                    <li className="flex items-center text-green-600"><Icon path={ICONS.check} className="w-4 h-4 mr-2"/>Birth Certificate</li>
                                    <li className="flex items-center text-green-600"><Icon path={ICONS.check} className="w-4 h-4 mr-2"/>National ID</li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-semibold text-sm flex items-center"><Icon path={ICONS.fingerprint} className="w-4 h-4 mr-2 text-gray-500" />Biometric</h5>
                                <ul className="mt-2 text-sm space-y-1 pl-2">
                                    <li className="flex items-center text-green-600"><Icon path={ICONS.check} className="w-4 h-4 mr-2"/>Fingerprint: 98%</li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-semibold text-sm flex items-center"><Icon path={ICONS.camera} className="w-4 h-4 mr-2 text-gray-500" />Photo</h5>
                                <ul className="mt-2 text-sm space-y-1 pl-2">
                                    <li className="flex items-center text-green-600"><Icon path={ICONS.check} className="w-4 h-4 mr-2"/>Good</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mb-6 pb-6 border-b">
                        <h4 className="text-lg font-semibold mb-4">DMT Verification</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center p-3 bg-green-50 rounded-lg">
                                <Icon path={ICONS.medical} className="w-5 h-5 text-green-600 mr-3" />
                                <div>
                                    <p className="font-medium">Medical Test</p>
                                    <p className="text-gray-500">Passed (2024-01-15)</p>
                                </div>
                            </div>
                            <div className="flex items-center p-3 bg-green-50 rounded-lg">
                                <Icon path={ICONS.exam} className="w-5 h-5 text-green-600 mr-3" />
                                <div>
                                    <p className="font-medium">Written Test</p>
                                    <p className="text-gray-500">Passed (2024-01-20)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <h4 className="text-lg font-semibold mb-2">Review Notes</h4>
                        <textarea className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" rows="3" placeholder="Add comments for approval or rejection..."></textarea>
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                        <button onClick={() => { alert(`Application ${selectedApp.id} Rejected.`); setCurrentPage('dashboard'); }} className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
                            Reject Application
                        </button>
                        <button onClick={() => setCurrentPage('licencePreview')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                            Approve & Issue Driving Licence
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Licence Preview Page
const LicencePreviewPage = ({ officerId, setCurrentPage }) => {
    return (
        <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
            <div className="w-full max-w-4xl bg-white p-8 rounded-lg shadow-2xl">
                <header className="flex justify-between items-center mb-6 pb-6 border-b">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">Driving Licence Preview & Final Confirmation</h2>
                        <p className="text-gray-600">Application ID: DL001238</p>
                    </div>
                    <div className="text-right">
                        <p className="font-semibold">{officerId}</p>
                        <p className="text-sm text-gray-500">Issuing Officer</p>
                    </div>
                </header>

                <div className="flex flex-col md:flex-row gap-8">
                    {/* Driving Licence Mockup */}
                    <div className="w-full md:w-1/2">
                        <h3 className="font-semibold text-lg mb-4">Driving Licence Data Page Preview</h3>
                        <div className="bg-gray-100 p-4 rounded-lg border-2 border-gray-300 aspect-[4/3] relative overflow-hidden">
                            {/* Header */}
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="text-sm font-bold text-blue-800">REPUBLIC OF SRI LANKA</h4>
                                <p className="text-xs">Driving Licence</p>
                            </div>
                            
                            {/* Content */}
                            <div className="flex gap-4">
                                <div className="w-24 h-32 bg-gray-300 flex items-center justify-center rounded">
                                    <Icon path={ICONS.user} className="w-12 h-12 text-gray-500"/>
                                </div>
                                <div className="text-xs space-y-1 flex-1">
                                    <p><span className="text-gray-500">Licence No:</span> DL1234567</p>
                                    <p><span className="text-gray-500">Name:</span> SILVA KASUN ASANKA</p>
                                    <p><span className="text-gray-500">NIC No:</span> 199925801234</p>
                                    <p><span className="text-gray-500">Date of Birth:</span> 15 SEP 1999</p>
                                    <p><span className="text-gray-500">Vehicle Classes:</span> A1, B1</p>
                                    <p><span className="text-gray-500">Issued Date:</span> 15 AUG 2024</p>
                                    <p><span className="text-gray-500">Expiry Date:</span> 14 AUG 2034</p>
                                </div>
                            </div>
                            
                            {/* Barcode Area */}
                            <div className="absolute bottom-2 left-4 right-4 h-8 bg-white flex items-center justify-center">
                                <div className="h-6 w-full bg-gray-300 rounded-sm"></div>
                            </div>
                        </div>
                    </div>

                    {/* Confirmation Details */}
                    <div className="w-full md:w-1/2">
                        <h3 className="font-semibold text-lg mb-4">Final Checks</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center p-3 bg-green-50 rounded-md">
                                <Icon path={ICONS.check} className="w-5 h-5 text-green-600 mr-3"/>
                                <span>All data verified against SLUDI.</span>
                            </div>
                            <div className="flex items-center p-3 bg-green-50 rounded-md">
                                <Icon path={ICONS.check} className="w-5 h-5 text-green-600 mr-3"/>
                                <span>Medical test results verified.</span>
                            </div>
                            <div className="flex items-center p-3 bg-green-50 rounded-md">
                                <Icon path={ICONS.check} className="w-5 h-5 text-green-600 mr-3"/>
                                <span>Written test results verified.</span>
                            </div>
                            <div className="flex items-center p-3 bg-green-50 rounded-md">
                                <Icon path={ICONS.check} className="w-5 h-5 text-green-600 mr-3"/>
                                <span>Photo meets standards.</span>
                            </div>
                            <div className="flex items-center p-3 bg-green-50 rounded-md">
                                <Icon path={ICONS.check} className="w-5 h-5 text-green-600 mr-3"/>
                                <span>Payment confirmed.</span>
                            </div>
                        </div>
                        <div className="mt-8">
                            <p className="text-sm text-gray-600 mb-4">This action is final. Once confirmed, the driving licence will be sent to the printing queue. Please ensure all details are correct.</p>
                            <div className="flex flex-col space-y-3">
                                <button 
                                    onClick={() => { alert('Driving Licence Confirmed & Sent for Printing!'); setCurrentPage('dashboard'); }} 
                                    className="w-full flex justify-center items-center bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                                >
                                    <Icon path={ICONS.print} className="w-5 h-5 mr-2"/>
                                    Confirm & Print Driving Licence
                                </button>
                                <button 
                                    onClick={() => setCurrentPage('review')} 
                                    className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition"
                                >
                                    Back to Review
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- Form Tab Components ---
const FormField = ({ label, value, readOnly = true }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <input type="text" value={value} readOnly={readOnly} className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm" />
  </div>
);

const PersonalTab = () => (
  <div>
    <h3 className="text-lg font-semibold mb-6">Personal Information</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FormField label="Full Name" value="Kasun Asanka Silva" />
      <FormField label="Name with Initials" value="K.A. Silva" />
      <FormField label="National Identity Card Number" value="199925801234" />
      <FormField label="Date of Birth" value="1999-09-15" />
      <FormField label="Gender" value="Male" />
      <FormField label="Profession" value="Software Engineer" />
      <FormField label="Civil Status" value="Single" />
      <FormField label="Licence Type" value="New" />
      <FormField label="Vehicle Classes" value="A1, B1" />
    </div>
  </div>
);

const ContactTab = () => (
  <div>
    <h3 className="text-lg font-semibold mb-6">Contact Information</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="md:col-span-2"><FormField label="Permanent Address" value="No. 123, Galle Road, Colombo 03" /></div>
      <FormField label="District" value="Colombo" />
      <FormField label="Province" value="Western Province" />
      <FormField label="Phone Number" value="+94771234567" />
      <FormField label="Email Address" value="kasun.silva@email.com" />
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700">Emergency Contact</label>
        <input type="text" placeholder="Name and phone number" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
      </div>
    </div>
  </div>
);

const DocumentsTab = () => (
  <div>
    <h3 className="text-lg font-semibold mb-6">Supporting Documents</h3>
    <div className="border border-gray-200 rounded-lg p-4 mb-6">
      <h4 className="font-semibold mb-2">Birth Certificate <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-0.5 rounded-full">Retrieved</span></h4>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        <p><span className="text-gray-500">Certificate No:</span> BC/2023/001234</p>
        <p><span className="text-gray-500">Place of Birth:</span> Colombo General Hospital</p>
        <p><span className="text-gray-500">Father's Name:</span> Asanka Upul Silva</p>
        <p><span className="text-gray-500">Mother's Name:</span> Kamala Wijesinghe Silva</p>
      </div>
    </div>
    <h4 className="font-semibold mb-2">Additional Documents</h4>
    <div className="space-y-4">
      <div className="border border-gray-200 rounded-lg p-4">
        <p className="font-medium">Learner's Permit</p>
        <p className="text-sm text-gray-500 mb-2">Required for new licence applicants</p>
        <button className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-md">Upload Document</button>
      </div>
      <div className="border border-gray-200 rounded-lg p-4">
        <p className="font-medium">Medical Certificate</p>
        <p className="text-sm text-gray-500 mb-2">Required for all applicants</p>
        <button className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-md">Upload Document</button>
      </div>
    </div>
  </div>
);

const PhotoTab = () => (
  <div>
    <h3 className="text-lg font-semibold mb-6">Driving Licence Photograph</h3>
    <div className="flex items-start space-x-8">
      <div className="w-48 h-60 bg-gray-200 rounded-lg flex items-center justify-center">
        <Icon path={ICONS.camera} className="w-16 h-16 text-gray-400" />
      </div>
      <div>
        <h4 className="font-semibold">Photo Requirements Met</h4>
        <ul className="list-disc list-inside text-sm text-gray-600 mt-2 space-y-1">
          <li className="flex items-center text-green-600"><Icon path={ICONS.check} className="w-4 h-4 mr-2" /> 35mm x 45mm dimensions</li>
          <li className="flex items-center text-green-600"><Icon path={ICONS.check} className="w-4 h-4 mr-2" /> Plain white background</li>
          <li className="flex items-center text-green-600"><Icon path={ICONS.check} className="w-4 h-4 mr-2" /> Neutral facial expression</li>
          <li className="flex items-center text-green-600"><Icon path={ICONS.check} className="w-4 h-4 mr-2" /> High resolution quality</li>
        </ul>
        <div className="mt-4 space-x-2">
          <button className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-md">Re-take Photo</button>
        </div>
      </div>
    </div>
  </div>
);