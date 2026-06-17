---
sources: [summaries/verification-condition-proving-4b283977.md, summaries/multi-agent-path-planning-8d95bc8b.md, summaries/cuda-agent-rl-4f13e017.md, summaries/symmetry-constrained-equation-synthesis-093992b6.md, summaries/memory-aware-function-specs-7248f578.md]
brief: Iterative generation refined by symbolic, execution, or reward feedback.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2244
focusopia_cluster_tags:
  - focusopia/cluster/gamification-2244
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/gamification-1620
  - focusopia/cluster/gamification-1947
  - focusopia/cluster/unification-1975
  - focusopia/cluster/gamification-2218
  - focusopia/cluster/gamification-2244
---

# Prover-Guided Refinement

## Overview
Prover-guided refinement is an iterative generation strategy in which a system improves an initially generated candidate using feedback from a symbolic prover, compiler diagnostics, verifier, simulator, profiler, execution checker, or other structured evaluation tool. Rather than treating the first output as final, the system revises the candidate repeatedly until it becomes syntactically valid, logically stronger, more efficient, or more likely to satisfy formal checks.

The pattern appears across formal specification, hardware generation, UI representation optimization, program-analysis-driven testing, software engineering agents, LLM-based program repair, and visual program synthesis. It is central to [[summaries/memory-aware-function-specs-7248f578]], which uses symbolic feedback to refine memory-aware formal function specifications for C programs. A closely related pattern appears in [[summaries/cuda-agent-rl-4f13e017]], where automated verification and profiling are used as reliable reward signals inside a large-scale agentic RL loop for CUDA kernel generation. A newer example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0258__from-user-interface-to-agent-interface-efficiency-optimization-of-ui-representat]], which uses constraint-based optimization and iterative refinement to improve UI representations for LLM agents. Another recent instance is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0291__correcthdl-agentic-hdl-design-with-llms-leveraging-high-level-synthesis-as-refer]], where HDL generation is corrected by comparing simulation behavior against an HLS reference design. The miniKanren paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0313__typed-embedding-of-minikanren-for-functional-conversion]] shows that even the relational-programming infrastructure itself can be refined: a typed tagless-final embedding of miniKanren in Haskell preserves the verifier-to-solver workflow while removing boilerplate, type blindness, determinism annotations, and implicit generator threading. A later related use of structured feedback appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0434__hlstester-efficient-testing-of-behavioral-discrepancies-with-llms-for-high-level]], where an LLM-aided testing loop uses HLS-compatible testbenches, backward slicing, progressive reasoning, and redundancy filtering to detect behavioral discrepancies more efficiently. The newest addition is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0533__thinking-longer-not-larger-enhancing-software-engineering-agents-via-scaling-tes]], which extends the same idea from output refinement to software-agent reasoning itself: the system scales test-time compute with internal trajectory synthesis and external search guided by reward models and execution verification. A very recent refinement-oriented synthesis paper, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0654__code-repair-with-llms-gives-an-exploration-exploitation-tradeoff]], adds an important algorithmic insight: iterative code repair with LLMs creates an exploration-exploitation tradeoff, and Thompson Sampling can outperform greedy or breadth-first refinement by deciding which partial program to refine next. The visual-program-synthesis paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0819__self-training-large-language-models-for-improved-visual-program-synthesis-with-v]] broadens the pattern again by showing that coarse reward signals from existing task annotations can be used to self-train an LLM to write better visual programs even when no direct program supervision exists.

## Core idea
The workflow is typically:

1. Generate a candidate artifact with a neural model or heuristic method.
2. Validate the candidate using a prover, compiler, verifier, simulator, profiler, execution checker, or reference implementation.
3. Extract failure signals from diagnostics, proof attempts, counterexamples, runtime behavior, or reference mismatches.
4. Revise the candidate using those signals.
5. Repeat until the candidate is acceptable or the search budget is exhausted.

The key distinction is that the prover or verifier is not only a final judge; it becomes an active part of the generation loop.

In hardware design, the same pattern can use an HLS-generated implementation as a functional reference. In CorrectHDL, an LLM first drafts HDL from a C/C++ specification, syntax issues are repaired with retrieval-augmented generation, and then the design is iteratively corrected by simulating it against an HLS baseline. This makes the verifier role more concrete: the system is not merely checking whether the code parses, but whether it behaves like a trusted reference implementation.

