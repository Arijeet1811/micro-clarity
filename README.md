#  MICRO-CLARITY

A lightweight, production-ready, open-source User Behavior & Click Analytics Heatmap Tool built entirely with **Vanilla JavaScript** and native under-the-hood **Node.js Core Modules** (no frameworks, no heavy dependencies like Express).

Inspired by clean, technical, dot-matrix visual aesthetics, Micro-Clarity tracks user interaction footprints in real-time and renders high-precision glowing hotspot indicators on an admin dashboard.

---

##  Features

* **Zero-Dependency Core Backend:** Built completely using Node.js raw modules (`http`, `fs`, `path`). High performance with a minimal memory footprint.
* **Under-the-Hood Data Streaming:** Leverages Node.js network data chunks via `req.on('data')` and non-blocking `fs.promises` to write fail-safe session logs.
* **Smart client-Side Batching:** Collects coordinates locally in an array and batches requests dynamically once every 5+ clicks to maintain minimal network load.
* **Uninterrupted Background Tracking:** Uses the advanced `keepalive: true` fetch state to safely capture and transmit remaining user interaction data right as the window or tab is closed (`beforeunload`).
* **Absolute Coordinate Overlay Dashboard:** Re-renders your frontend inside an administrator view with a flawless absolute-positioned transparent `#heatmap-overlay` layer mapping dynamic hotspot elements.

---

##  Project Architecture & Directory Structure

```text
micro-clarity/
├── analytics-data/         # Dynamic data store holding user session .json logs
├── public/                 # Static asset distribution 
│   ├── index.html          # End-user customer facing testing route
│   ├── admin.html          # Administrator heatmap visualization interface
│   ├── tracker.js          # Client-side listener & data-batching agent
│   ├── admin.js            # Dashboard rendering controller and API client
│   └── style.css           # Monochrome technical UI & hotspot overlay rules
├── server.js               # Vanilla HTTP Router & API processing core
└── README.md               # Documentation
