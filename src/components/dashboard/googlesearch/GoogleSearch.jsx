import React, { useEffect, useState } from 'react';
import { BarChart3, History, TrendingUp, Droplets, Thermometer, CloudRain, FileText } from 'lucide-react';
import Results from './Results';
import AnalysisHistory from './History';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFarms } from '../../../redux/slice/farmSlice';
import axios from 'axios';
import { agricoreCropazeApi } from '../../../api/axios';
import { LuLoader } from 'react-icons/lu';
import toast from 'react-hot-toast';

export default function FieldGuardianGEE() {
  const [activeTab, setActiveTab] = useState('analysis');
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [formData, setFormData] = useState({
    farm_slug: '',
    date: '',
  });
  const [showResults, setShowResults] = useState(false);
  const dispatch = useDispatch()
  const {farms} = useSelector((state)=> state.farms)

  useEffect(()=> {
    dispatch(fetchFarms())
  },[])

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAnalyze = () => {
    if (formData.farm_slug && formData.date && formData.fieldSize) {
      setShowResults(true);
      setActiveTab('results');
    }
  };

  const MetricCard = ({ icon: Icon, title, value, unit, status, description, historicalAvg, progress }) => (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-5 h-5 text-gray-600" />
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
      </div>
      <div className="flex items-end justify-between mb-3">
        <div className="text-3xl font-bold text-gray-900">{value}{unit}</div>
        {status && (
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            status === 'healthy' 
              ? 'bg-green-100 text-green-700' 
              : status === 'moderate'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {status} {status === 'healthy' && '✓'}
          </span>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
        <div 
          className={`h-2 rounded-full ${
            status === 'healthy' 
              ? 'bg-green-500' 
              : status === 'moderate'
              ? 'bg-yellow-500'
              : 'bg-red-500'
          }`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="text-xs text-gray-500">
        <div>{description}</div>
        <div>Historical avg: {historicalAvg}</div>
      </div>
    </div>
  );

  const handleGoogle = async (e) => {
    const token = localStorage.getItem("token")
e.preventDefault()
    try {
      setLoading(true)
      const res = await agricoreCropazeApi.post("/farms/v1/get-insights", formData,{
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setData(res?.data?.data)
      setLoading(false)
      setShowResults(true)
      setActiveTab('results');
      setFormData({
        farm_slug: "",
        date: ""
      })
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-700 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21l18-18M3 21v-6m0 6h6m12-18v6m0-6h-6" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Field Guardian GEE</h1>
          </div>
          <p className="text-gray-600">
            Analyze your agricultural fields using Google Earth Engine data. Get insights on crop health, soil conditions, and environmental metrics.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-[#f5f8f2] border-b border-gray-200 p-2 rounded-md m-2">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 justify-between">
            <button
              onClick={() => setActiveTab('analysis')}
              className={`flex items-center w-full gap-2 px-6 py-3 justify-center font-medium transition-colors rounded-md mx-auto ${
                activeTab === 'analysis'
                  ? 'text-green-700 border-b-2 border-green-700 bg-white'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Analysis
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className={`flex items-center w-full gap-2 px-6 justify-center py-3 font-medium transition-colors rounded-md mx-auto ${
                activeTab === 'results'
                  ? 'text-green-700 border-b-2 border-green-700 bg-white'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Results
            </button>
            {/* <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 w-full justify-center px-6 py-3 font-medium transition-colors rounded-md mx-auto ${
                activeTab === 'history'
                  ? 'text-green-700 border-b-2 border-green-700 bg-white'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <History className="w-5 h-5" />
              History
            </button> */}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'analysis' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Field Analysis</h2>
            </div>
            <p className="text-gray-600 mb-8">
              Enter your field coordinates and size to analyze crop health, soil conditions, and environmental metrics.
            </p>

            <form onSubmit={handleGoogle} className="flex flex-col w-full gap-3">
              <div className='flex justify-between items-center gap-3 flex-col md:flex-row'>
              <div className='w-full'>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Select Farm
                </label>
                <select
                        name="farm_slug"
                        value={formData.farm_slug}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 px-4 py-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                    >
                        <option value="">Farm name</option>
                        {farms.map((farm, idx) => (
                            <option key={idx} value={farm.slug}>
                                {farm.name}
                            </option>
                        ))}
                    </select>
              </div>
              <div className='w-full'>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Date 
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  placeholder="select date"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                />
              </div>
              </div>
            <button
              className="w-full md:w-[50%] mx-auto bg-green-700 hover:bg-green-800 text-white font-semibold py-4 rounded-lg transition-colors"
            >
              {
                loading ? <div className='flex justify-center items-center gap-2'><LuLoader className='animate-spin'/> please wait...</div> :"Analyze Field"
              }
              
            </button>
          
            </form>
            
          </div>
        )}

        {activeTab === 'results' && showResults && (
          <Results data={data}/>
        )}

        {activeTab === 'results' && !showResults && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Analysis Results</h3>
            <p className="text-gray-600 mb-6">
              Please go to the Analysis tab and submit your field coordinates to see results.
            </p>
            <button
              onClick={() => setActiveTab('analysis')}
              className="bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Go to Analysis
            </button>
          </div>
        )}
          {
            activeTab === "history" && showResults && (
              <>
              <AnalysisHistory/>
              </>
            )
          }
        {activeTab === 'history' && !showResults &&  (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No History Available</h3>
            <p className="text-gray-600">
              Your analysis history will appear here once you start analyzing fields.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}