HLSTester extends this family of ideas from generation correction into discrepancy testing. Instead of directly refining a synthesized artifact, it refines the testing process itself: source-program testbenches guide the LLM in creating HLS-compatible testbenches, backward slicing identifies key variables to monitor, and a progressive reasoning chain plus dynamic mutation generates better test inputs. A redundancy-aware filter then skips repeated hardware tests. In this sense, prover-guided refinement can target not only the final program but also the evaluation harness that reveals behavioral mismatch.

The miniKanren paper extends this logic one level deeper into synthesis infrastructure. Instead of refining only the output artifact, it refines the relational-programming embedding used to express the search itself. By moving from an inelegant functional conversion to a typed tagless-final embedding, the system preserves the same verifier-to-solver advantages while making the synthesis machinery itself easier to use and maintain.

The SWE-Reasoner paper broadens the concept again: instead of refining a single candidate after generation, the agent allocates more inference-time computation to difficult software-engineering decisions. Its internal test-time compute path synthesizes development trajectories from real repositories, while its external path searches over development steps using reward models and execution verification. This suggests that prover-guided refinement can also be viewed as a form of **reasoning-time search control**, where verification signals decide where to spend more compute.

The code-repair paper makes the search perspective even sharper. When an LLM refines programs using failed tests as feedback, the question is not only how to repair a candidate, but which candidate to repair next. The paper shows that this creates an exploration-exploitation tradeoff: exploit by refining the program that already passes the most tests, or explore a weaker candidate that might lead to a better solution. Framing refinement as an arm-acquiring bandit and solving it with Thompson Sampling turns refinement into a principled decision process rather than a fixed greedy loop. That insight generalizes the concept beyond formal proof and verification into any iterative repair setting where multiple candidate trajectories compete for limited model calls.

The visual program synthesis paper adds a multimodal version of the same pattern. Because expert-written visual programs are scarce, the authors derive a coarse reward signal from existing task annotations and use reinforced self-training to improve an LLM’s ability to synthesize visual programs for object detection, compositional visual question answering, and image-text retrieval. This is a strong example of prover-guided refinement without a literal theorem prover: the feedback signal is task-level and approximate, but it still plays the same role of steering the generator toward better structured outputs.

## Why it matters
Many reasoning tasks produce outputs that look plausible but fail under formal scrutiny. Prover-guided refinement helps close this gap by turning correctness feedback into actionable guidance.

This is especially useful when:

- the output space is large or ambiguous,
- exact correctness matters more than fluency,
- failures can be localized through diagnostics,
- and symbolic tools can provide reliable rejection signals.

In the source papers, this approach improves the validity of generated formal specifications, helps filter out false positives that LLM-only judges may accept, supports practical optimization of UI representations for LLM agents, enables agentic HDL design that remains functionally correct while still improving area and power relative to conventional HLS, and accelerates testing of HLS discrepancies by using structured analysis and LLM guidance to generate more effective testbenches. The miniKanren paper adds an important infrastructure-level example: prover-guided refinement can also apply to the *encoding* of relational synthesis itself, where a better typed embedding yields cleaner abstractions without sacrificing speed. SWE-Reasoner shows that the same principle scales to software agents: execution feedback and reward-guided search can improve code reasoning even when the base model is smaller, because more compute is spent where the problem is hardest.

Code Repair with LLMs adds a complementary lesson: when several candidate programs can each be refined, the best next action may be to explore a less promising branch rather than always exploiting the current best one. This makes prover-guided refinement not only a correctness mechanism, but also a search-allocation problem.

The visual program synthesis paper shows that the same strategy can work even when the feedback is only approximate and the target is multimodal. Rather than requiring expensive direct supervision, the system reuses existing annotations as a proxy reward and improves synthesis through experience. That makes prover-guided refinement relevant not only for exact symbolic reasoning, but also for weakly supervised [[concepts/multimodal-reasoning]] where structure still matters.

## Typical signals used for refinement
Prover-guided refinement may use several kinds of feedback:

