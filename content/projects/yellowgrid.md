---
title: "YellowGrid: NYC taxi demand forecasting"
summary: "Forecasting yellow taxi pickups across New York's 262 taxi zones, with six models tested on months they never saw in training."
group: columbia
order: 2
status: completed
statusNote: "Finished Dec 13, 2026"
period: "Fall 2026"
course: "Machine Learning for OR and FE (IEOR 4525), Columbia"
team: ["Saakshi", "Anushka", "Praneeth", "Dora"]
role: "Validation design, evaluation, integration"
myPart:
  - "Time-ordered validation: five expanding monthly folds, so no model is ever tuned on data from its own future."
  - "Evaluation: MAE, RMSE and MASE on held-out December 2023 and all of 2024, with error breakdowns by zone and time."
  - "A study of whether adding Uber and Lyft trips helps forecast yellow taxis. Pooling the data cut yellow-taxi error by 2.4%."
  - "A study of how much training history the models need."
  - "Integration: one Colab notebook that rebuilds every result from the raw public trip data, with 16 tests. It matches the report's numbers within 0.75%."
  - "A test that confirms changing the test labels can't change the forecasts."
results:
  - "Random Forest reached an MAE of about 3.0 trips, against 5.0 for a historical-average baseline."
  - "That's 39% lower error on December 2023 and 27% lower across 2024."
highlight: { value: "39%", label: "lower error than a historical-average forecast (Dec 2023 test)" }
stack: ["Python", "pandas", "scikit-learn", "NYC TLC trip data", "Google Colab"]
links: []
---
The question was simple: how many yellow taxi pickups will each zone see? The hard part was testing it honestly. Trip data has strong weekly and seasonal patterns, and a random train/test split quietly lets a model peek at the future.

So the whole evaluation runs forward in time. Models are tuned on expanding monthly folds and then scored once on periods they never touched. The report also includes a linear program that repositions empty taxis using the forecasts. That part was Dora's work, and the feature leakage test was Anushka's.
