import { useState } from 'react';

export const useProjects = () => {
  const [projects] = useState([
    {
      id: 1,
      title: "Sistema de Gestión Multiplataforma",
      desc: "Desarrollo de una solución integral con persistencia de datos y lógica de negocio centralizada para entornos corporativos.",
      tags: ["React", "SQL / NoSQL", "Clean Code"],
      metrics: "Arquitectura Robusta"
    },
    {
      id: 2,
      title: "Interface & API Connector",
      desc: "Implementación de una capa de servicios para el consumo eficiente de datos externos con manejo avanzado de hilos y asincronía.",
      tags: ["Axios", "Hooks", "Express"],
      metrics: "99 Lighthouse Score"
    },
    {
      id: 3,
      title: "App Móvil de Gestión (Hybrid)",
      desc: "Prototipo funcional enfocado en la usabilidad y diseño responsivo para dispositivos móviles y tablets.",
      tags: ["UX/UI", "Responsive", "Vite"],
      metrics: "Mobile First"
    }
  ]);
  return { projects };
};