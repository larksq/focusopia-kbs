---
sources: [summaries/arc-prize-0afa7015.md, summaries/x-coder-synthetic-tasks-d266a361.md, summaries/geo-code-reverse-generation-72eba66d.md, summaries/hot-rolling-heuristic-synthesis-ea130119.md]
brief: LLMs iteratively search explicit heuristics and programs using feedback.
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

# LLM-Driven Heuristic Search

## Overview
LLM-driven heuristic search is a method for using a language model as an **iterative proposal engine** for discovering better human-readable rules, controllers, abstractions, transformation passes, or strategies. Rather than asking the model to produce a final answer in one shot, the workflow cycles through proposal, evaluation, repair, and refinement until the heuristic is good enough or the search budget is exhausted.

The core idea is to search over **explicit, inspectable logic** instead of opaque neural policies. That makes this approach especially useful when solutions need to be **auditable, editable, reusable, and safety-aware**.

This concept sits close to [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]], but it emphasizes a loop of search and feedback rather than a single synthesis step. It also overlaps with [[concepts/llm-planning]], [[concepts/interpretable-policies]], [[concepts/test-time-adaptation]], [[concepts/compositional-generalization]], and [[concepts/transpilation-and-compilation]] when the system uses runtime feedback to improve candidate programs.

A newer and important extension is that the same pattern can operate not only on planners and controllers, but also on **compilation, transcompilation, and synthesis pipelines**. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0505__qimeng-xpiler-transcompiling-tensor-programs-for-deep-learning-systems-with-a-ne]], LLMs propose compilation transformations while symbolic synthesis repairs mistakes, showing that heuristic search can target code transformation sequences as well as end-task policies. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0802__exedec-execution-decomposition-for-compositional-generalization-in-neural-progra]], the same search logic appears as **execution decomposition**, where a model predicts intermediate subgoals and uses execution feedback to solve synthesis tasks step by step.

## Core pattern
A typical LLM-driven heuristic search loop includes:

- **Structured ideation**: the model is prompted to suggest useful rule structures, control logic, or program skeletons.
- **Executable generation**: the model writes code or pseudocode that can be run directly.
- **Behavioral feedback**: the system reports what happened under simulation, testing, compilation, or evaluation.
- **Component-level refinement**: the model improves specific parts of the heuristic based on observed weaknesses.
- **Repeated iteration**: the search continues until a satisfactory heuristic is found or compute runs out.

In many cases, the model is not optimizing a latent policy directly. Instead, it is helping search the space of **programs, rules, transformation passes, subgoals, and abstractions**.

## Why this matters
LLM-driven heuristic search is valuable when:

- the domain requires **interpretability**;
- policies or transformation pipelines must be **auditable** or **verifiable**;
- there is a simulator, compiler, executor, or evaluator that can provide rich feedback;
- the search space is too large for manual heuristic design but too structured for pure end-to-end learning.

In these settings, the LLM acts less like a predictor and more like a **search collaborator**.

## Two important modes of use
This concept spans several closely related but distinct modes.

### 1) Heuristic program synthesis
In one mode, the LLM proposes a complete heuristic program or controller, then the system evaluates it and iterates. This is the pattern used in industrial control and grid-world planning examples, where the output is a human-readable controller that can be tested and audited.

### 2) Iterative programmatic planning
A newer formulation is **iterative programmatic planning (IPP)**, introduced in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0494__code-driven-planning-in-grid-worlds-with-large-language-models]]. In that work, the LLM synthesizes executable agent policies for grid-world tasks, and the code itself becomes the policy.

IPP combines:

- **direct code generation**,
- **pseudocode-conditioned refinement**,
- **curriculum-based prompting**,
- and an **iterative refinement mechanism** that updates code based on task performance.

This makes heuristic search concrete: rather than only proposing natural-language ideas, the model searches over runnable programs that control agents in environments such as **GRASP** and **MiniGrid**. The approach shows that code generation can outperform direct answer elicitation by a large margin when the solution needs reusable structure.

### 3) Test-time transductive synthesis
Another related formulation is **transductive program synthesis**, introduced in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0329__program-synthesis-via-test-time-transduction]]. In that work, synthesis explicitly leverages **test inputs during synthesis** rather than only generalizing from training examples.

The method treats synthesis as a form of **active learning over a finite hypothesis class**:

- candidate programs define the hypotheses,
- selected test inputs are queried,
- an LLM predicts outputs for those inputs,
- inconsistent hypotheses are eliminated,
- and a greedy maximin strategy is used to choose informative queries efficiently.

This connects heuristic search to **test-time adaptation**, because the search loop becomes informed by the actual test context. It also reinforces the idea that LLMs can help not just propose heuristics, but actively narrow the search space under uncertainty.

### 4) Compilation and transcompilation search
A further extension is **LLM-assisted symbolic compilation search**, as shown by [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0505__qimeng-xpiler-transcompiling-tensor-programs-for-deep-learning-systems-with-a-ne]]. There, the search target is not an agent policy but a sequence of transformation passes that translate tensor programs across hardware backends.

