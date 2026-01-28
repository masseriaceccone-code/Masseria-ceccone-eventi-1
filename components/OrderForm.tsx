
import React from 'react';
import { EventOrder, TIME_SLOTS } from '../types';
import { User, Calendar, Clock, Users, AlertCircle, ArrowRight, Ban, Salad, Leaf } from 'lucide-react';

interface OrderFormProps {
  order: EventOrder;
  onChange: (updates: Partial<EventOrder>) => void;
  onNext: () => void;
}

export const OrderForm: React.FC<OrderFormProps> = ({ order, onChange, onNext }) => {
  return (
    <div className="space-y-8">
      {/* Basic Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-stone-700">
            <User className="w-4 h-4 text-amber-600" /> Nome Cliente / Evento
          </label>
          <input
            type="text"
            value={order.clientName}
            onChange={(e) => onChange({ clientName: e.target.value })}
            placeholder="es. Matrimonio Rossi"
            className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-stone-700">
            <Calendar className="w-4 h-4 text-amber-600" /> Data Evento
          </label>
          <input
            type="date"
            value={order.eventDate}
            onChange={(e) => onChange({ eventDate: e.target.value })}
            className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-stone-700">
            <Clock className="w-4 h-4 text-amber-600" /> Orario
          </label>
          <select
            value={order.eventTime}
            onChange={(e) => onChange({ eventTime: e.target.value })}
            className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
          >
            {TIME_SLOTS.map(time => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-stone-700">
              <Users className="w-4 h-4 text-amber-600" /> Adulti
            </label>
            <input
              type="number"
              min="0"
              value={order.adults}
              onChange={(e) => onChange({ adults: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-stone-700">
              <Users className="w-4 h-4 text-stone-400" /> Bambini
            </label>
            <input
              type="number"
              min="0"
              value={order.children}
              onChange={(e) => onChange({ children: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Intolerances Section */}
      <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-100 space-y-6">
        <div className="flex items-center gap-2 border-b border-amber-100 pb-3">
          <Ban className="w-5 h-5 text-amber-600" />
          <h3 className="font-serif font-bold text-stone-800 uppercase tracking-wider text-sm">Dettagli Dietetici & Intolleranze</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-stone-600 uppercase">
              <Ban className="w-3 h-3 text-red-500" /> Celiaci (GF)
            </label>
            <input
              type="number"
              min="0"
              value={order.paxCeliaci}
              onChange={(e) => onChange({ paxCeliaci: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-stone-600 uppercase">
              <Leaf className="w-3 h-3 text-green-600" /> Vegani
            </label>
            <input
              type="number"
              min="0"
              value={order.paxVegani}
              onChange={(e) => onChange({ paxVegani: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-stone-600 uppercase">
              <Salad className="w-3 h-3 text-emerald-500" /> Vegetariani
            </label>
            <input
              type="number"
              min="0"
              value={order.paxVegetariani}
              onChange={(e) => onChange({ paxVegetariani: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-stone-600 uppercase">
            <AlertCircle className="w-3 h-3 text-stone-400" /> Altre Allergie / Note Specifiche
          </label>
          <textarea
            value={order.intolerances}
            onChange={(e) => onChange({ intolerances: e.target.value })}
            rows={2}
            placeholder="es. 1 Allergico ai crostacei, no aglio per il cliente..."
            className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all resize-none text-sm"
          />
        </div>
      </div>

      <button
        onClick={onNext}
        disabled={!order.clientName}
        className="w-full md:w-auto ml-auto flex items-center justify-center gap-2 bg-amber-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-amber-700 transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Configura Menu
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};
