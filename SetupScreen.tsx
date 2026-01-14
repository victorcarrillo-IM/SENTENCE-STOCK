import React, { useState } from 'react';
import { Briefcase, ArrowRight } from 'lucide-react';
import { INITIAL_CAPITAL } from '../constants';
import { Team } from '../types';

interface SetupScreenProps {
  onStartGame: (teams: Team[]) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onStartGame }) => {
  const [teamNames, setTeamNames] = useState<string[]>(['Alpha Capital', 'Beta Ventures', 'Gamma Holdings', 'Delta Corp']);

  const handleNameChange = (index: number, value: string) => {
    const newNames = [...teamNames];
    newNames[index] = value;
    setTeamNames(newNames);
  };

  const handleStart = () => {
    const teams: Team[] = teamNames.map((name, index) => ({
      id: index,
      name: name || `Firm ${index + 1}`,
      balance: INITIAL_CAPITAL
    }));
    onStartGame(teams);
  };

  return (
    <div className="min-h-screen bg-wallstreet-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden max-w-2xl w-full">
        <div className="bg-wallstreet-800 p-8 text-center border-b-4 border-wallstreet-gold">
          <div className="flex justify-center mb-4">
            <div className="bg-wallstreet-gold p-3 rounded-full">
              <Briefcase className="w-8 h-8 text-wallstreet-900" />
            </div>
          </div>
          <h1 className="text-4xl font-serif font-bold text-white mb-2">Grammar Hedge Fund</h1>
          <p className="text-slate-300">Register Investment Firms</p>
        </div>

        <div className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teamNames.map((name, index) => (
              <div key={index} className="space-y-2">
                <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wider">
                  Investment Firm {index + 1}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => handleNameChange(index, e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-wallstreet-gold focus:ring-2 focus:ring-wallstreet-gold/20 outline-none transition-all font-serif text-lg text-wallstreet-900"
                  placeholder={`Enter name for Team ${index + 1}`}
                />
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-100">
             <button
              onClick={handleStart}
              className="w-full group flex items-center justify-center gap-3 bg-wallstreet-900 hover:bg-wallstreet-800 text-white font-semibold py-4 rounded-lg transition-all transform active:scale-[0.99]"
            >
              <span>Open the Market</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SetupScreen;