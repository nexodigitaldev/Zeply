import React, { useState } from 'react';
import { X, Ruler } from 'lucide-react';

export default function ClothingShoesSizeGuideModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('shoes');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
        
        {/* Cabecera del Modal */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800">
              <Ruler size={18} />
            </div>
            <h3 className="font-black text-base text-slate-900">
              Guía Oficial de Tallas y Medidas
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-600 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Selector de Pestaña: Calzado vs Ropa */}
        <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('shoes')}
            className={`py-2 rounded-lg cursor-pointer transition ${
              activeTab === 'shoes'
                ? 'bg-white text-slate-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            👟 Tallas de Calzado (Sneakers)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('clothes')}
            className={`py-2 rounded-lg cursor-pointer transition ${
              activeTab === 'clothes'
                ? 'bg-white text-slate-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            👕 Tallas de Ropa (Streetwear)
          </button>
        </div>

        {/* Contenido según pestaña */}
        {activeTab === 'shoes' ? (
          <div className="space-y-3 text-xs">
            <p className="text-slate-600 leading-relaxed">
              <strong>Cómo medir tu pie:</strong> Coloca una hoja de papel en el suelo pegada a la pared. Apoya el talón contra la pared y marca la punta de tu dedo más largo. Mide la distancia en centímetros con una regla.
            </p>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-center border-collapse text-xs">
                <thead className="bg-slate-100 font-extrabold text-slate-800">
                  <tr>
                    <th className="p-2 border-b border-r border-slate-200">EUR / Col</th>
                    <th className="p-2 border-b border-r border-slate-200">US Hombre</th>
                    <th className="p-2 border-b border-r border-slate-200">US Mujer</th>
                    <th className="p-2 border-b border-slate-200">Largo (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr><td className="p-2 font-bold border-r border-slate-200">38</td><td className="border-r border-slate-200">6.0</td><td className="border-r border-slate-200">7.5</td><td className="font-semibold">24.0 cm</td></tr>
                  <tr><td className="p-2 font-bold border-r border-slate-200">39</td><td className="border-r border-slate-200">6.5</td><td className="border-r border-slate-200">8.0</td><td className="font-semibold">24.5 cm</td></tr>
                  <tr><td className="p-2 font-bold border-r border-slate-200">40</td><td className="border-r border-slate-200">7.5</td><td className="border-r border-slate-200">9.0</td><td className="font-semibold">25.5 cm</td></tr>
                  <tr className="bg-amber-50/70 font-bold"><td className="p-2 text-slate-950 border-r border-slate-200">41</td><td className="border-r border-slate-200">8.5</td><td className="border-r border-slate-200">10.0</td><td className="font-bold text-amber-900">26.5 cm</td></tr>
                  <tr><td className="p-2 font-bold border-r border-slate-200">42</td><td className="border-r border-slate-200">9.0</td><td className="border-r border-slate-200">10.5</td><td className="font-semibold">27.0 cm</td></tr>
                  <tr><td className="p-2 font-bold border-r border-slate-200">43</td><td className="border-r border-slate-200">10.0</td><td className="border-r border-slate-200">11.5</td><td className="font-semibold">28.0 cm</td></tr>
                  <tr><td className="p-2 font-bold border-r border-slate-200">44</td><td className="border-r border-slate-200">11.0</td><td className="border-r border-slate-200">12.5</td><td className="font-semibold">29.0 cm</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-xs">
            <p className="text-slate-600 leading-relaxed">
              <strong>Prendas Oversize y Regular:</strong> Nuestras prendas streetwear tienen un corte cómodo. Si prefieres un ajuste más ajustado al cuerpo, te recomendamos pedir una talla menos de la habitual.
            </p>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-center border-collapse text-xs">
                <thead className="bg-slate-100 font-extrabold text-slate-800">
                  <tr>
                    <th className="p-2 border-b border-r border-slate-200">Talla</th>
                    <th className="p-2 border-b border-r border-slate-200">Pecho (cm)</th>
                    <th className="p-2 border-b border-r border-slate-200">Largo (cm)</th>
                    <th className="p-2 border-b border-slate-200">Hombro (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr><td className="p-2 font-bold border-r border-slate-200">S</td><td className="border-r border-slate-200">96 - 102</td><td className="border-r border-slate-200">70</td><td className="font-semibold">48</td></tr>
                  <tr className="bg-amber-50/70 font-bold"><td className="p-2 text-slate-950 border-r border-slate-200">M</td><td className="border-r border-slate-200">102 - 108</td><td className="border-r border-slate-200">73</td><td className="font-bold text-amber-900">51</td></tr>
                  <tr><td className="p-2 font-bold border-r border-slate-200">L</td><td className="border-r border-slate-200">108 - 116</td><td className="border-r border-slate-200">76</td><td className="font-semibold">54</td></tr>
                  <tr><td className="p-2 font-bold border-r border-slate-200">XL</td><td className="border-r border-slate-200">116 - 124</td><td className="border-r border-slate-200">79</td><td className="font-semibold">57</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 bg-slate-950 text-white font-extrabold text-xs rounded-xl hover:bg-slate-800 cursor-pointer transition shadow-md"
        >
          Entendido, Volver a Comprar
        </button>

      </div>
    </div>
  );
}
