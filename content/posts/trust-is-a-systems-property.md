---
title: "Trust Is a Systems Property"
date: "2026-07-20"
tags: ["AI","Systems Engineering","Reliability","LLM"]
excerpt: "Most conversations about AI end up in the same place: larger models, better architectures, more compute. Those advances expand what AI systems can do. They don't necessarily tell us when those systems should be trusted."
---
Most conversations about AI eventually end up in the same place: larger models, better architectures, and more compute. Those advances are expanding what AI systems can do.

They don't necessarily tell us when those systems should be trusted.

Software engineering already knows how to build dependable systems. We know how to monitor them, test them, observe them, and recover when they fail. AI changes that equation because the component at the center of the system is no longer deterministic.

---

Imagine a customer support assistant that retrieves outdated documentation.

Nothing is technically broken. The API works. Retrieval succeeds. The model generates a fluent answer. The failure is that the system has no way of recognizing it should have been uncertain. The question wasn't whether the model could answer. It was whether the system knew enough about its own uncertainty to decide when not to.

This clicked for me recently while building an evaluation harness for my own AI study: a multi-model stability leaderboard. I was stress-testing models like Qwen, Mistral, and Llama by introducing small adversarial variations into the input. A model could produce a fluent, confident response under one prompt, yet become noticeably less reliable after relatively small perturbations to the input. The final text often gave no hint of the underlying fragility. You could only catch the failure if you were observing the system during controlled evaluation.

---

My guess is that uncertainty estimates will eventually become as routine as distributed tracing or monitoring. Teams won't think of them as advanced AI features: they'll just be part of the infrastructure.

What surprised me was how often papers from very different areas ended up asking versions of the same question. Whether the focus was hallucination detection, robustness, or evaluation, the underlying concern was remarkably similar.

None of this makes model capability any less important. Better models still matter enormously. They just aren't sufficient to make AI dependable in production.

The objective hasn't changed. The engineering challenge has.