Key aspects of this mode include:

- **meta-prompted transformation passes** that propose code rewrites;
- **symbolic repair** to fix locally incorrect snippets;
- **hierarchical auto-tuning** to choose both pass parameters and pass order;
- and **cross-platform validation** to check correctness and performance.

This is an important reminder that heuristic search can be applied to **systems code** as well as reasoning code. The same proposal-refine-evaluate loop helps explore transformations when the goal is correctness, portability, and efficiency rather than just task reward.

### 5) Execution decomposition for compositional synthesis
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0802__exedec-execution-decomposition-for-compositional-generalization-in-neural-progra]] adds another closely related pattern: **execution decomposition**. ExeDec predicts intermediate execution subgoals, then uses program execution to guide each step of synthesis.

This matters because it turns heuristic search into a sequence of smaller decisions:

- the model predicts a subgoal or partial execution state,
- execution feedback checks whether the current step is on track,
- the next step is chosen conditioned on that feedback,
- and the full program emerges through incremental refinement.

ExeDec was evaluated on compositional generalization tasks derived from **RobustFill** and **DeepCoder**, and it improved both synthesis performance and compositional generalization. It also showed that even few-shot LLM prompting can benefit from an ExeDec-style decomposition strategy. This makes execution decomposition a strong example of heuristic search over **intermediate reasoning states**, not just final outputs.

## Example from industrial process control
The source document [[summaries/hot-rolling-heuristic-synthesis-ea130119]] applies this pattern to **hot steel rolling**.

Key details from that work:

- the LLM iteratively synthesizes **human-readable Python controllers**;
- the controllers govern variables such as **height reduction**, **interpass time**, and **rolling velocity**;
- a **physics-based simulator** provides behavioral feedback across operating conditions;
- the best synthesized heuristic can be checked by an **automated audit pipeline** for safety and monotonicity properties.

This illustrates how LLM-driven heuristic search can produce solutions that are not just functional, but also reviewable by domain experts.

## Example from grid-world planning
The IPP paper in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0494__code-driven-planning-in-grid-worlds-with-large-language-models]] extends the same basic search pattern into **grid-world control**.

Instead of using search or reinforcement learning directly, the framework uses **code generation as policy synthesis**. The model outputs executable programs that map environment states to action sequences, and those programs are refined over multiple iterations using task feedback.

Important implications of this example:

- the heuristic is not just a rule of thumb, but a **reusable program**;
- the search process is **feedback-driven**, not one-shot;
- prompting strategies can shape the search trajectory;
- reuse across many instances lowers amortized cost substantially;
- the approach can produce **state-of-the-art performance** on structured reasoning benchmarks.

This is a strong instance of [[concepts/symbolic-reasoning]] meeting [[concepts/program-synthesis]] through iterative search over code.

## Example from deep learning system transcompilation
QiMeng-Xpiler extends heuristic search into the domain of **tensor-program transcompilation** across hardware backends such as Intel DL Boost/VNNI, NVIDIA CUDA, AMD HIP, and Cambricon BANG.

The system combines:

- **LLM-assisted compilation passes** via predefined meta-prompts;
- **symbolic program synthesis** to repair incorrect code snippets;
- **hierarchical auto-tuning** over both transformation parameters and pass sequences;
- and **cross-platform evaluation** for correctness and performance.

This is a particularly clear example of heuristic search as a way to make expensive symbolic methods tractable. The LLM proposes candidate rewrites and the symbolic component repairs or verifies them, turning the search loop into a practical compiler workflow. The reported results suggest that this hybrid approach can deliver both high translation accuracy and substantial performance gains.

## Execution decomposition and compositional generalization
ExeDec broadens the concept beyond controller synthesis and compilation by showing that heuristic search can be organized around **compositional generalization** itself.

Its main contribution is to characterize different forms of compositional generalization desirable in program synthesis and turn them into a meta-benchmark. The model then learns to solve problems step by step by predicting execution subgoals.

This adds three important ideas to the concept:

1. **Search over subgoals** rather than full solutions.
2. **Execution-aware feedback** as a steering mechanism.
3. **Benchmarking compositional reasoning** as a first-class target.

That makes ExeDec a particularly clean bridge between [[concepts/compositional-generalization]], [[concepts/program-synthesis]], and heuristic search.

## Search budget and restarts
A notable result in the industrial control source is that **Luby-style universal restarts** work well for allocating search budget in this setting.

The practical implication is that LLM-driven heuristic search may benefit from a restart strategy instead of fragile hand-tuned run lengths. That makes the approach more robust when the payoff of individual search trajectories is unpredictable.

This connects the concept to [[concepts/universal-restarts]] and broader ideas in [[concepts/llm-heuristic-search]].

