import React from 'react';

export const TechnicalDeepDive = () => {
  return (
    <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl my-10">
      <h3 className="text-2xl font-bold mb-4 border-b border-slate-700 pb-2 text-blue-400">
        Proyecto Técnico Principal: Deep Dive
      </h3>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <p className="text-slate-300 mb-4 italic">"Explico mi código a un reclutador" [cite: 67]</p>
          <ul className="space-y-2">
            <li>✅ <strong>Arquitectura:</strong> Estructura basada en components/ y hooks/[cite: 45].</li>
            <li>✅ <strong>Estado:</strong> Gestión de estado funcional con React Hooks[cite: 61, 65].</li>
            <li>✅ <strong>Interfaz:</strong> Diseño responsive y accesible con Tailwind CSS[cite: 59].</li>
          </ul>
        </div>
        <div className="bg-slate-800 p-4 rounded-lg font-mono text-sm">
          <p className="text-green-400">// Decisión Técnica</p>
          <p>"Elegí React por su capacidad de componentización, permitiendo escalar la UI sin perder performance"[cite: 72, 73].</p>
        </div>
      </div>
    </div>
  );
};