- compiler errors
- type-checking failures
- proof obligations that cannot be discharged
- counterexamples
- failed attempts to prove the negation of a candidate
- toolchain warnings that reveal missing constraints
- simulation mismatches against a reference design
- profiling or benchmark regressions that expose performance flaws
- token-cost or representation-efficiency penalties
- awkward or verbose implementation structure that reveals an insufficient abstraction boundary
- coverage gaps, redundant tests, or testbench incompatibilities that reveal weaknesses in the evaluation harness itself
- execution-verification failures that indicate an agent’s chosen development step is unproductive
- reward-model signals that help rank candidate trajectories during search
- failed test cases used to guide code repair, where the refinement policy must decide whether to exploit the best candidate or explore an alternate one
- coarse task-level rewards derived from existing annotations, as in visual program synthesis

These signals help pinpoint what part of a candidate is inconsistent, underspecified, inefficient, or otherwise suboptimal.

## Relationship to neuro-symbolic systems
Prover-guided refinement is a common pattern in [[concepts/neuro-symbolic-reasoning]] and other [[concepts/llm-symbolic-hybrids]] systems. Neural models provide flexibility and coverage, while symbolic tools provide precision and rejection power.

In the linked papers, this combination is used for [[concepts/formal-verification]] of memory-manipulating C code, for high-performance CUDA kernel synthesis, for UI representation optimization, for hardware front-end design where HLS serves as a functional reference, for HLS discrepancy testing where program-analysis signals and LLM-generated testbenches are combined to expose behavioral mismatches, and for software-engineering agents where execution verification and reward-guided search improve test-time reasoning. The miniKanren paper shows that the same design principle can also improve the synthesis substrate itself: a typed relational embedding can preserve logical expressiveness while making the search engine more compositional and less error-prone.

The code-repair paper adds a bandit-style perspective to this hybrid pattern. The symbolic side is still the test oracle, but the neural system must now choose how to allocate exploration across multiple candidate repairs. That makes the hybrid loop not only symbolic-plus-neural, but also probabilistic search under limited feedback.

The visual program synthesis paper broadens the hybrid pattern to a setting where the reward signal is coarse rather than formal. The system still uses structured feedback to shape generation, but the supervision comes from existing annotations instead of a theorem prover. This suggests a spectrum from hard symbolic validation to softer reward-guided refinement.

## Relationship to relational programming and synthesis infrastructure
The miniKanren paper connects prover-guided refinement to [[concepts/relational-programming]] and [[concepts/program-synthesis]] at the representation layer. Earlier functional conversion made miniKanren more performant, but at a cost: it was oblivious to types, required determinism annotations, and used implicit generator threading. The typed tagless-final embedding corrects those weaknesses by making the relational DSL itself more principled and ergonomic.

This matters because synthesis systems often accumulate complexity in the host-language encoding rather than in the search problem itself. A refinement loop can therefore target not only candidate programs, but also the *machinery* used to express constraints, generators, and search control. In that sense, the paper is a reminder that prover-guided refinement can improve both outputs and the abstraction layer that produces them.

## Relationship to agent interfaces
The UIFormer paper broadens this concept by shifting the target from code or specifications to [[concepts/ui-representation-optimization]]. Here, refinement is applied to the *agent-facing interface* itself: the system synthesizes transformation programs that make UI trees easier for LLM agents to process.

This is a useful extension of prover-guided refinement because the feedback loop need not only improve whether an artifact is correct; it can also improve whether the artifact is efficient for downstream reasoning. In this framing, symbolic constraints and iterative rewards help produce a better interface between raw UI state and agent action selection.

## Relationship to agentic reinforcement learning
CUDA Agent broadens the concept by showing that refinement signals need not stay in a simple generate-verify-resubmit loop. Instead, verification, profiling, and environment feedback can be wrapped into a skill-learning setup where the model improves its intrinsic optimization ability over many episodes.

SWE-Reasoner pushes this further for software engineering agents. Rather than relying on a larger model alone, it uses test-time compute to explore multiple reasoning paths, synthesize trajectories from real repositories, and search over development decisions with execution verification and reward-model guidance. That makes prover-guided refinement a special case of a wider family of [[concepts/agentic-rl]] systems: the environment evaluates candidate actions or artifacts, and the system updates its policy based on those evaluations. In this framing, verification is not only a filter for outputs, but also a source of reward shaping for specialized reasoning and code synthesis.

