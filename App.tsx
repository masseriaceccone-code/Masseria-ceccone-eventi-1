
import React, { useState, useEffect } from 'react';
import { EventOrder, Course, TIME_SLOTS } from './types';
import { OrderForm } from './components/OrderForm';
import { MenuBuilder } from './components/MenuBuilder';
import { generateKitchenPDF } from './services/pdfService';
import { ChefHat, Download, RotateCcw, Save, History, Plus, Copy, Trash2, ChevronLeft } from 'lucide-react';

const STORAGE_KEY = 'masseria_ceccone_orders';

const createEmptyOrder = (): EventOrder => ({
  id: Date.now().toString(),
  clientName: '',
  eventDate: '',
  eventTime: '13:00',
  adults: 0,
  children: 0,
  paxCeliaci: 0,
  paxVegani: 0,
  paxVegetariani: 0,
  intolerances: '',
  courses: [
    { id: '1', title: 'Aperitivo & Antipasti', items: [''] },
    { id: '2', title: 'Primi Piatti', items: [''] },
    { id: '3', title: 'Secondi Piatti', items: [''] },
    { id: '4', title: 'Dessert & Torta', items: [''] }
  ],
  lastModified: Date.now()
});

const App: React.FC = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [showHistory, setShowHistory] = useState(false);
  const [savedOrders, setSavedOrders] = useState<EventOrder[]>([]);
  const [order, setOrder] = useState<EventOrder>(createEmptyOrder());

  // Carica ordini salvati all'avvio
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setSavedOrders(JSON.parse(stored));
      } catch (e) {
        console.error("Errore nel caricamento degli ordini", e);
      }
    }
  }, []);

  const handleUpdateOrder = (updates: Partial<EventOrder>) => {
    const updatedOrder = { ...order, ...updates, lastModified: Date.now() };
    setOrder(updatedOrder);
  };

  const saveOrder = () => {
    if (!order.clientName) {
      alert("Inserisci almeno il nome del cliente prima di salvare.");
      return;
    }
    const newSavedOrders = [...savedOrders.filter(o => o.id !== order.id), order];
    setSavedOrders(newSavedOrders);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newSavedOrders));
    alert("Ordine salvato in archivio.");
  };

  const loadOrder = (id: string) => {
    const selected = savedOrders.find(o => o.id === id);
    if (selected) {
      setOrder(selected);
      setShowHistory(false);
      setStep(1);
    }
  };

  const duplicateOrder = (id: string) => {
    const original = savedOrders.find(o => o.id === id);
    if (original) {
      const copy: EventOrder = {
        ...original,
        id: Date.now().toString(),
        clientName: `${original.clientName} (COPIA)`,
        lastModified: Date.now()
      };
      setOrder(copy);
      setShowHistory(false);
      setStep(1);
      alert("Copia creata correttamente.");
    }
  };

  const deleteOrder = (id: string) => {
    if (confirm("Sei sicuro di voler eliminare questo ordine dall'archivio?")) {
      const newSavedOrders = savedOrders.filter(o => o.id !== id);
      setSavedOrders(newSavedOrders);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSavedOrders));
      if (order.id === id) {
        setOrder(createEmptyOrder());
      }
    }
  };

  const startNewOrder = () => {
    if (confirm("Vuoi iniziare un nuovo ordine? Assicurati di aver salvato quello corrente.")) {
      setOrder(createEmptyOrder());
      setStep(1);
      setShowHistory(false);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      await generateKitchenPDF(order);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Si è verificato un errore durante la generazione del PDF.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      {/* Header */}
      <header className="bg-stone-900 text-stone-100 py-4 px-4 shadow-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-amber-600 p-2 rounded-full shadow-inner hidden sm:block">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white leading-tight">Masseria Ceccone</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-medium">Banqueting Manager</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className={`p-2 rounded-lg transition-colors flex items-center gap-2 ${showHistory ? 'bg-amber-600 text-white' : 'hover:bg-stone-800 text-stone-300'}`}
              title="Archivio Ordini"
            >
              <History className="w-5 h-5" />
              <span className="hidden md:inline text-sm font-medium">Archivio</span>
            </button>
            <button 
              onClick={saveOrder}
              className="p-2 hover:bg-stone-800 rounded-lg transition-colors text-stone-300 flex items-center gap-2"
              title="Salva in Archivio"
            >
              <Save className="w-5 h-5" />
              <span className="hidden md:inline text-sm font-medium">Salva</span>
            </button>
            <button 
              onClick={startNewOrder}
              className="p-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors flex items-center gap-2"
              title="Nuovo Ordine"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden md:inline text-sm font-medium">Nuovo</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow p-4 md:p-8 flex gap-8">
        {/* Sidebar Archivio (Condizionale) */}
        {showHistory && (
          <aside className="fixed inset-y-0 left-0 w-80 bg-white shadow-2xl z-[60] border-r border-stone-200 transform transition-transform duration-300 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-serif font-bold text-stone-800">Archivio Eventi</h3>
                <button onClick={() => setShowHistory(false)} className="p-1 hover:bg-stone-100 rounded">
                  <ChevronLeft className="w-6 h-6 text-stone-400" />
                </button>
              </div>
              
              <div className="space-y-4">
                {savedOrders.length === 0 ? (
                  <p className="text-stone-400 text-sm italic">Nessun ordine salvato.</p>
                ) : (
                  [...savedOrders].sort((a,b) => (b.lastModified || 0) - (a.lastModified || 0)).map(o => (
                    <div 
                      key={o.id} 
                      className={`p-4 rounded-xl border transition-all cursor-pointer group ${order.id === o.id ? 'border-amber-500 bg-amber-50' : 'border-stone-100 bg-white hover:border-stone-300 hover:shadow-sm'}`}
                      onClick={() => loadOrder(o.id)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">
                          {o.eventDate ? new Date(o.eventDate).toLocaleDateString() : 'Senza data'}
                        </span>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={(e) => {e.stopPropagation(); duplicateOrder(o.id)}} title="Copia/Duplica" className="p-1 text-stone-400 hover:text-amber-600"><Copy className="w-3 h-3" /></button>
                          <button onClick={(e) => {e.stopPropagation(); deleteOrder(o.id)}} title="Elimina" className="p-1 text-stone-400 hover:text-red-500"><Trash2 className="w-3 h-3" /></button>
                        </div>
                      </div>
                      <h4 className="font-bold text-stone-800 truncate">{o.clientName || 'Senza Nome'}</h4>
                      <div className="flex items-center gap-2 mt-2 text-[11px] text-stone-500">
                        <span>{o.adults + o.children} PAX</span>
                        <span>•</span>
                        <span>{o.eventTime}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </aside>
        )}

        {/* Content Area */}
        <div className="max-w-4xl mx-auto w-full">
          {/* Progress Stepper */}
          <div className="flex items-center justify-center mb-8 gap-4">
            <button 
              onClick={() => setStep(1)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                step === 1 ? 'bg-amber-600 text-white shadow-md' : 'bg-stone-200 text-stone-600'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-[10px]">1</span>
              Dati Evento
            </button>
            <div className="w-8 h-px bg-stone-300"></div>
            <button 
              disabled={!order.clientName}
              onClick={() => setStep(2)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                step === 2 ? 'bg-amber-600 text-white shadow-md' : 'bg-stone-200 text-stone-600'
              } ${!order.clientName ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <span className="w-6 h-6 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-[10px]">2</span>
              Menu Portate
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-200">
            {step === 1 ? (
              <div className="p-6 md:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-stone-800">Scheda Evento</h2>
                    <p className="text-stone-500">Configura le informazioni base della cerimonia.</p>
                  </div>
                  {order.lastModified && (
                    <span className="text-[10px] text-stone-400 uppercase tracking-widest hidden sm:block">
                      Ultima modifica: {new Date(order.lastModified).toLocaleTimeString()}
                    </span>
                  )}
                </div>
                <OrderForm order={order} onChange={handleUpdateOrder} onNext={() => setStep(2)} />
              </div>
            ) : (
              <div className="p-6 md:p-8">
                <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-6">
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-stone-800">Composizione Menu</h2>
                    <p className="text-stone-500 italic">Definisci l'ordine di uscita dei piatti in cucina.</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={handleDownloadPDF}
                      className="flex items-center justify-center gap-2 bg-stone-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-stone-800 transition-all shadow-lg active:scale-95"
                    >
                      <Download className="w-5 h-5" />
                      Genera PDF Cucina
                    </button>
                  </div>
                </div>
                <MenuBuilder courses={order.courses} onUpdate={(courses) => handleUpdateOrder({ courses })} />
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-6 text-center text-stone-400 text-[10px] uppercase tracking-widest font-medium">
        <p>© {new Date().getFullYear()} Masseria Ceccone • Gestione Banchettistica Professionale</p>
      </footer>
    </div>
  );
};

export default App;
