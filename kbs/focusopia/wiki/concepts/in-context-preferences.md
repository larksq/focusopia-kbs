---
sources: [summaries/personadrive-vla-agents.md, summaries/goal-set-hindsight-relabeling.md, summaries/dynamic-vlm-preferences.md]
brief: Runtime preferences that steer behavior immediately without retraining.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2062
focusopia_cluster_tags:
  - focusopia/cluster/in-context-preferences-2062
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/in-context-preferences-2062
---

# In-Context Preferences

**In-context preferences** are user preferences supplied at inference time that a model must follow immediately, without updating its parameters or retraining. The model adapts behavior from the current prompt, conversation, or other runtime context rather than from a permanent user profile or a global training signal.

## Core idea

In this setting, the preference signal is:

- **dynamic**: it may change from user to user or from one interaction to the next,
- **runtime-supplied**: it arrives in the prompt, dialogue, or retrieved context,
- **actionable**: it is intended to change the output right away,
- **not baked in**: it is not assumed to be fixed training data or a universal rule.

In-context preferences are especially important for systems that need to adapt to different styles, priorities, or constraints on demand.

## Why it matters

Traditional benchmarks often test static skills or globally learned preferences. In-context preference settings test a different capability: whether a model can **read, retain, and apply preference information on the fly**.

That makes the concept relevant for:

- [[concepts/vision-language-models]] in interactive settings,
- personalized assistants,
- preference-sensitive generation and recommendation,
- flexible alignment and responsiveness evaluation,
- [[concepts/closed-loop-driving-simulation]] where agent behavior may need to adapt to a style instruction.

## How the preference signal can appear

In-context preferences can be expressed in several ways:

- as a natural-language instruction,
- as a retrieved example or demonstration,
- as a style label or constraint attached to the current task,
- as a conversation history that implicitly defines the user’s preference.

The key requirement is that the model must use the preference immediately at inference time.

## Connection to source documents

The source [[summaries/dynamic-vlm-preferences]] describes a benchmark for **dynamic human preferences** in vision-language models. Its main contribution is to evaluate whether models can understand and apply preferences that are passed **in-context at inference time**.

Key points from that document:

- the benchmark targets **dynamic human preferences**, not static ones,
- preferences are supplied **in-context**,
- the setting is **multimodal**, combining image and language input,
- the benchmark varies how much tasks depend on the image,
- the authors evaluate state-of-the-art models under this condition.

The source [[summaries/personadrive-vla-agents]] extends the same idea into driving simulation. PersonaDrive conditions a vision-language-action agent on **retrieved human driving demonstrations** from a style-instructed dataset. At inference time, the model swaps which style-specific retrieval database it queries, so the selected driving style is supplied at runtime without retraining. This is a strong example of in-context preferences applied to [[concepts/vision-language-action-agents]] and [[concepts/style-conditioned-agents]].

## PersonaDrive as an example

PersonaDrive shows how in-context preferences can be implemented through retrieval rather than only through direct prompt wording.

Its pipeline includes:

- **offline triplet mining** over per-style human driving data,
- training a **lightweight retrieval head** that combines visual features with control signals,
- fine-tuning a **single VLA backbone** so retrieved contexts act as in-context demonstrations during waypoint prediction.

At inference, the system can produce different behavior styles by changing which per-style database is queried. This means the preference is operationalized as a runtime selection of examples, not as a separate model or retrained policy.

This is useful because it provides:

- **style diversity** without per-style retraining,
- **human-like behavior** grounded in demonstrations,
- a practical route to controllable agents in closed-loop simulation.

## Distinguishing features

In-context preferences differ from related ideas in a few ways:

- **Vs. training-time alignment**: the preference is not learned once and reused globally.
- **Vs. static instructions**: the preference may change across tasks or users.
- **Vs. fixed personalization**: the model must adapt without a persistent user profile.
- **Vs. post-hoc style labels**: the preference is represented by explicit runtime conditioning or retrieved demonstrations, not only inferred metadata.

## Common use cases

In-context preferences appear in tasks such as:

- "Prefer concise answers over detailed ones."
- "Prioritize safety over speed."
- "Use a formal tone for this user."
- "For this image, focus on objects rather than background."
- "Drive conservatively in this scenario."
- "Use aggressive lane-changing behavior for this simulation style."

In a VLM or VLA setting, the preference may alter what the model describes, what details it emphasizes, or how it chooses actions.

## Related concepts

- [[concepts/dynamic-human-preferences]]
- [[concepts/vision-language-models]]
- [[concepts/vision-language-action-agents]]
- [[concepts/multimodal-benchmarking]]
- [[concepts/human-ai-interaction]]
- [[concepts/closed-loop-driving-simulation]]
- [[concepts/style-conditioned-agents]]
- [[summaries/dynamic-vlm-preferences]]
- [[summaries/personadrive-vla-agents]]

See also: [[summaries/goal-set-hindsight-relabeling]]