The code-repair paper fits naturally here as well. Thompson Sampling can be understood as a lightweight decision policy for allocating refinement steps across candidates, a small but important analogue of larger agentic exploration strategies.

## Relationship to correctness-driven hardware design
CorrectHDL shows how prover-guided refinement can be adapted to hardware design flows. Rather than relying on the LLM alone to produce correct HDL, the framework uses a conventional HLS toolchain as a reference implementation and then iteratively repairs the LLM output until simulation behavior matches the reference.

This is a strong example of [[concepts/verifiable-generation]] in an engineering domain where syntax correctness is not enough. A design can be parseable and still functionally wrong. By treating HLS as a reference oracle, the system turns a correctness-driven compilation flow into a feedback signal for an otherwise hallucination-prone generator. The result is a hybrid pipeline in which generative flexibility and traditional design rigor complement each other.

## Relationship to HLS discrepancy testing
HLSTester shows that prover-guided refinement can also support *testing* rather than just synthesis. The system uses LLMs to adapt software testbenches into HLS-compatible ones, applies backward slicing to identify key variables, and combines dynamic mutation with progressive reasoning to generate more effective inputs. Redundancy-aware filtering prevents repeated simulation from wasting time.

This is important because it demonstrates a broader view of refinement: the loop can improve the *quality of evidence* used to judge a system, not only the system being judged. In HLS workflows, where behavioral mismatches may emerge only under specific stimuli, better test generation can be just as valuable as better candidate generation.

## Relationship to self-training for visual program synthesis
The visual program synthesis paper shows that prover-guided refinement can also work when there is no literal verifier and no direct program annotation. Instead, the model is improved through reinforced self-training using weak reward derived from existing task labels. That makes the system a bridge between [[concepts/weak-supervision]], [[concepts/program-synthesis]], and [[concepts/compositional-reasoning]].

This is an important expansion of the concept because it suggests that refinement need not depend on formal proof obligations. Any structured task feedback that can distinguish better from worse candidates may serve the same role, provided the model can iterate over it. In multimodal settings, that may be enough to bootstrap program-like reasoning from ordinary supervision.

## Relationship to test-time compute in software engineering agents
SWE-Reasoner extends the prover-guided refinement mindset into agent planning and search. Its internal test-time compute path synthesizes multi-stage reasoning trajectories from repository context, while its external path uses development-process-based search guided by reward models and execution feedback. Instead of waiting until the final answer to check correctness, the system allocates compute at critical decision points.

This connects prover-guided refinement to [[concepts/test-time-compute-scaling]] and to [[concepts/execution-verification]] in software engineering. The implication is that refinement is not only a post-hoc repair loop; it can also be a runtime strategy for exploring, ranking, and revising candidate development steps. In practice, this helps smaller open-source models compete with much larger systems by reasoning longer and checking more carefully.

## Relationship to search strategy in code repair
The code-repair paper highlights an additional layer: refinement loops often contain multiple candidate programs, and the search policy itself matters. Greedy choice can overcommit to one candidate, while breadth-first search can waste computation on unpromising branches. Thompson Sampling provides a middle ground by balancing uncertainty and observed performance.

This suggests a useful sub-concept inside prover-guided refinement: when the verifier can score many candidates, the main problem is often *which candidate to refine next*, not only *how* to refine it. That makes the concept closely related to [[concepts/search-control]] and [[concepts/exploration-exploitation]], even when the domain is symbolic synthesis rather than reinforcement learning.

## Example from the source documents
In the formal-specification paper, the system generates candidate memory-aware function specifications from natural-language problem descriptions and function signatures. It then iteratively improves them using diagnostics from symbolic provers and the verification pipeline.

A particularly important refinement mechanism is to try proving the negation of a candidate specification with concrete examples. If the negation can be proven, the candidate is rejected. This makes the refinement loop more than heuristic search: it becomes a machine-checked filter for plausible but wrong outputs.

