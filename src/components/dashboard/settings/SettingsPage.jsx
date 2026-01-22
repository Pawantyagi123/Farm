import React, { useEffect, useState } from 'react';
import {
  FaShieldAlt,
  FaUser,
  FaBell,
  FaGlobe,
  FaKey,
  FaLock,
  FaMobileAlt,
  FaCog,
  FaEdit,
  FaCamera,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaUserShield,
  FaSave,
  FaTimes,
  FaCheck
} from 'react-icons/fa';
import { Loader2, ArrowLeft } from 'lucide-react';

import { useSelector } from 'react-redux';



export default function SettingsPage() {
  // const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const {user} = useSelector((state) =>  state.auth)

  // Profile state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    full_name: '',
    email: '',
    mobile_number: '',
    address: "",
    emergency_contact: "",
    role: null,
  });

  // Password state
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');

  // Notification state
  const [notifications, setNotifications] = useState({
    email: true,
    whatsapp: true,
    systemAlerts: true,
    dailyReports: true,
    criticalAlerts: true
  });

  // Security state
  const [security, setSecurity] = useState({
    twoFactorEnabled: false,
    lastLogin: '2024-03-20 14:30:00',
    loginAlerts: true
  });

  // Language state
  const [languageSettings, setLanguageSettings] = useState({
    language: 'English',
    timezone: 'IST (UTC+5:30)',
    dateFormat: 'DD/MM/YYYY',
    currency: 'INR'
  });

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const data = {
        "full_name": "Akarsh Gupta",
        "email": "akarsh.gupta@example.com",
        "mobile_number": "+91-9876543210",
        "address": "123, Gomti Nagar, Lucknow, Uttar Pradesh, India",
        "emergency_contact": "+91-9123456789",
        "role": {
          "value": "admin",
          "label": "Administrator"
        }
      };
    
      setProfileData({
        full_name: data.full_name || '',
        email: data.email || '',
        mobile_number: data.mobile_number || '',
        address: data.address || '',
        emergency_contact: data.emergency_contact || '',
        role: data.role?.label || null,
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async () => {
    setSaving(true);
    try {
      // Mock API call
      setTimeout(() => {
        setUser({ ...user, ...profileData });
        setIsEditingProfile(false);
        setSaving(false);
      }, 1000);
    } catch (error) {
      console.error('Failed to update profile');
      setSaving(false);
    }
  };

  const handlePasswordChange = async () => {
    setPasswordError('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordError('Password must be at least 8 characters long');
      return;
    }

    try {
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      setPasswordError('Failed to update password');
    }
  };

  const handleNotificationChange = (setting) => {
    setNotifications(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleSecurityChange = (setting) => {
    setSecurity(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleLanguageSettingsChange = (setting, value) => {
    setLanguageSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const ToggleSwitch = ({ checked, onChange, disabled = false }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="sr-only"
      />
      <div className={`relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out ${checked
        ? 'bg-gradient-to-r from-green-400 to-green-500'
        : 'bg-gray-200'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
        <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${checked ? 'translate-x-5' : 'translate-x-0'
          }`}>
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${checked ? 'opacity-100' : 'opacity-0'
            }`}>
            <FaCheck className="w-2.5 h-2.5 text-green-500" />
          </div>
        </div>
      </div>
    </label>
  );

  return (
    // <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 min-h-screen">
    <div className="bg-green-50 min-h-screen  ">
      {/* Header with light green background */}

      <div className=" flex bg-green-100 p-6 shadow-sm -mt-8 pt-12 pb-2 ">
        <div className="-mt-2 -ml-2">
          

        </div>
        <div className="ml-8">
          <h1 className="text-3xl font-extrabold text-green-700">
            🌱 Settings
          </h1>
          <p className="text-gray-600 pl-12">  Manage your account and preferences</p>
        </div>
      </div>


      <div className="px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-8">
          {/* Enhanced Profile Settings */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
              {/* Profile Header */}
              <div className="relative bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-8">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border-4 border-white/30">
                        <FaUser className="w-8 h-8 text-white" />
                      </div>
                      <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                        <FaCamera className="w-3 h-3 text-gray-600" />
                      </button>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white drop-shadow">
                        Profile Settings
                      </h2>
                      <p className="text-white/80">Manage your personal information</p>
                    </div>
                  </div>
                  {!isEditingProfile && (
                    <button
                      onClick={() => setIsEditingProfile(true)}
                      className="p-3 bg-white/20 hover:bg-white/30 rounded-xl transition-colors backdrop-blur-sm border border-white/20"
                    >
                      <FaEdit className="w-5 h-5 text-white" />
                    </button>
                  )}
                </div>
              </div>

              {/* Profile Content */}
              <div className="p-8">
                {loading ? (
                  <div className="flex justify-center items-center py-16">
                    <Loader2 size={48} className="animate-spin text-blue-500" />
                  </div>
                ) : (
                  <div className="space-y-6">
                    {isEditingProfile ? (
                      <>
                        <div className="grid grid-cols-1 gap-6">
                          <div className="group">
                            <label className=" text-sm font-semibold text-gray-700 mb-2 flex items-center">
                              <FaUser className="w-4 h-4 mr-2 text-blue-500" />
                              Full Name
                            </label>
                            <input
                              type="text"
                              value={profileData.full_name}
                              onChange={(e) => setProfileData({ ...profileData, full_name: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 bg-gray-50 focus:bg-white"
                              placeholder="Enter your full name"
                            />
                          </div>

                          <div className="group">
                            <label className=" text-sm font-semibold text-gray-700 mb-2 flex items-center">
                              <FaEnvelope className="w-4 h-4 mr-2 text-green-500" />
                              Email Address
                            </label>
                            <input
                              type="email"
                              value={profileData.email}
                              onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all duration-200 bg-gray-50 focus:bg-white"
                              placeholder="Enter your email"
                            />
                          </div>

                          <div className="group">
                            <label className=" text-sm font-semibold text-gray-700 mb-2 flex items-center">
                              <FaPhone className="w-4 h-4 mr-2 text-purple-500" />
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              value={profileData.mobile_number}
                              onChange={(e) => setProfileData({ ...profileData, mobile_number: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-200 bg-gray-50 focus:bg-white"
                              placeholder="Enter your phone number"
                            />
                          </div>

                          <div className="group">
                            <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
                              <FaMapMarkerAlt className="w-4 h-4 mr-2 text-red-500" />
                              Address
                            </label>
                            <textarea
                              value={profileData.address}
                              onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                              rows="3"
                              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 focus:ring-4 focus:ring-red-100 transition-all duration-200 bg-gray-50 focus:bg-white resize-none"
                              placeholder="Enter your address"
                            />
                          </div>

                          <div className="group">
                            <label className=" text-sm font-semibold text-gray-700 mb-2 flex items-center">
                              <FaPhone className="w-4 h-4 mr-2 text-orange-500" />
                              Emergency Contact
                            </label>
                            <input
                              type="tel"
                              value={profileData.emergency_contact}
                              onChange={(e) => setProfileData({ ...profileData, emergency_contact: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all duration-200 bg-gray-50 focus:bg-white"
                              placeholder="Enter emergency contact"
                            />
                          </div>

                          <div className="group">
                            <label className=" text-sm font-semibold text-gray-700 mb-2 flex items-center">
                              <FaUserShield className="w-4 h-4 mr-2 text-teal-500" />
                              Role
                            </label>
                            <input
                              type="text"
                              value={profileData.role}
                              onChange={(e) => setProfileData({ ...profileData, role: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 transition-all duration-200 bg-gray-50 focus:bg-white"
                              placeholder="Enter your role"
                            />
                          </div>
                        </div>

                        <div className="flex space-x-4 pt-6">
                          <button
                            onClick={handleProfileUpdate}
                            disabled={saving}
                            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center justify-center space-x-2 font-semibold"
                          >
                            {saving ? (
                              <Loader2 size={20} className="animate-spin" />
                            ) : (
                              <>
                                <FaSave className="w-4 h-4" />
                                <span>Save Changes</span>
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => setIsEditingProfile(false)}
                            className="px-6 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-200 flex items-center justify-center space-x-2 font-semibold text-gray-700"
                          >
                            <FaTimes className="w-4 h-4" />
                            <span>Cancel</span>
                          </button>
                        </div>
                      </>
                    ) : (
                      user && (
                        <div className="space-y-6">
                          <div className="grid grid-cols-1 gap-6">
                            <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-l-4 border-blue-500">
                              <label className=" text-sm font-semibold text-gray-600 mb-1 flex items-center">
                                <FaUser className="w-4 h-4 mr-2 text-blue-500" />
                                Full Name
                              </label>
                              <p className="text-lg font-medium text-gray-900">{user.name}</p>
                            </div>

                            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-l-4 border-green-500">
                              <label className="text-sm font-semibold text-gray-600 mb-1 flex items-center">
                                <FaEnvelope className="w-4 h-4 mr-2 text-green-500" />
                                Email Address
                              </label>
                              <p className="text-lg font-medium text-gray-900">{user.email}</p>
                            </div>

                            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-l-4 border-purple-500">
                              <label className="text-sm font-semibold text-gray-600 mb-1 flex items-center">
                                <FaPhone className="w-4 h-4 mr-2 text-purple-500" />
                                Phone Number
                              </label>
                              <p className="text-lg font-medium text-gray-900">{user.phone}</p>
                            </div>

                            <div className="p-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl border-l-4 border-teal-500">
                              <label className="text-sm font-semibold text-gray-600 mb-1 flex items-center">
                                <FaUserShield className="w-4 h-4 mr-2 text-teal-500" />
                                Role
                              </label>
                              <p className="text-lg font-medium text-gray-900 capitalize">{user.role?.label}</p>
                            </div>
                          </div>

                          <button
                            onClick={() => setIsEditingProfile(true)}
                            className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3 font-semibold text-lg"
                          >
                            <FaEdit className="w-5 h-5" />
                            <span>Edit Profile</span>
                          </button>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Other Settings */}
          <div className="space-y-8">
            {/* Security Settings */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white/20 rounded-xl">
                    <FaShieldAlt className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-white">Security</h2>
                </div>
              </div>
              <div className="p-4 space-y-2">
                {/* <div className="flex items-center justify-between p-2 bg-gray-50 rounded-xl">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">Two-Factor Authentication</label>
                    <p className="text-sm text-gray-500 mt-1">Add an extra layer of security</p>
                  </div>
                  <ToggleSwitch
                    checked={security.twoFactorEnabled}
                    onChange={() => handleSecurityChange('twoFactorEnabled')}
                  />
                </div> */}

                <div className="flex items-center justify-between p-2 bg-gray-50 rounded-xl">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">Login Alerts</label>
                    <p className="text-sm text-gray-500 mt-1">Get notified of new logins</p>
                  </div>
                  <ToggleSwitch
                    checked={security.loginAlerts}
                    onChange={() => handleSecurityChange('loginAlerts')}
                  />
                </div>

                {/* <div className="p-2 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border-l-4 border-yellow-500">
                  <label className="block text-sm font-semibold text-gray-600 mb-1">Last Login</label>
                  <p className="text-sm font-medium text-gray-900">{security.lastLogin}</p>
                </div> */}
              </div>
            </div>

            {/* Notification Settings */}
            {/* <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white/20 rounded-xl">
                    <FaBell className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-white">Notifications</h2>
                </div>
              </div>
              <div className="p-4 space-y-4">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-2 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <label className="text-sm font-semibold text-gray-700 capitalize cursor-pointer">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </label>
                    <ToggleSwitch
                      checked={value}
                      onChange={() => handleNotificationChange(key)}
                    />
                  </div>
                ))}
              </div>
            </div> */}

            {/* Language & Region Settings */}
            {/* <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-600 p-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white/20 rounded-xl">
                    <FaGlobe className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-white">Language & Region</h2>
                </div>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Language</label>
                  <select
                    value={languageSettings.language}
                    onChange={(e) => handleLanguageSettingsChange('language', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 transition-all duration-200 bg-gray-50"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Gujarati</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Time Zone</label>
                  <select
                    value={languageSettings.timezone}
                    onChange={(e) => handleLanguageSettingsChange('timezone', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 transition-all duration-200 bg-gray-50"
                  >
                    <option>IST (UTC+5:30)</option>
                    <option>UTC</option>
                    <option>EST (UTC-5)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date Format</label>
                  <select
                    value={languageSettings.dateFormat}
                    onChange={(e) => handleLanguageSettingsChange('dateFormat', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 transition-all duration-200 bg-gray-50"
                  >
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Currency</label>
                  <select
                    value={languageSettings.currency}
                    onChange={(e) => handleLanguageSettingsChange('currency', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 transition-all duration-200 bg-gray-50"
                  >
                    <option>INR</option>
                    <option>USD</option>
                    <option>EUR</option>
                  </select>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}