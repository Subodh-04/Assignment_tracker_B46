import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut } from 'lucide-react';
import Button from '../components/Button';
import SubjectDetail from '../components/SubjectDetail';
import ExpiredAssignment from '../components/ExpiredAssignments';

function Main() {
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState({ name: 'Java' });


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold text-gray-800">Assignment Tracker</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Subject Selector */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Select Subject</h2>
        <div className="flex flex-wrap gap-4 mb-8">
          {['Java', 'Python', 'WebTech', 'Agile', 'AIML'].map(subject => (
            <button
              key={subject}
              className={`px-6 py-2 rounded-xl font-semibold transition-all duration-200 ${
                selectedSubject.name === subject
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-blue-400 hover:text-white'
              }`}
              onClick={() => setSelectedSubject({ name: subject })}
            >
              {subject}
            </button>
          ))}
        </div>

        {/* Subject Detail */}
        <SubjectDetail/>

        {/* Expired Assignments */}
        <div className="mt-16">
          <ExpiredAssignments/>
        </div>
      </div>
    </div>
  );
}

export default Main;
