---
sources: [summaries/goal-set-hindsight-relabeling.md, summaries/dynamic-vlm-preferences.md]
brief: User-specific preferences that can change at inference time.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2052
focusopia_cluster_tags:
  - focusopia/cluster/dynamic-human-preferences-2052
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/dynamic-human-preferences-2052
---

# Dynamic Human Preferences

Dynamic human preferences are **preferences that are provided, changed, or уточнен at inference time** rather than assumed to be fixed and universally shared. In AI systems, this means the model must interpret a user’s current preference from context and apply it immediately, without retraining.

## Why this matters
Most benchmark and alignment setups evaluate models against **static** or broadly held preferences learned during training. That misses a key reality of interactive systems: different users may want different things, and the same user may want different things in different moments. Dynamic preferences capture this need for **situational adaptation**.

## In the context of vision-language models
The source document [[summaries/dynamic-vlm-preferences]] introduces a benchmark for evaluating whether [[concepts/vision-language-models]] can follow **in-context human preferences** supplied at test time. The benchmark focuses on preferences that are:

- communicated dynamically through the prompt or interaction context,
- relevant to visual tasks,
- often dependent on the image and the user’s current instruction,
- evaluated without modifying the model weights.

This turns preference following into a **multi-modal inference problem**: the model must combine visual evidence with a user-specific preference statement.

## Core idea
Dynamic preferences differ from static benchmarks in one crucial way:

- **Static preference setting:** the model is judged on general behavior learned from training data.
- **Dynamic preference setting:** the model is judged on whether it can adapt to a new preference presented now.

This makes dynamic human preferences closely related to [[concepts/in-context-preferences]], where the model must reason from information in the prompt rather than from a fixed policy.

## What the source contributes
The paper summarized in [[summaries/dynamic-vlm-preferences]] contributes:

- an automated pipeline for generating evaluation data,
- a dynamic multi-modal preference dataset,
- benchmark variations that change how dependent the task is on the image,
- evaluation of state-of-the-art models on these preference-following tasks.

Together, these contributions show how dynamic preferences can be turned into a measurable benchmark for [[concepts/multimodal-benchmarking]].

## Implications
Dynamic human preferences matter for:

- human-AI interaction,
- personalized assistants,
- adaptive robotics and embodied systems,
- safer and more useful multi-modal agents,
- evaluation of preference following beyond static training distributions.

They are especially important in settings where the right answer depends on **who the user is, what they want now, and what context they provide**.

## Related concepts
- [[concepts/vision-language-models]]
- [[concepts/in-context-preferences]]
- [[concepts/multimodal-benchmarking]]
- [[concepts/human-ai-interaction]]
- [[summaries/dynamic-vlm-preferences]]

See also: [[summaries/goal-set-hindsight-relabeling]]