---
title: "Hindi-English LLM fine-tuning pipeline"
summary: "A data and LoRA fine-tuning pipeline for casual, code-switched Hindi-English conversation."
group: independent
order: 4
status: completed
period: "2025"
results: []
highlight: { value: "6", label: "notebooks, from raw data to a LoRA model" }
stack: ["Python", "PyTorch", "Hugging Face Transformers", "PEFT / LoRA", "Kaggle"]
links:
  - { label: "Code", href: "https://github.com/shubhankartiwari99/indian-multilingual-llm" }
  - { label: "Dataset notebook", href: "https://www.kaggle.com/code/shubhankartiwari/canonical-dataset-for-indian-desi-multilingual-llm" }
---
Most open models handle formal Hindi but struggle with the mix of Hindi and English, in both Devanagari and Roman script, that people actually type. I built the pipeline across six Kaggle notebooks: merging three datasets into one schema, tokenization, LoRA fine-tuning, evaluation and packaging.

Partway through, it was clear that teams with far more compute were already well ahead on the model itself. The part I found more interesting was that I couldn't tell whether my model's outputs were consistent from run to run, so I moved to working on evaluation instead.