In CUDA Agent, the environment is different but the principle is similar. The system uses a skill-augmented CUDA development environment with automated verification and profiling to provide reliable reward signals. Instead of merely asking whether a candidate kernel is valid, the system also measures whether it is fast enough, turning performance feedback into a learning signal for better kernel generation.

In UIFormer, the refinement loop targets UI transformation programs. The system constrains the search space with a domain-specific language, then uses correctness and efficiency rewards to synthesize transformations that reduce token usage while preserving or improving agent performance. This is a clear example of prover-guided refinement applied to [[concepts/token_efficiency]] and [[concepts/llm-agents]].

In CorrectHDL, the system begins with C/C++ program specifications, has an LLM draft HDL, repairs syntax with RAG, and then iteratively checks simulation behavior against an HLS-generated baseline. This expands the notion of refinement from proof and verification into a broader correctness loop over executable reference behavior. It also shows that the final design can be both functionally correct and more efficient than plain HLS, suggesting that reference-guided refinement is useful even when the reference itself is not the desired end state.

In HLSTester, the target is the testing workflow rather than the generated implementation. Source testbenches guide the generation of HLS-compatible tests, backward slicing identifies the right variables to monitor, and redundancy-aware filtering reduces repeated simulation. This makes discrepancy detection faster and more accurate, showing that prover-guided refinement can apply to the *search for bugs* as well as the search for solutions.

In the miniKanren embedding paper, the refinement target is the implementation of the relational engine itself. The result is not merely a more elegant encoding, but one that retains the earlier functional-conversion performance advantages while eliminating several sources of accidental complexity. That makes it an example of prover-guided refinement applied to the *synthesis framework* rather than only to the synthesized artifact.

In SWE-Reasoner, the refinement target is agent reasoning under time budget. The framework synthesizes trajectories from repository context, rejects weak trajectories, and searches over development decisions using reward models and execution feedback. This shifts prover-guided refinement from artifact repair to *decision-path refinement*, where the agent’s intermediate reasoning becomes the object of optimization.

In Code Repair with LLMs, the refinement target is a partially correct program. The system uses test-case feedback to select which candidate to improve next, and the key insight is that better performance comes from balancing exploration and exploitation rather than always refining the current best candidate. This adds a search-theoretic lens to the concept and shows that even simple iterative code repair benefits from principled decision policies.

In Self-Training Large Language Models for Improved Visual Program Synthesis With Visual Reinforcement, the refinement target is the LLM’s ability to produce visual programs. The system uses coarse reward derived from existing task annotations to improve object detection, compositional visual question answering, and image-text retrieval. This demonstrates that refinement can be driven by task-level feedback even when explicit expert programs do not exist.

## Benefits
Prover-guided refinement offers several advantages:

- increases validity of generated formal artifacts
- reduces reliance on brittle one-shot generation
- exposes hidden logical errors early
- creates a feedback loop grounded in formal evidence
- supports scalable synthesis where human-crafted specifications are expensive
- can be extended from correctness to performance optimization when profiling or efficiency rewards are included
- can improve downstream agent interfaces, not just the generated artifact itself
- can use executable references such as HLS or simulators to guide correction in software and hardware domains
- can improve the abstraction layer of synthesis systems, not only their outputs, by making relational embeddings or DSL encodings cleaner and safer
- can accelerate testing workflows by generating better inputs and avoiding redundant simulations
- can scale software-agent reasoning by directing more test-time compute to hard development decisions
- can improve iterative code repair by allocating limited refinement calls across candidates using exploration-exploitation-aware search
- can bootstrap multimodal program synthesis from weak task-level rewards when direct program supervision is unavailable

## Limitations
The approach is not free:

- prover feedback may be coarse or hard to interpret
- iterative loops can be expensive
- refinement may improve syntax without guaranteeing semantic completeness
- success depends on the quality of the verification environment
- profiling-based reward can be noisy or hardware-dependent
- efficiency optimization may introduce tradeoffs with representation completeness
- reference-driven correction may inherit the limits of the chosen baseline, even when it improves over that baseline in efficiency
- infrastructure refinement can still leave unresolved tradeoffs between expressiveness, abstraction, and implementation complexity
- testing-oriented refinement can still miss rare behaviors if the generated inputs fail to cover the right regions of the search space
- test-time-compute scaling can improve results without guaranteeing that the search explores the truly best reasoning path
- exploration-exploitation policies can still waste compute if candidate scores are noisy or if the search space is poorly calibrated
- weak reward signals, as in visual program synthesis, may be too coarse to capture fine-grained correctness

