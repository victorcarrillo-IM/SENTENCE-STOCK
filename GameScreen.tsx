import React, { useState } from 'react';
import { 
  ArrowLeft, ArrowRight, Gavel, Eye, EyeOff, 
  TrendingUp, TrendingDown, CheckCircle, XCircle, AlertCircle, Edit3
} from 'lucide-react';
import { Team, Stock, StockType } from '../types';
import TransactionModal from './TransactionModal';

interface GameScreenProps {
  teams: Team[];
  stock: Stock;
  totalStocks: number;
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onUpdateTeamBalance: (teamId: number, amount: number) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({
  teams,
  stock,
  totalStocks,
  currentIndex,
  onNext,
  onPrev,
  onUpdateTeamBalance,
}) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [selectedBuyerId, setSelectedBuyerId] = useState<number | ''>('');
  const [bidAmount, setBidAmount] = useState<string>('');
  const [transactionProcessed, setTransactionProcessed] = useState(false);
  const [editTeamModal, setEditTeamModal] = useState<Team | null>(null);

  // Reset local state when stock changes
  React.useEffect(() => {
    setIsRevealed(false);
    setSelectedBuyerId('');
    setBidAmount('');
    setTransactionProcessed(false);
  }, [stock.id]);

  const handleReveal = () => {
    setIsRevealed(true);
    
    // Auto-process the transaction if a buyer and amount were set but not processed
    if (selectedBuyerId !== '' && bidAmount && !transactionProcessed) {
      processTransaction();
    }
  };

  const processTransaction = () => {
    if (selectedBuyerId === '' || !bidAmount) return;
    
    const amount = parseInt(bidAmount, 10);
    if (isNaN(amount)) return;

    // Logic: If Good Stock -> Add Amount (Profit). If Bad Stock -> Subtract Amount (Loss).
    const isGood = stock.type === StockType.GOOD;
    const adjustment = isGood ? amount : -amount;

    onUpdateTeamBalance(selectedBuyerId, adjustment);
    setTransactionProcessed(true);
  };

