---
sources: [summaries/0043 - Gradient-Based Diversity Optimization with Differentiable Top-$k$ Objective.md, summaries/0013 - FingerTip 20K - A Benchmark for Proactive and Personalized Mobile LLM Agents.md]
brief: Adaptive behavior tailored to individual users' preferences and history.
---

# Personalization

## Definition
Personalization is the adaptation of an AI system’s behavior, outputs, or decision-making to match an individual user’s preferences, history, goals, and context. In agent systems, personalization goes beyond completing a task correctly: it aims to complete the task in a way that better fits the user.

## Why it matters
Personalization is important when multiple valid action paths exist, but different users prefer different ones. A personalized agent can:

- choose actions that align with a user’s habits
- respond differently based on historical usage patterns
- incorporate contextual signals such as time, location, and prior intent
- improve perceived usefulness, not just raw task success

This is especially relevant in [[concepts/mobile-agents]] and other interactive assistant settings where user experience depends on both correctness and style of execution.

## In FingerTip 20K
The paper [[summaries/0013 - FingerTip 20K - A Benchmark for Proactive and Personalized Mobile LLM Agents]] uses personalization as one of its two core evaluation tracks. It proposes evaluating whether a mobile LLM agent can cater to a user’s action preferences while executing multi-step Android tasks.

Key points from the paper:

- The benchmark includes 20K human demonstrations gathered from long-term real-world phone usage.
- The data contains user-related context, including historical intents and other contextual signals.
- The personalized execution track tests whether agents can follow user-specific action preferences rather than a generic optimal path.
- The results show that existing agents struggle to leverage user information effectively.
- Fine-tuning on the collected data improves performance, indicating that personalization can be learned from richer interaction traces.

## Related ideas
Personalization is closely connected to:

- [[concepts/proactive-agents]] — acting before being explicitly instructed
- [[concepts/user-modeling]] — representing preferences, habits, and context
- [[concepts/context-aware-agents]] — using environment and situational signals
- [[concepts/mobile-agents]] — agents operating in GUI-driven mobile environments

## Practical implications
When designing personalized agents, evaluation should not only measure whether the task was completed, but also:

- whether the chosen trajectory matches the user’s preference
- whether the agent uses historical context appropriately
- whether different users receive meaningfully different behaviors

This makes personalization a core capability for user-oriented assistants and long-horizon mobile automation.


See also: [[summaries/0043 - Gradient-Based Diversity Optimization with Differentiable Top-$k$ Objective]]