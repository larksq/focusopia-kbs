---
sources: [summaries/report-nsf-workshop-ai-8acef37f.md, summaries/zero-to-cad-synthesis-08a0fe89.md, summaries/haven-testbench-synthesis-40ae6803.md, summaries/iterate-wi-fi-rate-control-1ef4faec.md, summaries/reach-avoid-pomdp-control-8ecd632d.md, summaries/experiment-as-code-labs-865b9866.md, summaries/learn2fold-origami-planning-6aafa9ec.md]
brief: Using simulation to verify plans before execution.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# Grounded Physical Verification

Grounded physical verification is the practice of checking whether a proposed action, plan, or program satisfies real-world constraints before it is executed. Instead of trusting a generator to produce a valid solution directly, the system uses a simulator, learned model, or other physical surrogate to test feasibility, catch failures early, and guide search toward executable outcomes.

## Core idea

This concept is especially useful in domains where outputs must obey hard constraints, such as geometry, kinematics, collision avoidance, or other physical laws. A proposal may be semantically plausible yet still fail when confronted with the actual environment. Grounded physical verification reduces this risk by turning validation into an explicit step in the reasoning loop.

In [[summaries/learn2fold-origami-planning-6aafa9ec]], this appears as the key division of labor in Learn2Fold:

- an LLM proposes candidate folding programs from text,
- a learned graph-structured world model predicts physical feasibility,
- lookahead planning filters out invalid folding sequences before execution.

## Why it matters

Grounded verification matters when:

- the search space is large and many candidate plans are invalid,
- correctness depends on strict physical constraints,
- a generator can describe a solution but not reliably realize it,
- long-horizon reasoning accumulates errors over multiple steps.

This makes the concept central to [[concepts/neuro-symbolic-reasoning]], [[concepts/world-models-for-planning]], and [[concepts/program-synthesis]]. It also connects to broader work on structured reasoning, where symbolic proposal mechanisms are paired with grounded evaluation.

## Key properties

### 1. Constraint-aware validation
The verifier checks whether a proposed plan violates domain rules such as collisions, invalid transitions, or infeasible states.

### 2. Early failure detection
Instead of discovering an error only after execution, the system identifies failure modes during planning.

### 3. Search guidance
Verification is not only a pass/fail gate; it can steer the system toward better candidates by revealing why a proposal is likely to fail.

### 4. Surrogate simulation
When full physical simulation is expensive, a learned world model can approximate the environment and act as a differentiable feasibility predictor.

## In Learn2Fold

Learn2Fold is a concrete example of grounded physical verification applied to origami generation. Origami is a strong test case because every fold must obey strict geometric and kinematic constraints. The paper frames folding as conditional program induction over a crease-pattern graph, then uses a learned world model to estimate whether a candidate program is physically valid.

This creates a planning loop in which semantic intent and physical feasibility are separated but coordinated. The result is a more robust system for generating folding sequences from sparse natural-language prompts.

## Related concepts

- [[concepts/neuro-symbolic-reasoning]]
- [[concepts/world-models-for-planning]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/long-horizon-planning]]

## Related source

- [[summaries/learn2fold-origami-planning-6aafa9ec]]

## Summary

Grounded physical verification is the idea that candidate solutions should be checked against physical reality, not just generated from abstract intent. In Learn2Fold, this enables origami folding programs to be filtered through a learned world model before execution, improving reliability for structured, constraint-heavy reasoning tasks.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0003__km-gpt-an-automated-pipeline-for-reconstructing-individual-patient-data-from-kap]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0004__bridging-formal-language-with-chain-of-thought-reasoning-to-geometry-problem-sol]]

See also: [[summaries/experiment-as-code-labs-865b9866]]

See also: [[summaries/reach-avoid-pomdp-control-8ecd632d]]

See also: [[summaries/iterate-wi-fi-rate-control-1ef4faec]]

See also: [[summaries/haven-testbench-synthesis-40ae6803]]

See also: [[summaries/zero-to-cad-synthesis-08a0fe89]]

See also: [[summaries/report-nsf-workshop-ai-8acef37f]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0042__evolvesignal-a-large-language-model-powered-coding-agent-for-discovering-traffic]]