## Relationship to transduction and active learning
The transductive synthesis paper broadens this concept in an important way. Instead of only searching for a heuristic that works on held-out cases, the system can use the test inputs themselves as part of the search signal.

That means LLM-driven heuristic search can operate in at least four increasingly structured ways:

1. **Generate a heuristic** and test it.
2. **Refine the heuristic** with feedback from a simulator, compiler, executor, or evaluator.
3. **Condition the search on test inputs** to eliminate hypotheses more efficiently.
4. **Search over transformation pipelines** or execution subgoals where the objective includes correctness, portability, and performance.

This makes the concept especially relevant to tasks where robustness depends on handling edge cases, such as [[concepts/compositional-generalization]] and ARC-style reasoning.

## Relationship to code-driven planning
The IPP and ExeDec papers suggest two powerful variants of heuristic search: **code-driven planning** and **execution-guided decomposition**. In both cases, the search target is not a vague policy but a concrete program or subgoal structure that embodies the plan.

This matters because explicit code and execution traces offer several advantages:

- **interpretability**: humans can inspect the logic;
- **editability**: specific branches or heuristics can be changed;
- **reusability**: the same program can be applied to many instances;
- **amortization**: initial synthesis may be expensive, but repeated use lowers per-instance cost;
- **benchmark fit**: structured tasks often benefit from explicit state-action logic;
- **decomposition**: complex tasks can be solved by chaining simpler steps.

In this sense, IPP and ExeDec are bridges between **heuristic search**, **program synthesis**, **symbolic planning**, and **compositional reasoning**.

## Relationship to compilation and optimization
QiMeng-Xpiler shows that LLM-driven heuristic search also applies to **program transformation systems**. Instead of planning actions in an environment, the system searches for a chain of rewrites that preserves semantics while improving portability or performance.

This adds an important dimension to the concept:

- the object being searched over can be a **policy**, **controller**, **rule set**, **subgoal sequence**, or **transformation pipeline**;
- evaluation may come from a **simulator**, **proof check**, **executor**, **compiler**, or **benchmark harness**;
- symbolic methods can be used for **repair** when the LLM's proposal is locally invalid.

That makes the concept relevant not only to robotics and reasoning, but also to compiler design, autotuning, and systems optimization.

## Related concept boundaries
This concept is adjacent to but distinct from:

- **Program synthesis**: broader category of generating programs; LLM-driven heuristic search is one way to do it.
- **Symbolic reasoning**: emphasizes explicit logic and structure; heuristic search often uses symbolic artifacts.
- **Reinforcement learning**: may optimize policies directly; heuristic search often aims for interpretable code rather than latent policies.
- **Automated planning**: can also search over explicit actions or rules, but may not involve an LLM as the proposal mechanism.
- **Test-time adaptation**: the model or search process changes at inference time using test context, as in transductive synthesis.
- **Compilation / transcompilation**: the search target is a transformation pipeline rather than a decision policy.
- **Compositional generalization**: a key evaluation target when systems must combine learned skills into larger solutions.

## Takeaway
LLM-driven heuristic search uses a language model to iteratively discover explicit heuristics that can be tested, refined, repaired, decomposed, and audited. It is especially compelling in domains where transparency matters as much as performance, and where a simulator, verifier, compiler, executor, or even the test inputs themselves can close the feedback loop.

## Related pages
- [[summaries/hot-rolling-heuristic-synthesis-ea130119]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0329__program-synthesis-via-test-time-transduction]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0494__code-driven-planning-in-grid-worlds-with-large-language-models]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0505__qimeng-xpiler-transcompiling-tensor-programs-for-deep-learning-systems-with-a-ne]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0802__exedec-execution-decomposition-for-compositional-generalization-in-neural-progra]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/universal-restarts]]
- [[concepts/industrial-process-control]]
- [[concepts/test-time-adaptation]]
- [[concepts/compositional-generalization]]
- [[concepts/llm-planning]]
- [[concepts/interpretable-policies]]
- [[concepts/transpilation-and-compilation]]
- [[concepts/tensor-program-optimization]]

See also: [[summaries/geo-code-reverse-generation-72eba66d]]

See also: [[summaries/x-coder-synthetic-tasks-d266a361]]

See also: [[summaries/arc-prize-0afa7015]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0252__scaling-spatial-reasoning-in-mllms-through-programmatic-data-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0274__hlstrans-dataset-for-c-to-hls-hardware-code-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0450__synthesizing-world-models-for-bilevel-planning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0527__can-reasoning-models-reason-about-hardware-an-agentic-hls-perspective]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0593__the-graph-s-apprentice-teaching-an-llm-low-level-knowledge-for-circuit-quality-e]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0626__ecosearch-a-constant-delay-best-first-search-algorithm-for-program-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0692__abstractbeam-enhancing-bottom-up-program-synthesis-using-library-learning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0747__codeit-self-improving-language-models-with-prioritized-hindsight-replay]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0923__is-your-code-generated-by-chatgpt-really-correct-rigorous-evaluation-of-large-la]]