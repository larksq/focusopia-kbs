---
sources: [summaries/automated-programming-feedback-9bec850b.md, summaries/x-coder-synthetic-tasks-d266a361.md, summaries/pllm-cad-synthesis-9d6940fa.md]
brief: A training loop that keeps only model outputs that pass execution or validation.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2245
focusopia_cluster_tags:
  - focusopia/cluster/threshold-logic-2245
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/threshold-logic-2220
  - focusopia/cluster/threshold-logic-2245
---

# Execution-Filtered Pseudo-Labeling

**Execution-filtered pseudo-labeling** is a self-training method where a model generates candidate outputs, those outputs are executed or validated against an environment, and only the candidates that actually work are kept as pseudo-labels for further training.

The core idea is to turn execution into a **quality gate** for synthetic supervision. Instead of trusting every generated prediction, the system uses a simulator, compiler, checker, or task-specific validator to separate plausible outputs from usable ones.

This concept sits at the intersection of [[concepts/self-training]], [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/llm-symbolic-hybrids]]. It is especially valuable when labeled data is scarce but the task provides a reliable way to test candidate solutions.

## How it works

A typical execution-filtered pseudo-labeling pipeline looks like this:

1. A base model proposes one or more candidate solutions.
2. Each candidate is executed, compiled, simulated, or checked against constraints.
3. The system scores candidates by whether they satisfy the target objective.
4. Only high-fidelity outputs are retained as pseudo-labels.
5. The model is fine-tuned on the filtered synthetic pairs.

The execution step reduces noise in self-generated training data and makes the remaining labels more trustworthy.

## Why it matters

Many structured reasoning tasks have large search spaces and sparse supervision. Naive pseudo-labeling can easily reinforce errors, but execution filtering helps by:

- rejecting invalid or low-quality candidates,
- preserving only outputs that satisfy task constraints,
- improving the signal-to-noise ratio of synthetic data,
- enabling training when human labels are unavailable or expensive,
- creating a feedback loop where better models generate better candidates.

In practice, this is a bridge between model-driven generation and environment-driven selection.

## Common patterns

Execution-filtered pseudo-labeling can take several forms:

- **Compiler or interpreter filtering** in code generation,
- **Simulator-based filtering** in robotics, planning, or geometry,
- **Constraint checking** in structured prediction,
- **Unit-test or assertion filtering** in program synthesis,
- **Verifier-based selection** in theorem proving or formal reasoning.

In each case, the executable environment determines which candidate outputs are safe to treat as supervision.

## In the source documents

In [[summaries/pllm-cad-synthesis-9d6940fa]], the PLLM method applies execution-filtered pseudo-labeling to CAD program synthesis:

- a CAD-capable LLM samples candidate programs,
- the programs are executed on target 3D shapes,
- high-fidelity executions are selected,
- the retained programs are used to build synthetic program-shape pairs,
- the model is fine-tuned on the resulting pseudo-labeled data.

That example shows how execution filtering can transform unlabeled geometric data into usable training signal.

The newer [[summaries/x-coder-synthetic-tasks-d266a361|X-Coder]] paper extends the same principle to competitive programming, but at the level of **task, solution, and test generation**. Rather than filtering only final predictions, X-Coder improves synthetic supervision by:

- generating fully synthetic tasks,
- evolving features in a domain-specific way to make tasks more solvable,
- using **dual verification** to check both solution correctness and test accuracy,
- training on the resulting high-quality synthetic corpus with an SFT-then-RL pipeline.

This broadens execution-filtered pseudo-labeling from a narrow post-hoc filter into a more general **synthetic data construction strategy**: execution and verification are used not just to select labels, but to shape the quality of the entire training set.

## Key properties

- **Validation before learning**: outputs are tested before becoming labels.
- **Constraint-aware filtering**: only candidates that satisfy an objective are kept.
- **Bootstrapping from unlabeled data**: training can improve without manual annotation.
- **Iterative improvement**: better models generate better candidates, which produce better pseudo-labels.
- **Verifier-guided synthesis**: execution can inform how synthetic tasks, solutions, and tests are generated in the first place.

## Related ideas

- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/self-training]]
- [[concepts/llm-symbolic-hybrids]]
- [[summaries/pllm-cad-synthesis-9d6940fa]]
- [[summaries/x-coder-synthetic-tasks-d266a361]]

## Takeaway

Execution-filtered pseudo-labeling uses execution or verification as a supervision source, letting models learn from their own proposals while keeping only outputs that actually work. In its stronger form, as shown by X-Coder, the same idea can guide the creation of entire synthetic training corpora, not just the filtering of candidate labels.

See also: [[summaries/automated-programming-feedback-9bec850b]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0252__scaling-spatial-reasoning-in-mllms-through-programmatic-data-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0274__hlstrans-dataset-for-c-to-hls-hardware-code-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0329__program-synthesis-via-test-time-transduction]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0483__infinite-instruct-synthesizing-scaling-code-instruction-data-with-bidirectional-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0582__autologi-automated-generation-of-logic-puzzles-for-evaluating-reasoning-abilitie]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0747__codeit-self-improving-language-models-with-prioritized-hindsight-replay]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0989__execution-based-code-generation-using-deep-reinforcement-learning]]