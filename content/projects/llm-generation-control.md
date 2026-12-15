---
title: "Inference-time control for LLM generation"
summary: "A decoding loop that watches token entropy as a model writes and steps in when it detects repetition or collapse."
group: independent
order: 1
status: completed
period: "Sep – Dec 2025"
results:
  - "On DistilGPT2 (5 prompts, 3 runs each) the controller didn't reduce repetition. Small models don't have enough spread in their token distributions for entropy signals to act on, and the repo reports that as is."
  - "In a related Kaggle sweep of 400 generations over 4 temperatures and 5 top-p values, temperature mattered more for stability than top-p."
highlight: { value: "400", label: "generations in the sampling stability sweep" }
stack: ["Python", "PyTorch", "Transformers", "FastAPI", "Next.js"]
links:
  - { label: "Code", href: "https://github.com/shubhankartiwari99/llm-generation-control" }
  - { label: "Kaggle notebook", href: "https://www.kaggle.com/code/shubhankartiwari/qwen-2-5-7b-reliability-benchmark-research-report" }
---
Instead of calling `generate()`, the system decodes one token at a time and reads the full distribution at each step. From that it computes entropy and checks three failure patterns: the model repeating itself, entropy collapsing into a lock-in, and the distribution going flat.

When one fires, a small policy acts mid-generation: lower the temperature, tighten top-p, or regenerate. Every step is written to a JSON trace, and a dashboard shows plain and controlled generation side by side.

The control loop costs latency, since it gives up batched decoding. It's a trade I'd only make where stability matters more than throughput.
