/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  ChevronLeft, 
  Eye, 
  EyeOff, 
  Copy, 
  Trash2, 
  Check, 
  ShieldCheck,
  Palette
} from 'lucide-react';
import { Account, ThemeColor, THEMES } from './types';

export default function App() {
  const [accounts, setAccounts] = useState<Account[]>(() => {
    const saved = localStorage.getItem('vaulty_accounts');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [theme, setTheme] = useState<ThemeColor>(() => {
    return (localStorage.getItem('vaulty_theme') as ThemeColor) || 'indigo';
  });

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('vaulty_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem('vaulty_theme', theme);
  }, [theme]);

  const currentTheme = THEMES[theme];

  const filteredAccounts = useMemo(() => {
    return accounts.filter(acc => 
      acc.website.toLowerCase().includes(searchQuery.toLowerCase())
    ).sort((a, b) => b.createdAt - a.createdAt);
  }, [accounts, searchQuery]);

  const selectedAccount = useMemo(() => 
    accounts.find(acc => acc.id === selectedId), 
  [accounts, selectedId]);

  const handleAddAccount = () => {
    const newAccount: Account = {
      id: crypto.randomUUID(),
      website: '新网站',
      username: '',
      password: '',
      createdAt: Date.now(),
    };
    setAccounts([newAccount, ...accounts]);
    setSelectedId(newAccount.id);
  };

  const handleUpdateAccount = (id: string, updates: Partial<Account>) => {
    setAccounts(accounts.map(acc => acc.id === id ? { ...acc, ...updates } : acc));
  };

  const handleDeleteAccount = (id: string) => {
    if (confirm('确定要删除这个账号吗？')) {
      setAccounts(accounts.filter(acc => acc.id !== id));
      setSelectedId(null);
    }
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopyFeedback(type);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${currentTheme.bg} p-4 md:p-8 flex justify-center`}>
      <div className="w-full max-w-md relative">
        
        {/* Header */}
        <header className="mb-8 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-xl ${currentTheme.primary} text-white shadow-lg`}>
                <ShieldCheck size={24} />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-800">Vaulty</h1>
            </div>
            
            {/* Theme Selector */}
            <div className="flex items-center gap-1.5 bg-white/50 p-1.5 rounded-full border border-white/50 shadow-sm">
              {(Object.keys(THEMES) as ThemeColor[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`w-6 h-6 rounded-full transition-all duration-300 ${THEMES[t].primary} ${
                    theme === t ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : 'opacity-60 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>

          {!selectedId && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="搜索网站..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/80 border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-slate-200 outline-none transition-all"
              />
            </div>
          )}
        </header>

        <main>
          <AnimatePresence mode="wait">
            {!selectedId ? (
              <motion.div
                key="list"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-3"
              >
                {filteredAccounts.length > 0 ? (
                  filteredAccounts.map((acc) => (
                    <motion.button
                      layoutId={acc.id}
                      key={acc.id}
                      onClick={() => setSelectedId(acc.id)}
                      className="w-full p-5 glass-card rounded-2xl flex items-center justify-between group hover:scale-[1.02] transition-transform text-left"
                    >
                      <span className="text-lg font-semibold text-slate-700">{acc.website}</span>
                      <div className={`opacity-0 group-hover:opacity-100 transition-opacity ${currentTheme.accent}`}>
                        <ChevronLeft className="rotate-180" size={20} />
                      </div>
                    </motion.button>
                  ))
                ) : (
                  <div className="text-center py-12 text-slate-400">
                    <p>没有找到账号</p>
                  </div>
                )}
                
                {/* Add Button */}
                <button
                  onClick={handleAddAccount}
                  className={`fixed bottom-8 right-8 md:absolute md:bottom-0 md:right-0 w-14 h-14 rounded-2xl ${currentTheme.primary} text-white shadow-xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center`}
                >
                  <Plus size={28} />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="detail"
                layoutId={selectedId}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card rounded-3xl overflow-hidden"
              >
                <div className="p-6">
                  <button 
                    onClick={() => setSelectedId(null)}
                    className="mb-6 p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <div className="space-y-6">
                    {/* Website Name */}
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 block">网站名称</label>
                      <input
                        type="text"
                        value={selectedAccount?.website}
                        onChange={(e) => handleUpdateAccount(selectedId, { website: e.target.value })}
                        className="text-2xl font-bold text-slate-800 bg-transparent border-none focus:ring-0 w-full p-0"
                        placeholder="网站名称"
                      />
                    </div>

                    {/* Username */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 block">账号 / 邮箱</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={selectedAccount?.username}
                          onChange={(e) => handleUpdateAccount(selectedId, { username: e.target.value })}
                          className="flex-1 bg-transparent border-none focus:ring-0 text-slate-700 font-medium p-0"
                          placeholder="输入账号"
                        />
                        <button 
                          onClick={() => copyToClipboard(selectedAccount?.username || '', 'user')}
                          className="p-2 hover:bg-white rounded-lg transition-colors text-slate-400 hover:text-slate-600"
                        >
                          {copyFeedback === 'user' ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                        </button>
                      </div>
                    </div>

                    {/* Password */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 block">密码</label>
                      <div className="flex items-center gap-2">
                        <PasswordField 
                          value={selectedAccount?.password || ''} 
                          onChange={(val) => handleUpdateAccount(selectedId, { password: val })}
                        />
                        <button 
                          onClick={() => copyToClipboard(selectedAccount?.password || '', 'pass')}
                          className="p-2 hover:bg-white rounded-lg transition-colors text-slate-400 hover:text-slate-600"
                        >
                          {copyFeedback === 'pass' ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                        </button>
                      </div>
                    </div>

                    {/* Delete Button */}
                    <div className="pt-4 border-t border-slate-100 flex justify-center">
                      <button
                        onClick={() => handleDeleteAccount(selectedId)}
                        className="flex items-center gap-2 text-rose-500 hover:text-rose-600 font-medium transition-colors py-2 px-4 rounded-xl hover:bg-rose-50"
                      >
                        <Trash2 size={18} />
                        <span>删除此账号</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function PasswordField({ value, onChange }: { value: string, onChange: (val: string) => void }) {
  const [show, setShow] = useState(false);

  return (
    <div className="flex-1 flex items-center gap-2">
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-transparent border-none focus:ring-0 text-slate-700 font-mono p-0"
        placeholder="输入密码"
      />
      <button 
        onClick={() => setShow(!show)}
        className="p-2 hover:bg-white rounded-lg transition-colors text-slate-400 hover:text-slate-600"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