  const getBuyerName = () => {
    if (selectedBuyerId === '') return null;
    return teams.find(t => t.id === selectedBuyerId)?.name;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* --- Scoreboard Header --- */}
      <header className="bg-wallstreet-900 text-white shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-serif font-bold text-wallstreet-gold">Market Ticker</h2>
            <span className="text-xs text-slate-400 uppercase tracking-widest">Live Updates</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {teams.map((team) => (
              <div 
                key={team.id} 
                className="bg-wallstreet-800 rounded px-3 py-2 border-l-4 border-wallstreet-gold flex justify-between items-center group cursor-pointer hover:bg-wallstreet-700 transition-colors"
                onClick={() => setEditTeamModal(team)}
                title="Click to adjust funds manually"
              >
                <div>
                  <div className="text-xs text-slate-400 truncate max-w-[100px]">{team.name}</div>
                  <div className={`font-mono font-bold ${team.balance < 0 ? 'text-red-400' : 'text-white'}`}>
                    ${team.balance.toLocaleString()}
                  </div>
                </div>
                <Edit3 className="w-4 h-4 text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="flex-1 max-w-5xl mx-auto w-full p-4 md:p-8 flex flex-col gap-8">
        
        {/* Progress */}
        <div className="flex justify-between items-center text-slate-500 font-medium">
          <span>Stock {currentIndex + 1} of {totalStocks}</span>
          <span className="bg-slate-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-slate-600">
            {isRevealed ? (stock.type === StockType.GOOD ? 'Bull Market' : 'Bear Market') : 'IPO Stage'}
          </span>
        </div>

        {/* --- The Stock Card --- */}
        <div className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 border border-slate-200 ${isRevealed ? (stock.type === StockType.GOOD ? 'ring-4 ring-green-100' : 'ring-4 ring-red-100') : ''}`}>
          
          {/* Sentence Display */}
          <div className="p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-4xl font-serif leading-tight text-wallstreet-900 mb-6">
              "{stock.sentence}"
            </h3>
            
            {!isRevealed ? (
               <div className="inline-flex items-center gap-2 text-wallstreet-gold font-bold uppercase tracking-widest text-sm animate-pulse">
                  <Gavel className="w-5 h-5" /> Bidding Open
               </div>
            ) : (
               <div className={`inline-flex items-center gap-2 font-bold text-lg px-6 py-2 rounded-full ${stock.type === StockType.GOOD ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {stock.type === StockType.GOOD ? (
                    <><CheckCircle className="w-6 h-6" /> GOOD STOCK</>
                  ) : (
                    <><XCircle className="w-6 h-6" /> BAD STOCK</>
                  )}
               </div>
            )}
          </div>

          {/* Reveal Section (Explanation) */}
          {isRevealed && (
            <div className={`p-8 border-t ${stock.type === StockType.GOOD ? 'bg-green-50/50 border-green-100' : 'bg-red-50/50 border-red-100'} animate-fade-in-up`}>
              <div className="flex flex-col md:flex-row gap-6">
                 <div className="flex-shrink-0">
                    {stock.type === StockType.GOOD ? 
                      <TrendingUp className="w-12 h-12 text-green-600" /> : 
                      <TrendingDown className="w-12 h-12 text-red-600" />
                    }
                 </div>
                 <div className="space-y-3">
                    <h4 className="font-bold text-lg text-slate-800">Analyst Report</h4>
                    <p className="text-slate-700">{stock.explanation}</p>
                    
                    {stock.correction && (
                      <div className="mt-4 p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
                        <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Correction</span>
                        <p className="font-medium text-wallstreet-900">{stock.correction}</p>
                      </div>
                    )}
                 </div>
              </div>

              {/* Transaction Result Receipt */}
              {transactionProcessed && getBuyerName() && (
                 <div className="mt-6 pt-6 border-t border-slate-200/60 flex items-center justify-between text-sm">
                    <span className="text-slate-500">Transaction Log:</span>
                    <span className="font-mono font-medium">
                      {getBuyerName()} {stock.type === StockType.GOOD ? 'gained' : 'lost'} ${parseInt(bidAmount).toLocaleString()}
                    </span>
                 </div>
              )}
            </div>
          )}
        </div>

        {/* --- Action Controls --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left: Navigation */}
          <div className="flex items-center justify-center lg:justify-start gap-4 order-3 lg:order-1">
            <button 
              onClick={onPrev} 
              disabled={currentIndex === 0}
              className="p-3 rounded-full hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-slate-600"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <span className="font-mono text-slate-400">NAVIGATE</span>
            <button 
              onClick={onNext} 
              disabled={currentIndex === totalStocks - 1}
              className="p-3 rounded-full hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-slate-600"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          {/* Center: Transaction Input (Only visible if not revealed or processed) */}
          <div className="lg:col-span-1 order-1 lg:order-2">
            {!transactionProcessed && (
              <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">
                  <Gavel className="w-4 h-4" /> Auction Block
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <select 
                    value={selectedBuyerId}
                    onChange={(e) => setSelectedBuyerId(Number(e.target.value))}
                    disabled={isRevealed}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-wallstreet-gold outline-none"
                  >
                    <option value="">Select Buyer...</option>
                    {teams.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Bid Amount"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    disabled={isRevealed}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-wallstreet-gold outline-none"
                  />
                </div>
              </div>
            )}
            {transactionProcessed && (
               <div className="h-full flex items-center justify-center text-slate-400 text-sm font-medium italic order-1 lg:order-2">
                  Transaction Closed
               </div>
            )}
          </div>

          {/* Right: Reveal Button */}
          <div className="flex items-center justify-center lg:justify-end order-2 lg:order-3">
            {!isRevealed ? (
              <button 
                onClick={handleReveal}
                className="flex items-center gap-3 bg-wallstreet-gold hover:bg-yellow-500 text-wallstreet-900 font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <Eye className="w-5 h-5" />
                <span>Reveal Market Data</span>
              </button>
            ) : (
              <button 
                disabled
                className="flex items-center gap-3 bg-slate-200 text-slate-400 font-bold px-8 py-4 rounded-lg cursor-not-allowed"
              >
                <EyeOff className="w-5 h-5" />
                <span>Data Revealed</span>
              </button>
            )}
          </div>
        </div>
      </main>
      
      {/* Manual Adjustment Modal */}
      <TransactionModal 
        team={editTeamModal}
        isOpen={!!editTeamModal}
        onClose={() => setEditTeamModal(null)}
        onUpdateTeamBalance={onUpdateTeamBalance}
      />
    </div>
  );
};

export default GameScreen;