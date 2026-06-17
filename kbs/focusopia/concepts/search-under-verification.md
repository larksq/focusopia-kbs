---
sources: [summaries/gradient-descent-circuit-synthesis-714e9c41.md, summaries/adaptdiff-identity-guidance-dba98c4d.md, summaries/relational-hls-logic-debf0508.md, summaries/optiml-kernel-synthesis-740fd9aa.md]
brief: Search that is repeatedly gated by explicit verification checks.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-hacking-1619
  - focusopia/cluster/reward-hacking-1950
  - focusopia/cluster/reward-hacking-1978
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Search Under Verification

## Definition
**Search under verification** is a problem-solving pattern in which a system explores candidate solutions, but only accepts, scores, expands, or revises them after each candidate passes an explicit verification step. The search loop is constrained by correctness checks, compilation, tests, formal proofs, tool feedback, or other validators before optimization continues.

## Core Idea
Rather than relying on a model to produce the final answer in one shot, the system:

1. **Proposes** a candidate solution
2. **Verifies** it with an external checker or tool
3. **Uses verification outcomes** to guide the next search step
4. **Refines** only candidates that survive validation

This pattern is useful when the solution space is large, feedback is expensive, and errors are easy to introduce.

## Why It Matters
Search under verification combines two complementary strengths:

- **Exploration**: search methods can discover non-obvious improvements
- **Reliability**: verification filters out invalid or regressive candidates

That makes it especially effective in domains where correctness, safety, or resource constraints matter, such as [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], [[concepts/automated-reasoning]], code optimization, robotics, and hardware generation.

It also appears in proof-oriented systems where the search target is not a program patch but a proof step or logical transformation. In those settings, verification may be a satisfiability check, a theorem-proving obligation, or another logical gate that determines whether a branch of search is worth pursuing.

A closely related LLM pattern is [[concepts/tool-interactive-critiquing]], where a model uses external tools to evaluate part of its own output and then revises the result. CRITIC shows that this can improve free-form question answering, mathematical program synthesis, and toxicity reduction by turning validation into an explicit part of the generation loop.

## Common Verification Signals
Depending on the task, verification can include:

- unit tests
- compilation success
- type checking
- execution traces
- formal constraints
- proof obligations
- profiler feedback
- regression checks
- satisfiability checks
- subsumption checks
- tool-generated critiques
- demonstration consistency checks

Verification does not always mean full formal proof; it can also mean any deterministic or semi-deterministic gate that distinguishes valid from invalid candidates before the search proceeds.

## Variants of the Pattern
Search under verification appears in several related forms:

- **Verifier-guided search**: a verifier directly selects among candidates
- **Search with rejection**: invalid candidates are discarded before scoring
- **Search with repair**: failed candidates are revised using verifier feedback
- **Search with constrained optimization**: the verifier defines the feasible region
- **Proof-guided search**: logical checks prune proof search paths
- **Encoding-guided search**: alternative logical encodings are tried and verified for efficiency
- **Set-based verified search**: the system reasons over a whole set of candidates and uses verification to eliminate alternatives without backtracking
- **Tool-interactive self-correction**: the model generates, checks, and edits its own output using external tools, as in [[concepts/tool-interactive-critiquing]]
- **Demonstration-constrained synthesis**: candidate programs are checked against user demonstrations before search continues, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0913__programming-by-demonstration-for-long-horizon-robot-tasks]]

These variants often combine with [[concepts/hybrid-llm-symbolic-systems]] and [[concepts/llm-guided-program-optimization]]. They also overlap with solver-driven workflows in [[concepts/sat-solving]] and [[concepts/formal-verification]].

## In the OptiML Framework
The source document [[summaries/optiml-kernel-synthesis-740fd9aa]] uses this pattern as the central design principle.

OptiML treats CUDA kernel optimization as search under verification by:

- generating or proposing kernel edits with an LLM-driven policy
- compiling each candidate to ensure it is executable
- verifying candidate behavior before accepting it
- profiling each candidate with Nsight Compute
- using profiler-derived rewards to steer Monte Carlo Tree Search

In other words, the system does not optimize by guessing once; it optimizes by repeatedly proposing, checking, and refining.

## In Proof2Silicon
The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0330__proof2silicon-prompt-repair-for-verified-code-and-hardware-generation-via-reinfo]] shows a closely related pattern, but with a stronger correctness target.

Proof2Silicon uses reinforcement learning to **repair prompts** sent to frozen LLMs until they produce Dafny code that satisfies verification. Only after the Dafny program is verified does the pipeline translate it into synthesizable C and then into RTL with Vivado HLS.

This extends search under verification in two important ways:

- the search space is not just program edits, but also **prompt space**
- verification acts as a gate for **hardware synthesis**, not only software correctness

The result is a correctness-by-construction pipeline that bridges natural-language specification and silicon realization.

## Why Prompt Repair Fits the Pattern
Proof2Silicon highlights a useful design choice: if the model’s direct outputs are unreliable, it may be better to search over prompts rather than outputs.

In this setup:

