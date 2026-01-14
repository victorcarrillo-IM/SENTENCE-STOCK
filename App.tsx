import React, { useState } from 'react';
import SetupScreen from './components/SetupScreen';
import GameScreen from './components/GameScreen';
import { Team, GamePhase } from './types';
import { STOCKS } from './constants';

const App: React.FC = () => {
  const [phase, setPhase] = useState<GamePhase>('SETUP');
  const [teams, setTeams] = useState<Team[]>([]);
  const [currentStockIndex, setCurrentStockIndex] = useState(0);

  const handleStartGame = (configuredTeams: Team[]) => {
    setTeams(configuredTeams);
    setPhase('PLAYING');
  };

  const handleUpdateTeamBalance = (teamId: number, amount: number) => {
    setTeams(prevTeams => 
      prevTeams.map(team => 
        team.id === teamId 
          ? { ...team, balance: team.balance + amount }
          : team
      )
    );
  };

  const handleNext = () => {
    if (currentStockIndex < STOCKS.length - 1) {
      setCurrentStockIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStockIndex > 0) {
      setCurrentStockIndex(prev => prev - 1);
    }
  };

  return (
    <div className="font-sans antialiased text-slate-900">
      {phase === 'SETUP' && (
        <SetupScreen onStartGame={handleStartGame} />
      )}

      {phase === 'PLAYING' && (
        <GameScreen
          teams={teams}
          stock={STOCKS[currentStockIndex]}
          totalStocks={STOCKS.length}
          currentIndex={currentStockIndex}
          onNext={handleNext}
          onPrev={handlePrev}
          onUpdateTeamBalance={handleUpdateTeamBalance}
        />
      )}
    </div>
  );
};

export default App;