---
sources: [summaries/vladrivebench-cot-action.md]
brief: Evaluation that tests whether reasoning actually changes decisions, not just matches them.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2317
focusopia_cluster_tags:
  - focusopia/cluster/interventional-reasoning-evaluation-2317
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/interventional-reasoning-evaluation-2317
---

# Interventional Reasoning Evaluation

## Overview
Interventional reasoning evaluation measures whether a model’s generated reasoning is merely correlated with its output or is actually causally responsible for it. Instead of judging only whether the explanation sounds plausible, this approach asks: **if we change or remove the reasoning, does the action change too?**

This concept is especially important for [[concepts/chain-of-thought]] systems in decision-making settings such as [[concepts/autonomous-driving]] and [[concepts/vision-language-action-models]].

## Why It Matters
Many models can produce explanations that look consistent with their outputs, yet those explanations may be post-hoc or epiphenomenal. Interventional evaluation helps distinguish:

- **Surface alignment**: the reasoning sounds compatible with the action
- **Causal dependence**: the reasoning meaningfully influences the action
- **Epiphenomenal reasoning**: reasoning is present but has little or no effect on behavior

This is important because observational metrics alone can overestimate the faithfulness of model reasoning.

## Core Idea
Interventional reasoning evaluation typically uses a protocol that manipulates the reasoning channel or related inputs and then observes whether the predicted action changes. The goal is to estimate the **causal role** of reasoning in the model’s decision process.

Common intervention questions include:

- What happens if the CoT is altered?
- Does removing the CoT change the action?
- Does the model rely on salient evidence in a stable way?
- Is the reasoning genuinely used, or just generated after the fact?

## Key Dimensions
Interventional reasoning evaluation often complements observational measures such as:

- **Mentioning**: does the reasoning mention relevant scene factors?
- **Hallucination**: does it invent unsupported details?
- **Contradiction**: does it conflict with the action or scene?
- **Action alignment**: does it appear consistent with the chosen action?

Unlike these textual or alignment-based metrics, intervention focuses on **causal influence**.

## Example from VLADriveBench
The document [[summaries/vladrivebench-cot-action]] introduces a benchmark for evaluating CoT-action relationships in driving models. It shows that:

- a model can score highly on observational alignment while still having **epiphenomenal** reasoning
- another model may score lower observationally but have **strongly causal** CoT
- **visual salience** can gate the degree to which reasoning affects action

This illustrates why interventional reasoning evaluation is necessary: observational quality does not guarantee causal usefulness.

## Related Concepts
- [[concepts/chain-of-thought]]
- [[concepts/causal-evaluation]]
- [[concepts/model-faithfulness]]
- [[concepts/vision-language-action-models]]
- [[concepts/autonomous-driving]]
- [[summaries/vladrivebench-cot-action]]

## Takeaway
Interventional reasoning evaluation asks whether reasoning is actually part of the model’s decision mechanism. It is a stronger test of faithfulness than simply checking whether the explanation looks coherent or aligned with the output.