- the RL agent proposes prompt revisions
- the LLM generates candidate code
- the verifier evaluates those candidates
- successful verification becomes the signal that guides future search

This is a concrete example of verification-aware search where the system learns how to ask better questions, not just how to emit better answers.

## In CRITIC
The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0847__critic-large-language-models-can-self-correct-with-tool-interactive-critiquing]] broadens the pattern from code and proof search to general-purpose LLM self-correction.

CRITIC introduces a tool-interactive loop in which an LLM:

- produces an initial answer
- consults external tools to critique or validate the answer
- revises the answer using the feedback

This is search under verification in a softer but very practical sense: the candidate is not only a program or proof, but any natural-language or structured generation. The verifier may be a search engine, a code interpreter, or another tool that exposes errors the model cannot reliably detect on its own.

CRITIC is important because it shows that verification is not limited to formal systems. It can also be implemented as iterative tool use for hallucination reduction, debugging, and toxicity mitigation. That makes the pattern relevant to [[concepts/self-correction-in-llms]] and [[concepts/tool-interactive-critiquing]] as well as to more traditional [[concepts/program-synthesis]].

## In Realizability and Realization Logic
The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0836__realizability-in-semantics-guided-synthesis-done-eagerly]] adds a more abstract and formal version of the same design pattern.

Its contribution is a pair of program logics for semantics-guided synthesis:

- **Realizability logic** analyzes a *set* of candidate programs in a forward fashion
- **Realization logic** uses that forward information backward to select a suitable candidate

Instead of searching one candidate at a time, the method eagerly reasons about synthesis alternatives using a special assertion language that tracks which options remain viable. The key payoff is a **no-backtracking guarantee**: once the logic commits to alternatives, the process is structured so it does not need to retreat and re-search.

This is important because it shows that search under verification need not be a simple propose-check-retry loop. Verification can also be used to compute symbolic information about whole candidate families, then guide the final selection stage without backtracking. That makes the pattern especially relevant to [[concepts/semantics-guided-synthesis]], [[concepts/verification-conditions]], and richer forms of [[concepts/program-synthesis]].

## In Programming-by-Demonstration for Long-Horizon Robot Tasks
The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0913__programming-by-demonstration-for-long-horizon-robot-tasks]] is a direct robotics example of search under verification.

Its system, **PROLEX**, learns programs from user demonstrations for long-horizon robot tasks. The search space contains programs with complex control flow, including nested loops and multiple conditionals. PROLEX first infers a **program sketch** that captures the overall control structure, then completes it with an **LLM-guided search** procedure.

The verification step is especially important here: PROLEX incorporates a technique for proving **unrealizability** of programming-by-demonstration problems. Candidate programs are not just searched for plausibility; they are checked against the demonstrations and against whether the sketch can actually be realized. This allows the system to prune impossible branches early and focus search on viable completions.

The reported evaluation strengthens the case for the pattern:

- on 120 benchmarks, PROLEX finds a consistent program in **80%** of cases with a 120-second time limit
- for **81%** of solved tasks, it recovers the ground-truth program with just one demonstration
- **CVC5** solves only **25%** of cases even with the ground-truth sketch
- **GPT-Synth** fails on all tasks because the environment is too complex

This shows that in long-horizon robotic imitation, verification is not merely a safety check after generation. It is a structural part of the search process that makes synthesis feasible in the first place.

## In First-Order Subsumption and Automated Reasoning
The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0627__sat-solving-for-variants-of-first-order-subsumption]] provides a lower-level reasoning example of the same pattern.

First-order theorem provers may need to perform **millions of subsumption checks** during proof search. Because first-order subsumption is NP-complete, naïve implementations become a bottleneck. The paper argues that a dedicated SAT solver can serve as an efficient verifier for different subsumption encodings, and that a learning-based choice among encodings can substantially improve theorem-proving scalability.

This is search under verification in a proof engine:

- the search explores proof branches and candidate logical transformations
- verification is performed by SAT-based checks of subsumption variants
- the result of verification determines which proof paths remain viable
- learned encoding selection improves the efficiency of the verification loop

This connects the pattern directly to [[concepts/first-order-subsumption]], [[concepts/automated-reasoning]], and the broader engineering problem of making repeated logical checks fast enough to support practical search.

## Benefits
- Reduces the risk of invalid outputs
- Makes optimization trajectories more interpretable
- Supports iterative improvement over a large search space
- Enables hybrid systems that combine LLM proposals with deterministic checks
- Works well when downstream compilation, proof checking, or synthesis is expensive and failure-prone
- Can turn expensive logical subproblems into manageable verifier calls when encodings are chosen well
- Can reason over *sets* of candidates, not just single candidates, when verification is made symbolic enough
- Can provide no-backtracking guarantees in some synthesis settings
- Extends naturally to tool-interactive self-correction for general LLM outputs
- Helps robotics systems synthesize long-horizon programs from demonstrations when direct end-to-end generation is too brittle

