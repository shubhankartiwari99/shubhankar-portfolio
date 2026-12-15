---
title: "Top 4.1% on Kaggle: Lessons That Transferred to Production"
date: "2025-10-08"
tags: ["ML","Kaggle","Data Science"]
excerpt: "I hit Notebooks Expert ranked #2,441 (personal best #707). Here's what 34 notebooks actually taught me, and why almost none of it was about machine learning."
---
I hit Kaggle Notebooks Expert ranked 2,441 out of 59,663, personal best 707. 34 notebooks. I didn't expect any of it to make me a better backend engineer. It did.

Not in the obvious ways. Not "ML skills transfer to AI projects at work": I wasn't doing ML at Bank of America, I was building Java microservices for corporate banking workflows. The transfer was more fundamental than that, and honestly more useful.

---

The thing Kaggle teaches you that most software jobs don't is systematic experimentation under uncertainty. You have a hypothesis, you test it, you record what happened, you update. The discipline of actually writing down your results, even when the notebook is just for yourself, changes how you think about problems.

I brought that back to production work. When I'm debugging a failure now, I write down what I think is happening before I change anything. What I expect to see if I'm right. What I'd expect to see if I'm wrong. Then I check. It sounds slow but it's faster than the alternative, which is randomly changing things and hoping.

Kaggle also taught me something uncomfortable about validation. You think your model is working. Your local scores look great. Then the leaderboard humbles you because you were overfitting to your validation set in ways you didn't notice. The lesson isn't specific to ML: the environment you're testing in is never exactly the environment you're deploying to. I think about staging environments differently now because of this. "It worked in staging" is not a guarantee; it's a data point.

---

The ranking I'm most attached to isn't the current one. It's the personal best of 707.

I hit that early, grinding notebooks across regression, classification, NLP, and computer vision before I joined Bank of America in 2022. Then I stopped, not because I lost interest, but because production engineering took over. Four years of being on-call, owning incidents, and building systems that can't fail has a way of consuming your attention.

Coming back to Kaggle in 2025 alongside the LLM reliability research felt different. More purposeful. The notebooks I'm writing now are trying to answer specific questions about model behavior, not just demonstrate techniques. The work feels more connected to something I'm actually trying to understand.

---

The Expert badge is nice. It opens conversations. But the honest version of what I got from Kaggle is: a way of thinking about problems that I didn't have before, applied to a domain completely unrelated to machine learning.

If you're a software engineer considering it, don't start with competitions. Start with the Learn courses, pick a domain you're curious about, write notebooks that explain your thinking out loud. The leaderboard stuff can come later, if at all. The real value is the habit of careful, documented experimentation.

That habit is useful everywhere.
