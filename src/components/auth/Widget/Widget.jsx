import React, { useState, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Widget Component
const Widget = ({ onClose = () => {},setShowThankYou }) => {
  const navigate=useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    farmName: '',
    location: '',
    phoneNumber: '',
    employees: '6-15 employees',
    farmSize: '',
    primaryCrops: '',
    experience: 'Some experience (3-10 years)',
    goals: ''
  });

  // Use useCallback to prevent function recreation on each render
  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const nextStep = useCallback(() => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  }, [currentStep]);

  const prevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  }, [currentStep]);

  const getCompletionPercentage = useCallback(() => {
    return (currentStep - 1) * 25 + 25;
  }, [currentStep]);

  // Memoize components to prevent unnecessary re-renders
  const StepHeader = useMemo(() => (
    <div className="bg-gradient-to-br from-green-400 to-green-600 text-white text-center py-4 px-6 relative">
      <h1 className="text-2xl font-bold">Welcome to Cropaze</h1>
      <p className="text-green-100">Let's set up your farm profile to get started</p>

      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white hover:text-white transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  ), [onClose]);

  const ProgressBar = useMemo(() => (
    <div className="mb-4">
      <div className="w-full bg-gray-200 rounded-full h-1 mb-6">
        <div
          className="bg-green-500 h-1 rounded-full transition-all duration-300"
          style={{ width: `${getCompletionPercentage()}%` }}
        ></div>
      </div>
    </div>
  ), [getCompletionPercentage]);

  const NavigationButtons = useCallback(({ showComplete = false }) => (
    <div className="flex justify-between items-center mt-4">
      <button
        onClick={prevStep}
        className={`flex items-center px-6 py-1 transition-colors ${
          currentStep === 1 
            ? 'text-gray-400 cursor-not-allowed' 
            : 'text-gray-600 hover:text-gray-800'
        }`}
        disabled={currentStep === 1}
      >
        <ChevronLeft className="w-5 h-5 mr-2" />
        Previous
      </button>
      {showComplete ? (
        <button
          className="flex items-center bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors"
          onClick={() => {
            // alert('Setup Complete!');
            setShowThankYou(true);
            navigate("/dashboard")
            onClose();
          }}
        >
          Complete Setup
          <Check className="w-5 h-5 ml-2" />
        </button>
      ) : (
        <button
          onClick={nextStep}
          className="flex items-center bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
        >
          Next
          <ChevronRight className="w-5 h-5 ml-2" />
        </button>
      )}
    </div>
  ), [currentStep, nextStep, prevStep, formData, onClose]);

  const renderStep1 = () => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-xl mx-auto">
      {StepHeader}
      
      <div className="p-4">
        {ProgressBar}

        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Basic Information</h3>
          <p className="text-gray-600">Tell us about your farm</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Farm Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., Johnson Family Farm"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white text-gray-900"
              value={formData.farmName}
              onChange={(e) => handleInputChange('farmName', e.target.value)}
              autoComplete="off"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Location <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="City, State or Region"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white text-gray-900"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              autoComplete="off"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
            <input
              type="tel"
              placeholder="+1 (555) 123-4567"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white text-gray-900"
              value={formData.phoneNumber}
              onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
              autoComplete="off"
            />
          </div>
        </div>

        <NavigationButtons />
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-xl mx-auto">
      {StepHeader}
      
      <div className="p-4">
        {ProgressBar}

        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Farm Details</h3>
          <p className="text-gray-600">Help us understand your operation</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-3">
              Number of Employees <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all appearance-none bg-white cursor-pointer text-gray-900"
              value={formData.employees}
              onChange={(e) => handleInputChange('employees', e.target.value)}
            >
              <option value="1-5 employees">1-5 employees</option>
              <option value="6-15 employees">6-15 employees</option>
              <option value="16-50 employees">16-50 employees</option>
              <option value="50+ employees">50+ employees</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-3">Farm Size (acres)</label>
            <input
              type="number"
              placeholder="e.g., 5000"
              min="0"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white text-gray-900"
              value={formData.farmSize}
              onChange={(e) => handleInputChange('farmSize', e.target.value)}
              autoComplete="off"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-3">Primary Crops</label>
            <textarea
              placeholder="e.g., corn, wheat, soybeans"
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all resize-none bg-white text-gray-900"
              value={formData.primaryCrops}
              onChange={(e) => handleInputChange('primaryCrops', e.target.value)}
            />
          </div>
        </div>

        <NavigationButtons />
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-xl mx-auto">
      {StepHeader}
      
      <div className="p-4">
        {ProgressBar}

        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Experience & Goals</h3>
          <p className="text-gray-600">Tell us about your farming background</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-3">Farming Experience</label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all appearance-none bg-white cursor-pointer text-gray-900"
              value={formData.experience}
              onChange={(e) => handleInputChange('experience', e.target.value)}
            >
              <option value="New to farming (0-2 years)">New to farming (0-2 years)</option>
              <option value="Some experience (3-10 years)">Some experience (3-10 years)</option>
              <option value="Experienced (10+ years)">Experienced (10+ years)</option>
              <option value="Expert (20+ years)">Expert (20+ years)</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-3">Goals with Cropaze</label>
            <textarea
              placeholder="What do you hope to achieve with Cropaze? (e.g., increase yield, reduce costs, improve sustainability)"
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all resize-none bg-white text-gray-900"
              value={formData.goals}
              onChange={(e) => handleInputChange('goals', e.target.value)}
            />
          </div>
        </div>

        <NavigationButtons />
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-xl mx-auto">
      {StepHeader}
      
      <div className="p-4">
        {ProgressBar}

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Ready to Get Started!</h3>
          <p className="text-gray-600">Review your information and complete setup</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 space-y-3 mb-6">
          <div className="flex justify-between items-center py-1">
            <span className="text-gray-700 font-medium">Farm Name:</span>
            <span className="text-gray-600 text-right">{formData.farmName || 'Not specified'}</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-gray-700 font-medium">Location:</span>
            <span className="text-gray-600 text-right">{formData.location || 'Not specified'}</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-gray-700 font-medium">Phone:</span>
            <span className="text-gray-600 text-right">{formData.phoneNumber || 'Not specified'}</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-gray-700 font-medium">Employees:</span>
            <span className="text-gray-600 text-right">{formData.employees}</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-gray-700 font-medium">Farm Size:</span>
            <span className="text-gray-600 text-right">{formData.farmSize ? `${formData.farmSize} acres` : 'Not specified'}</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-gray-700 font-medium">Primary Crops:</span>
            <span className="text-gray-600 text-right">{formData.primaryCrops || 'Not specified'}</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-gray-700 font-medium">Experience:</span>
            <span className="text-gray-600 text-right">{formData.experience}</span>
          </div>
        </div>

        <NavigationButtons showComplete={true} />
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="w-full max-h-[90vh] overflow-y-auto">
        <div className="container mx-auto px-4">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
        </div>
      </div>
    </div>
  );
}

export default Widget;