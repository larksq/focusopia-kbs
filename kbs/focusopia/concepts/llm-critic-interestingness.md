---
sources: [summaries/cognitive-discovery-automation-a714bae1.md]
brief: An LLM-based evaluator that scores conceptual yield and novelty in discovery loops.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2246
focusopia_cluster_tags:
  - focusopia/cluster/e-graphs-2246
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/e-graphs-2246
---

# LLM Critic and Interestingness Scoring

**LLM critic and interestingness scoring** is a pattern where a language model is used not to generate hypotheses directly, but to **evaluate** them — ranking outputs by how conceptually valuable, novel, or informative they appear to be.

This concept appears in [[summaries/cognitive-discovery-automation-a714bae1]], where the authors propose closing an automated scientific discovery loop by optimizing for **"interestingness"** using an LLM-critic.

## What it does

An LLM critic acts as a judgment layer in a larger generative pipeline. Given candidate experiments, theories, task structures, or model programs, it can:

- score how promising a candidate is
- rank multiple outputs by conceptual yield
- filter out trivial or uninformative results
- guide search toward more useful hypotheses

In this role, the model is functioning less as a producer of content and more as a **heuristic evaluator**.

## In the source document

The paper proposes a fully automated in silico discovery loop for cognitive science. Within that loop:

- an LLM samples experimental paradigms
- foundation models simulate behavioral data
- LLM-based [[concepts/program-synthesis]] searches over candidate cognitive models
- an LLM-critic evaluates **interestingness** to determine which discoveries are worth keeping

Here, interestingness is described as a kind of **conceptual yield**: the extent to which a candidate yields meaningful insight for theory development.

## Why this matters

Interestingness scoring is useful when the search space is large and many candidates are syntactically valid but scientifically shallow. A critic can help:

- prioritize hypotheses that generalize beyond a narrow case
- favor structurally informative experiments
- support automated exploration of abstract task spaces
- make iterative discovery more scalable

This is especially relevant in contexts like [[concepts/automated-science]], where the bottleneck is not generating outputs, but deciding which outputs are worth investigating further.

## Important caveats

LLM-based judgment is powerful but imperfect:

- it may prefer fluent or familiar ideas over truly novel ones
- it can confuse surface plausibility with scientific value
- its scoring criteria may be opaque or unstable
- it may reflect the biases of its training data

So interestingness scoring is best treated as a **proposal filter**, not as a final arbiter of truth.

## Related ideas

- [[concepts/automated-science]] — using machine systems to automate parts of discovery
- [[concepts/llm]] — language models used for generation and evaluation
- [[concepts/program-synthesis]] — search over algorithmic hypotheses
- [[concepts/symbolic-reasoning]] — structured, rule-like hypothesis spaces

## Connected source

- [[summaries/cognitive-discovery-automation-a714bae1]]

## Takeaway

LLM critic scoring turns a language model into a discovery filter: it helps rank candidate ideas by how informative, novel, or conceptually rich they seem.