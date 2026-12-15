---
title: "Small models, real tools"
summary: "Fine-tuning Qwen2.5 0.5B and 1.5B to call tools, and measuring how results change with more data and what general ability the models lose."
group: columbia
order: 4
status: ongoing
statusNote: "Final report due Dec 17, 2026; results not final yet"
period: "Fall 2026"
course: "Natural Language Processing (COMS 4705), Columbia"
team: ["Paramveer (data)", "Dora (evaluation)"]
role: "Training lead"
myPart:
  - "Led training: wrote our own PyTorch training loop for LoRA and full fine-tuning."
  - "Found that the new tool-call tokens had untrained embeddings and fixed how they're initialized."
  - "Ran the extra seeds, a fixed-step control, the larger-model repeat, full fine-tuning and the data-mixing runs."
results: []
resultsNote: "Final numbers go here once the team locks results for the Dec 17 report."
highlight: { value: "0.5B, 1.5B", label: "Qwen2.5 models fine-tuned to call tools" }
stack: ["Python", "PyTorch", "Hugging Face Transformers", "PEFT / LoRA", "Qwen2.5"]
links: []
---
Large models are good at calling tools. The question here is how far small open models can get with fine-tuning, how that changes as the training set grows, and how much they forget about everything else in the process.

The code is private for now because the training data is gated for research use. Our mentor for the project was Andrew.
