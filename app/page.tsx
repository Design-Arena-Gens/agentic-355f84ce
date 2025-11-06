"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [beneficiaries, setBeneficiaries] = useState(0);
  const [abha, setAbha] = useState(0);
  const [patients, setPatients] = useState(0);

  const targetBeneficiaries = 730742432;
  const targetAbha = 117830399;
  const targetPatients = 75316929;

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;

      setBeneficiaries(Math.floor(targetBeneficiaries * progress));
      setAbha(Math.floor(targetAbha * progress));
      setPatients(Math.floor(targetPatients * progress));

      if (step >= steps) {
        clearInterval(timer);
        setBeneficiaries(targetBeneficiaries);
        setAbha(targetAbha);
        setPatients(targetPatients);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => {
    return num.toLocaleString("en-IN");
  };

  const formatCrore = (num: number) => {
    return (num / 10000000).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="text-orange-600">
                <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="10" opacity="0.2"/>
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-blue-900">
                  National NCD Portal
                </h1>
                <p className="text-sm text-gray-600">
                  Ministry of Health and Family Welfare
                </p>
              </div>
            </div>
            <nav className="flex gap-4">
              <button className="px-4 py-2 text-blue-900 hover:bg-blue-50 rounded">
                Home
              </button>
              <button className="px-4 py-2 text-blue-900 hover:bg-blue-50 rounded">
                About Us
              </button>
              <button className="px-4 py-2 bg-blue-900 text-white rounded hover:bg-blue-800">
                Login
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            National Programme for Prevention and Control of NCDs
          </h2>
          <p className="text-lg opacity-90">
            Empowering healthcare through digital transformation
          </p>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-blue-900 mb-8 text-center">
            Status of National NCD Portal
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Beneficiaries */}
            <div className="bg-white rounded-lg shadow-lg p-6 text-center transform hover:scale-105 transition-transform">
              <div className="text-5xl mb-4">👥</div>
              <div className="counter mb-2">{formatCrore(beneficiaries)}</div>
              <div className="text-xl font-semibold text-gray-700 mb-2">Crore</div>
              <div className="text-sm text-gray-600">
                ({formatNumber(beneficiaries)})
              </div>
              <div className="mt-4 text-gray-700 font-medium">
                Beneficiaries Enrolled
              </div>
            </div>

            {/* ABHA Numbers */}
            <div className="bg-white rounded-lg shadow-lg p-6 text-center transform hover:scale-105 transition-transform">
              <div className="text-5xl mb-4">🆔</div>
              <div className="counter mb-2">{formatCrore(abha)}</div>
              <div className="text-xl font-semibold text-gray-700 mb-2">Crore</div>
              <div className="text-sm text-gray-600">
                ({formatNumber(abha)})
              </div>
              <div className="mt-4 text-gray-700 font-medium">
                ABHA Numbers Generated
              </div>
            </div>

            {/* Patients Under Treatment */}
            <div className="bg-white rounded-lg shadow-lg p-6 text-center transform hover:scale-105 transition-transform">
              <div className="text-5xl mb-4">🏥</div>
              <div className="counter mb-2">{formatCrore(patients)}</div>
              <div className="text-xl font-semibold text-gray-700 mb-2">Crore</div>
              <div className="text-sm text-gray-600">
                ({formatNumber(patients)})
              </div>
              <div className="mt-4 text-gray-700 font-medium">
                Patients Under Treatment
              </div>
              <div className="text-xs text-gray-500 mt-2">
                (Hypertension/Diabetes)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Adoption Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-blue-900 mb-8 text-center">
            Adoption of National NCD Portal
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-center text-white">
              <div className="text-6xl font-bold mb-2">31</div>
              <div className="text-lg">States/UTs</div>
              <div className="text-sm opacity-90 mt-2">Using the System</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg shadow-lg p-6 text-center text-white">
              <div className="text-6xl font-bold mb-2">0</div>
              <div className="text-lg">States</div>
              <div className="text-sm opacity-90 mt-2">Onboarding in Progress</div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-center text-white">
              <div className="text-6xl font-bold mb-2">5</div>
              <div className="text-lg">States</div>
              <div className="text-sm opacity-90 mt-2">Sending Aggregate Data via API</div>
            </div>
          </div>
        </div>
      </section>

      {/* About NCDs Section */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-blue-900 mb-6">
            About Non-Communicable Diseases (NCDs)
          </h3>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-700 mb-4">
              Non-Communicable Diseases (NCDs) are chronic conditions that are not passed from person to person.
              They include cardiovascular diseases, diabetes, cancer, chronic respiratory diseases, and mental health conditions.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-3xl mb-2">❤️</div>
                <div className="text-sm font-semibold">Cardiovascular</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl mb-2">🩺</div>
                <div className="text-sm font-semibold">Diabetes</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl mb-2">🎗️</div>
                <div className="text-sm font-semibold">Cancer</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl mb-2">🫁</div>
                <div className="text-sm font-semibold">Respiratory</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:underline">Home</a></li>
                <li><a href="#" className="hover:underline">About Us</a></li>
                <li><a href="#" className="hover:underline">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-sm">
                Ministry of Health and Family Welfare<br />
                Government of India
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Partners</h4>
              <p className="text-sm">
                National Health Mission<br />
                State Health Departments
              </p>
            </div>
          </div>
          <div className="border-t border-blue-800 mt-8 pt-6 text-center text-sm">
            <p>&copy; 2025 Ministry of Health and Family Welfare, Government of India</p>
            <p className="mt-2">Last updated: 27-08-2025</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
