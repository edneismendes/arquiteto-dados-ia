1. The form state (`provider`, `sources`, `latency`, `outputs`) feeds a small rule set in `src/architect.js`.
2. The rules pick the nodes: ingestion (batch and/or streaming), Bronze, Silver, Gold, transformation, and one node per output (BI, ML, GenAI, governance).
3. Each node is labelled with the product from `CATALOG[provider]`.
4. The graph is laid out in bands and drawn as SVG; edges are animated with a dashed stroke unless the user prefers reduced motion.
5. Design notes are generated from the same state (cost, governance, streaming caveats).
6. The AI button posts the state to `/api/chat` with `mode: 'architecture'`; the function builds a constrained system prompt and returns plain prose.
