---
title: "AI investment committee"
summary: "A team of LLM agents that researches a stock from filings and market data, and only keeps numbers it can trace back to a data source."
group: columbia
order: 1
status: ongoing
statusNote: "Final report and code due Dec 18, 2026"
period: "Fall 2026"
course: "Agentic AI (IEOR 4011), Columbia"
team: ["Jai", "Saakshi", "Dora", "Anushka"]
role: "Fact checker, market briefer, conflict rules, guardrails"
myPart:
  - "Fact checker: plain Python that compares every number in an answer against that run's tool-call log (SQLite) and removes sentences it can't trace."
  - "Market briefer agent, which summarizes price and macro context for the other agents."
  - "Conflict rules between the analyst agents, a vote weighted by time horizon, and a statistical check on that vote that halved the weight of the technical analyst."
  - "Guardrails and a 69-case red-team set."
  - "Non-LLM baselines, built with Anushka. None of them beat an always-up rule."
  - "WRDS data access inside the app."
results:
  - "Stated 321 of 324 key numbers from the answer key, against 4 of 108 for a chatbot with no data access."
  - "Zero numeric claims that couldn't be traced to a tool call. The chatbot had 51 of 51 untraceable."
  - "Routed 60 of 60 test questions to the right agents, in each of 3 runs."
highlight: { value: "321 / 324", label: "key numbers matched the answer key" }
stack: ["Python", "LangGraph", "FastAPI", "SQLite", "SEC EDGAR", "FRED", "yfinance", "WRDS"]
links: []
---
The system works like a small investment committee. Separate agents look at fundamentals, technicals and the macro picture, argue, and vote. The interesting part is not the vote. It's making sure the final memo doesn't contain numbers the agents made up.

Every tool call in a run is written to a log. Before an answer goes out, the fact checker pulls each number from the text and looks for it in that log. A sentence with a number that came from nowhere is dropped, not rewritten. That's why the untraceable-claim count is zero: the check is deterministic code, not another model asked to be careful.

The project has 1,028 tests. The idea for the baselines and the weighted vote came from our course mentor; I built and tested them.
