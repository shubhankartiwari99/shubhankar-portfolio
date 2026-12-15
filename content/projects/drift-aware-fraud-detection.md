---
title: "Drift-aware fraud detection"
summary: "A fraud model that watches for data drift, retrains a candidate, and promotes it only if it lowers business cost, not just if it scores higher."
group: independent
order: 2
status: completed
period: "Feb – Jul 2026"
results:
  - "Baseline AUC-ROC of 0.97+. Under simulated drift it fell to about 0.82, and the retrained candidate brought it back above 0.97."
  - "The promotion gate rejects candidates with a higher AUC but a higher estimated business loss."
highlight: { value: "0.82 → 0.97", label: "AUC recovered after simulated drift" }
stack: ["Python", "XGBoost", "scikit-learn", "FastAPI", "Next.js", "Render", "Vercel"]
links:
  - { label: "Live demo", href: "https://credit-transaction-anomaly-detectio.vercel.app" }
  - { label: "Code", href: "https://github.com/shubhankartiwari99/drift-aware-fraud-detection" }
image:
  src: "https://raw.githubusercontent.com/shubhankartiwari99/drift-aware-fraud-detection/main/demo-fraud-ml.gif"
  alt: "Dashboard showing the drift score over time and production versus candidate model results"
---
The model is the easy part. This project is about everything around it: noticing that incoming transactions no longer look like the training data, deciding whether to retrain, and deciding whether the new model is actually better.

Drift is measured with KL divergence and PSI, and the system names the feature that shifted most. A retrain is triggered when drift crosses a threshold, with a cooldown so noisy signals don't cause a retraining loop. The candidate runs in shadow mode next to production, scoring every request without affecting it.

Promotion is decided on cost, with missed fraud weighted far more than false alarms. If the threshold the candidate needs is unstable, the system keeps the current model.
