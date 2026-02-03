import { useState } from 'react';

export const usePortfolioData = (language) => {
  const translations = {
    es: {
      profile: "Estudiante de 2º DAM | Desarrollo de Aplicaciones Multiplataforma",
      subtitle: "Apasionado por el desarrollo de software y la optimización de procesos. Como futuro técnico en DAM, me enfoco en soluciones que conectan la lógica de servidor con interfaces intuitivas y de alto rendimiento.",
      projectsTitle: "Portafolio de Aplicaciones",
      deepDiveTitle: "¿Qué aporto como DAM Junior?",
      deepDiveDesc: "Mi formación en DAM me permite abordar proyectos desde una perspectiva integral, entendiendo el flujo de datos y la arquitectura necesaria para aplicaciones escalables.",
      contact: "¿Conectamos para tu próximo proyecto?",
      projects: [
        { id: 1, title: "Sistema de Gestión", desc: "Solución integral con persistencia de datos y lógica de negocio corporativa.", tags: ["React", "SQL", "Clean Code"] },
        { id: 2, title: "Conector de API", desc: "Capa de servicios para consumo eficiente de datos con manejo de hilos y asincronía.", tags: ["Axios", "Hooks", "Express"] },
        { id: 3, title: "App Multiplataforma", desc: "Interfaz responsiva diseñada para ofrecer una experiencia fluida en cualquier dispositivo.", tags: ["UX/UI", "Responsive", "Vite"] }
      ]
    },
    en: {
      profile: "2nd Year DAM Student | Multi-platform Application Development",
      subtitle: "Passionate about software development and process optimization. As a future DAM technician, I focus on solutions connecting server logic with intuitive, high-performance interfaces.",
      projectsTitle: "Application Portfolio",
      deepDiveTitle: "My Value as a Junior DAM?",
      deepDiveDesc: "My DAM training allows me to approach projects from an integral perspective, understanding data flow and the architecture needed for scalable apps.",
      contact: "Let's connect for your next project?",
      projects: [
        { id: 1, title: "Management System", desc: "Comprehensive solution with data persistence and corporate business logic.", tags: ["React", "SQL", "Clean Code"] },
        { id: 2, title: "API Connector", desc: "Service layer for efficient data consumption with async handling.", tags: ["Axios", "Hooks", "Express"] },
        { id: 3, title: "Multi-platform App", desc: "Responsive interface designed to provide a seamless experience across all devices.", tags: ["UX/UI", "Responsive", "Vite"] }
      ]
    }
  };

  return {
    content: translations[language],
    projects: translations[language].projects
  };
};