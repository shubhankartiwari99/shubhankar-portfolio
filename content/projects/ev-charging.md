---
title: "Price forecasts for EV charging"
summary: "Forecasting next-day electricity prices and using them to schedule EV charging, and finding that better accuracy didn't always mean cheaper charging."
group: columbia
order: 3
status: submitted
statusNote: "Submitted; revisions allowed until Dec 18, 2026"
period: "Fall 2026"
course: "AI for OR and FE (IEOR 4010), Columbia"
team: ["Sarthak"]
role: "Joint project with Sarthak"
myPart:
  - "This was a two-person project with Sarthak, and we didn't split it into separate parts. We built the forecasting models, the charging optimizer and the advisor agent together."
results:
  - "A gradient-boosting model closed 78.3% of the charging-cost gap to a perfect-foresight schedule. A 5-seed BiLSTM ensemble closed 77.3%. The course target was 50%."
  - "Shifting every forecast up by 50 EUR/MWh made the error 4.5 times worse but left the charging cost unchanged."
highlight: { value: "78.3%", label: "of the charging-cost gap closed, against a 50% target" }
stack: ["Python", "Gradient boosting", "BiLSTM", "EV2Gym", "Google ADK", "Gemini"]
links: []
---
The models predict hourly day-ahead prices, and an optimizer uses those predictions to decide when a car should charge. We trained the models to predict how far each hour would sit from the past week's average, and weighted errors more heavily during the hours cars actually charge.

The most useful result was a negative one. Squared error, the usual way to score a forecast, barely tracked what the forecast was used for. A forecast can be badly off in level and still put the cheap hours in the right order, which is all the scheduler needs. We ended up judging models on charging cost, not on error.

We also built a charging advisor agent with Google's Agent Development Kit and Gemini, and tried reinforcement learning for the charging policy. The policy-gradient agent learned to match the "charge as fast as possible" rule but not to beat it.
