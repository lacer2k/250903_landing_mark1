# Ultra Modern Landing Page ft. Supabase

[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-blue?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-green?style=for-the-badge&logo=supabase)](https://supabase.io/)

Una landing page moderna e visivamente d'impatto con un modulo di iscrizione per catturare le informazioni degli utenti e inviarle a Supabase, ispirata al design XLANDER.

---

## 📖 Indice

- [✨ Funzionalità](#-funzionalità)
- [🚀 Stack Tecnologico](#-stack-tecnologico)
- [📂 Struttura del Progetto](#-struttura-del-progetto)
- [🛠️ Guida all'Installazione](#️-guida-allinstallazione)
  - [Prerequisiti](#prerequisiti)
  - [Configurazione di Supabase](#configurazione-di-supabase)
  - [Variabili d'Ambiente (Obbligatorie)](#variabili-dambiente-obbligatorie)
- [🏃 Esecuzione del Progetto](#-esecuzione-del-progetto)
- [🤝 Contribuire](#-contribuire)
- [📄 Licenza](#-licenza)

---

## ✨ Funzionalità

- **🎨 Design Moderno e Responsivo**: Un'interfaccia utente elegante con tema scuro che si adatta a tutte le dimensioni dello schermo.
- **🌌 Sfondo Dinamico**: Un'immagine di sfondo sfocata e in scala di grigi con un pattern a punti sovrapposto per un'atmosfera high-tech.
- **🧩 Componenti Riutilizzabili**: L'interfaccia utente è suddivisa in componenti React logici e riutilizzabili per una migliore manutenibilità.
- **📝 Modulo di Iscrizione Interattivo**: Un modulo intuitivo con validazione lato client, stati di caricamento e feedback chiari per successo ed errore.
- **🔒 Integrazione con Supabase**: Cattura i dati di registrazione degli utenti e li salva su un backend Supabase.

## 🚀 Stack Tecnologico

- **Frontend**:
  - [React](https://reactjs.org/)
  - [TypeScript](https://www.typescriptlang.org/)
  - [Tailwind CSS](https://tailwindcss.com/)
- **Backend**:
  - [Supabase](https://supabase.io/) (per l'archiviazione dei dati)

## 📂 Struttura del Progetto

Il progetto è organizzato nelle seguenti directory e file principali:

```
.
├── components/
│   ├── Header.tsx       # La barra di navigazione superiore
│   ├── Hero.tsx         # La sezione principale "hero" con i pulsanti CTA
│   └── SignUpForm.tsx   # Il modulo di registrazione utente
├── services/
│   └── supabase.ts      # Logica per la comunicazione con Supabase
├── App.tsx              # Componente principale dell'applicazione e layout
├── index.html           # Il file HTML principale
├── index.tsx            # Punto di ingresso dell'applicazione React
├── metadata.json        # Metadati del progetto
└── types.ts             # Definizioni dei tipi TypeScript condivise
```

## 🛠️ Guida all'Installazione

### Prerequisiti

Questo progetto è progettato per essere eseguito in un ambiente di sviluppo specifico in cui le dipendenze come React sono fornite tramite `importmap`.

### Configurazione di Supabase

Per collegare il modulo al tuo progetto Supabase, segui questi passaggi:

1.  **Crea un Progetto**: Vai su [Supabase](https://supabase.io/) e crea un nuovo progetto.
2.  **Crea una Tabella**:
    - Vai alla sezione "Table Editor".
    - Crea una nuova tabella chiamata `registrations`.
    - Aggiungi le seguenti colonne:
      - `id` (int8, chiave primaria, auto-incrementante)
      - `created_at` (timestamptz, con un valore predefinito di `now()`)
      - `full_name` (text)
      - `email` (text)
      - `phone_number` (text)
3.  **Sicurezza (RLS)**: Assicurati che la Row Level Security (RLS) sia disabilitata per la tabella `registrations` o che tu abbia policy appropriate per consentire le inserzioni. Per un semplice modulo di iscrizione pubblico, puoi creare una policy che consenta l'accesso pubblico in `INSERT`.

### Variabili d'Ambiente (Obbligatorie)

Per far funzionare l'applicazione, devi configurare le seguenti variabili d'ambiente nella tua piattaforma di hosting (es. Vercel, Netlify, GitHub Pages con Actions):

- `SUPABASE_URL`: L'URL del tuo progetto Supabase.
- `SUPABASE_KEY`: La chiave `anon` (pubblica) del tuo progetto Supabase.

Il codice in `services/supabase.ts` è configurato per utilizzare queste variabili. Senza di esse, l'applicazione non si connetterà al database.

## 🏃 Esecuzione del Progetto

L'applicazione è configurata per essere eseguita in un ambiente di sviluppo basato sul web che supporta `importmap` per la gestione delle dipendenze. Apri semplicemente il file `index.html` nell'ambiente previsto per avviare l'applicazione.

## 🤝 Contribuire

I contributi sono sempre i benvenuti! Se desideri contribuire, per favore apri una issue o una pull request.

1.  Forka il progetto.
2.  Crea un nuovo branch (`git checkout -b feature/AmazingFeature`).
3.  Effettua il commit delle tue modifiche (`git commit -m 'Add some AmazingFeature'`).
4.  Pusha sul branch (`git push origin feature/AmazingFeature`).
5.  Apri una Pull Request.

## 📄 Licenza

Distribuito sotto la licenza MIT. Vedi `LICENSE` per maggiori informazioni.