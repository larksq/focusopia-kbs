---
sources: [summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents.md, summaries/0013 - FingerTip 20K - A Benchmark for Proactive and Personalized Mobile LLM Agents.md]
brief: Agents that initiate helpful actions before explicit user requests.
---

# Proactive Agents

Proactive agents are systems that **initiate helpful actions, suggestions, or assistance before being explicitly asked**. Instead of waiting for a direct command, they use context, history, environment signals, and user patterns to anticipate what a person may need next.

## Core idea

A proactive agent tries to answer questions like:

- What is the user likely trying to do right now?
- Is there a useful action to suggest before the user asks?
- Can the system adapt to the user’s habits or current situation?

This makes proactive agents different from purely reactive assistants, which only respond after receiving an instruction.

## Key characteristics

- **Context-aware**: Uses signals such as time, location, app state, and recent activity.
- **History-aware**: Incorporates prior intents, past actions, and long-term usage patterns.
- **Suggestion-oriented**: Can recommend the next action or task.
- **User-centered**: Aims to reduce effort by anticipating needs.
- **Often personalized**: Good proactive behavior usually depends on a model of user preferences.

## Why it matters

Proactive behavior is important for mobile assistants, smart device experiences, and personal copilots because users often do not want to issue every command manually. A strong proactive agent can:

- reduce interaction cost,
- surface relevant tasks at the right time,
- support hands-free or low-friction workflows,
- feel more helpful and adaptive than a purely reactive system.

## Relation to mobile LLM agents

In mobile environments, proactive agents must reason over app screens, device context, and user history to decide when to act. This is a harder setting than standard instruction following because the model must infer intent rather than simply execute a given goal.

The benchmark described in [[summaries/0013 - FingerTip 20K - A Benchmark for Proactive and Personalized Mobile LLM Agents]] highlights this challenge by introducing a **proactive task suggestion** track. In that setting, agents analyze environment observations and previous user intents to propose useful tasks without explicit instructions.

## Distinction from personalization

Proactivity and personalization are related but not identical:

- **Proactive agents** focus on *when* and *what* to suggest or do next.
- **Personalized agents** focus on *how* to adapt behavior to a specific user’s preferences.

A system can be proactive without being deeply personalized, but the best proactive systems often benefit from personalization.

## Example in the source paper

In [[summaries/0013 - FingerTip 20K - A Benchmark for Proactive and Personalized Mobile LLM Agents]], proactive agents are evaluated on whether they can infer helpful mobile tasks from real-world contextual information and long-term user behavior. The paper shows that this is much more difficult for current agents than standard task execution, and that human behavior still outperforms existing systems by a wide margin.

## Related concepts

- [[concepts/personalization]]
- [[concepts/mobile-agents]]
- [[concepts/context-aware-agents]]
- [[concepts/intent-prediction]]
- [[concepts/llm-agents]]


See also: [[summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents]]