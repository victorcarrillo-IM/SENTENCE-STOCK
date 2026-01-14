import React, { useState, useEffect } from 'react';
import { X, DollarSign, Minus, Plus } from 'lucide-react';
import { Team } from '../types';

interface TransactionModalProps {
  team: Team | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateBalance: (teamId: number, amount: number) => void;
}

const TransactionModal: React.FC<TransactionModalProps> = ({ team, isOpen, onClose, onUpdateBalance }) => {
  const [amount, setAmount] = useState<string>('');
  const [operation, setOperation] = useState<'ADD' | 'SUBTRACT'>('ADD');

  useEffect(() => {
    if (isOpen) {
      setAmount('');
      setOperation('ADD');
    }
  }, [isOpen]);

  if (!isOpen || !team) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(amount.replace(/,/g, ''), 10);
    if (isNaN(val) || val <= 0) return;

    const finalAmount = operation === 'ADD' ? val : -val;
    onUpdateBalance(team.id, finalAmount);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
        <div className="bg-wallstreet-800 p-4 flex justify-between items-center">
          <h3 className="text-white font-serif font-bold text-xl">Audit Ledger: {team.name}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="text-center">
            <p className="text-sm text-slate-500 mb-1">Current Balance</p>
            <p className="text-3xl font-bold text-wallstreet-900">${team.balance.toLocaleString()}</p>
          </div>

          <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setOperation('ADD')}
              className={`flex-1 py-2 rounded-md font-medium text-sm transition-colors flex items-center justify-center gap-2 ${
                operation === 'ADD' 
                  ? 'bg-green-600 text-white shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Plus className="w-4 h-4" /> Add Funds
            </button>
            <button
              type="button"
              onClick={() => setOperation('SUBTRACT')}
              className={`flex-1 py-2 rounded-md font-medium text-sm transition-colors flex items-center justify-center gap-2 ${
                operation === 'SUBTRACT' 
                  ? 'bg-red-600 text-white shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Minus className="w-4 h-4" /> Deduct Funds
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <DollarSign className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="block w-full pl-10 pr-4 py-3 border-slate-300 rounded-lg focus:ring-wallstreet-800 focus:border-wallstreet-800 sm:text-lg border"
              placeholder="Amount"
              autoFocus
            />
          </div>

          <button
            type="submit"
            className="w-full bg-wallstreet-900 hover:bg-wallstreet-800 text-white font-bold py-3 rounded-lg transition-colors"
          >
            Confirm Transaction
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;