## Limitations
- Verification can be expensive or incomplete
- Search may stall if valid candidates are rare
- The method depends on the quality of the verifier
- Strong constraints can narrow exploration too early
- In proof systems, repeated verification can still dominate runtime if the encodings or solver interfaces are poor
- Eager reasoning over candidate sets may require richer assertion languages and more complex implementation machinery
- Tool-based critiques may be noisy, indirect, or only partially aligned with the true target objective
- In demonstration-based robot synthesis, unrealizability reasoning helps, but only when sketches and environment models are expressive enough to rule out impossible branches effectively

These tradeoffs are especially visible in hardware and verified-code workflows, where correctness checks are strict and synthesis failures are costly, in automated reasoning, where large numbers of logical checks can accumulate quickly, and in robotics, where environment complexity can make direct synthesis unreliable.

## Related Concepts
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/automated-reasoning]]
- [[concepts/hybrid-llm-symbolic-systems]]
- [[concepts/llm-guided-program-optimization]]
- [[concepts/hardware-aware-reward-modeling]]
- [[concepts/cuda-kernel-optimization]]
- [[concepts/formal-verification]]
- [[concepts/hardware-synthesis]]
- [[concepts/llm-code-generation]]
- [[concepts/verifier-guided-optimization]]
- [[concepts/sat-solving]]
- [[concepts/first-order-subsumption]]
- [[concepts/semantics-guided-synthesis]]
- [[concepts/verification-conditions]]
- [[concepts/tool-interactive-critiquing]]
- [[concepts/self-correction-in-llms]]
- [[concepts/learning-from-demonstration]]
- [[concepts/robot-program-synthesis]]
- [[concepts/unrealizability]]

## Source Connection
This concept is directly illustrated by OptiML’s workflow, where candidate CUDA transformations are compiled, verified, and profiled before being accepted into the search process.

It is also reinforced by Proof2Silicon, which uses verifier-driven reinforcement learning to repair prompts, generate verifiable Dafny code, and then synthesize hardware through a verified software-to-RTL pipeline.

The SAT-based subsumption paper adds a complementary example from automated reasoning: instead of verifying compiled artifacts, the system verifies logical relationships during proof search, and uses a dedicated SAT solver plus learned encoding selection to keep that verification loop efficient.

The realizability paper broadens the pattern further by showing that verification can operate eagerly over a candidate set, producing guidance for selection without backtracking.

CRITIC extends the same logic to general LLM generation: an output is proposed, an external tool critiques or validates it, and the model revises its answer accordingly. That makes search under verification a useful umbrella for both formal synthesis systems and tool-interactive self-correction.

Programming-by-Demonstration for Long-Horizon Robot Tasks adds a robotics-specific version of the same idea: the system searches over program sketches and completions, but uses demonstration consistency and unrealizability proofs to constrain the search. In long-horizon tasks with nested control flow, that verification layer is what makes program synthesis tractable.

See also: [[summaries/relational-hls-logic-debf0508]]

See also: [[summaries/adaptdiff-identity-guidance-dba98c4d]]

See also: [[summaries/gradient-descent-circuit-synthesis-714e9c41]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0264__multicalibration-for-llm-based-code-generation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0275__the-homological-brain-parity-principle-and-amortized-inference]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0286__searching-latent-program-spaces]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0308__program-synthesis-dialog-agents-for-interactive-decision-making]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0330__proof2silicon-prompt-repair-for-verified-code-and-hardware-generation-via-reinfo]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0341__mahl-multi-agent-llm-guided-hierarchical-chiplet-design-with-adaptive-debugging]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0352__llm-guided-evolutionary-program-synthesis-for-quasi-monte-carlo-design]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0407__synthesiz3-this-an-smt-based-approach-for-synthesis-with-uncomputable-symbols]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0484__assembly-in-directed-hypergraphs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0506__madil-an-mdl-based-framework-for-efficient-program-synthesis-in-the-arc-benchmar]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0539__a-parametric-model-for-near-optimal-online-synthesis-with-robust-reach-avoid-gua]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0627__sat-solving-for-variants-of-first-order-subsumption]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0660__piecewise-stochastic-barrier-functions]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0671__nlp-guided-synthesis-transitioning-from-sequential-programs-to-distributed-progr]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0715__optimizing-quantum-fourier-transformation-qft-kernels-for-modern-nisq-and-ft-arc]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0726__untangling-the-effects-of-down-sampling-and-selection-in-genetic-programming]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0759__rover-rtl-optimization-via-verified-e-graph-rewriting]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0792__proving-functional-program-equivalence-via-directed-lemma-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0825__ltl-learning-on-gpus]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0836__realizability-in-semantics-guided-synthesis-done-eagerly]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0847__critic-large-language-models-can-self-correct-with-tool-interactive-critiquing]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0880__hap-spmd-dnn-training-on-heterogeneous-gpu-clusters-with-automated-program-synth]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0891__integer-based-pattern-synthesis-for-asymmetric-multi-reflection-ris]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0913__programming-by-demonstration-for-long-horizon-robot-tasks]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0935__toward-trustworthy-neural-program-synthesis]]