So prover-guided refinement is best seen as a disciplined search strategy, not a full replacement for understanding or human review.

## Related concepts
- [[concepts/formal-verification]]
- [[concepts/neuro-symbolic-reasoning]]
- [[concepts/llm-symbolic-hybrids]]
- [[concepts/memory-aware-specification]]
- [[concepts/benchmark-design]]
- [[concepts/agentic-rl]]
- [[concepts/tool-using-agents]]
- [[concepts/reward-driven-learning]]
- [[concepts/ui-representation-optimization]]
- [[concepts/token_efficiency]]
- [[concepts/llm-agents]]
- [[concepts/high-level-synthesis]]
- [[concepts/verifiable-generation]]
- [[concepts/symbolic-and-neural-hybrids]]
- [[concepts/relational-programming]]
- [[concepts/program-synthesis]]
- [[concepts/miniKanren]]
- [[concepts/tagless-final-embeddings]]
- [[concepts/backward-slicing]]
- [[concepts/llm-aided-testing]]
- [[concepts/test-input-generation]]
- [[concepts/redundancy-filtering]]
- [[concepts/test-time-compute-scaling]]
- [[concepts/execution-verification]]
- [[concepts/development-process-search]]
- [[concepts/exploration-exploitation]]
- [[concepts/search-control]]
- [[concepts/llm-based-program-repair]]
- [[concepts/weak-supervision]]
- [[concepts/multimodal-reasoning]]
- [[concepts/compositional-reasoning]]

## Related summaries
- [[summaries/memory-aware-function-specs-7248f578]]
- [[summaries/cuda-agent-rl-4f13e017]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0258__from-user-interface-to-agent-interface-efficiency-optimization-of-ui-representat]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0291__correcthdl-agentic-hdl-design-with-llms-leveraging-high-level-synthesis-as-refer]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0313__typed-embedding-of-minikanren-for-functional-conversion]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0434__hlstester-efficient-testing-of-behavioral-discrepancies-with-llms-for-high-level]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0533__thinking-longer-not-larger-enhancing-software-engineering-agents-via-scaling-tes]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0654__code-repair-with-llms-gives-an-exploration-exploitation-tradeoff]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0819__self-training-large-language-models-for-improved-visual-program-synthesis-with-v]]

## Takeaway
Prover-guided refinement turns symbolic failure, verification output, simulation mismatches, profiling regressions, execution feedback, weak task rewards, and test-case repair signals into useful guidance for generation systems, making correctness and optimization iterative rather than one-shot guesses.

See also: [[summaries/symmetry-constrained-equation-synthesis-093992b6]]

See also: [[summaries/multi-agent-path-planning-8d95bc8b]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0192__multimat-multimodal-program-synthesis-for-procedural-materials-using-large-multi]]

See also: [[summaries/verification-condition-proving-4b283977]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0247__accelerating-training-speed-of-tiny-recursive-models-with-curriculum-guided-adap]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0269__nice-to-meet-you-synthesizing-practical-mlir-abstract-transformers]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0302__trotterized-variational-quantum-control-for-spin-chain-state-transfer]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0335__data-driven-learning-of-feedback-maps-for-explicit-robust-predictive-control-an-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0401__psyche-r1-towards-reliable-psychological-llms-through-unified-empathy-expertise-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0522__generating-pragmatic-examples-to-train-neural-program-synthesizers]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0588__how-efficient-is-llm-generated-code-a-rigorous-high-standard-benchmark]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0676__can-llms-plan-paths-with-extra-hints-from-solvers]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0830__mathcal-b-coder-value-based-deep-reinforcement-learning-for-program-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0852__swissnyf-tool-grounded-llm-agents-for-black-box-setting]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0885__reinforcement-learning-and-data-generation-for-syntax-guided-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0962__towards-efficient-controller-synthesis-techniques-for-logical-ltl-games]]