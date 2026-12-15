---
title: "When to regenerate an AI-written summary"
summary: "A Kaggle study of when an AI-generated financial summary should be regenerated automatically and when it should go to a person."
group: independent
order: 3
status: completed
period: "2025"
results: []
highlight: { value: "2 checks", label: "both must fail before a summary is regenerated" }
stack: ["Python", "pandas", "ROUGE-L", "Sentence embeddings"]
links:
  - { label: "Kaggle notebook", href: "https://www.kaggle.com/code/shubhankartiwari/conservative-auto-regeneration-policy" }
---
Each generated summary is scored two ways: embedding similarity to a reference and ROUGE-L. The policy only regenerates automatically when both scores fall below their thresholds. If just one does, the summary goes to a human review queue instead, sorted so the worst cases come first.

The thresholds come from a bootstrap sweep over a labeled set rather than hand-picked values, and every output records the thresholds and settings that produced it.
