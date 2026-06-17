---
sources: [summaries/controllable-code-completion-d81d695c.md, summaries/kapso-synthesis-framework-2864f9da.md, summaries/sparc-unit-test-synthesis-372cd1da.md, summaries/neuroprolog-cocktail-effect-a70a8e5a.md, summaries/first-order-algorithm-synthesis-9d4b7c45.md, summaries/hierarchical-model-reduction-5add6350.md, summaries/trace-guided-test-synthesis-c960d4a2.md, summaries/e8-octonionic-unification-78a81a18.md, summaries/multiple-choice-query-synthesis-069c06e0.md, summaries/traceable-refinement-synthesis-95e736fd.md]
brief: Automatic recovery of formal specs from intent into checkable artifacts
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/unification-1948
  - focusopia/cluster/active-learning-1982
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Formal Specification Synthesis

Formal specification synthesis is the process of turning informal intent, requirements, examples, observed behavior, clarification dialogue, structural constraints, traces, execution feedback, or problem statements into a precise formal artifact that can be checked by a proof assistant, verifier, test generator, planner, compiler, fuzzer, controller, benchmark harness, or other formal reasoning tool. Instead of writing specifications manually, the goal is to generate them automatically from natural language, examples, program context, traces, interaction, latent rules recovered from task structure, or execution feedback.

This concept sits at the intersection of [[concepts/formal-verification]], [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/llms]]. It is especially important when specifications are missing, incomplete, ambiguous, or overly broad, because verification depends on having something precise to prove against. It also overlaps with [[concepts/active-learning]], [[concepts/program-disambiguation]], [[concepts/testing-for-reachability]], [[concepts/controllable-generation]], [[concepts/invariant-synthesis]], [[concepts/type-systems-in-ml]], [[concepts/traceable_refinement]], [[concepts/abstraction-learning]], [[concepts/deductive synthesis]], [[concepts/benchmark datasets]], [[concepts/automated-reasoning]], [[concepts/denotational-semantics]], [[concepts/hoare-logic]], [[concepts/loop-verification]], [[concepts/algebraic-geometry]], [[concepts/polynomial-invariants]], and [[concepts/loop-synthesis]] when the synthesis process uses queries, traces, tests, symbolic analysis, type structure, semantic models, or algebraic structure to recover hidden intent.

It also extends into safety-critical control and uncertainty-aware synthesis. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0496__synthesis-of-safety-certificates-for-discrete-time-uncertain-systems-via-convex-]] shows that the specification need not be a logical contract alone: it can also be a control barrier certificate, a permissive safety certificate, or a probabilistic guarantee synthesized by convex optimization. In that setting, the formal artifact encodes safety for discrete-time uncertain systems, either in a worst-case robust form for bounded disturbances or as a joint-in-time probabilistic guarantee over a finite horizon for unbounded disturbances. This broadens the concept from proof obligations and invariants to controller synthesis, safety filters, input constraints, and obstacle avoidance.

A related but more algebraic line appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0507__beyond-affine-loops-a-geometric-approach-to-program-synthesis|Beyond Affine Loops: A Geometric Approach to Program Synthesis]]. There, the specification is a polynomial invariant, and the synthesis problem is to recover loops whose polynomial updates and guard conditions satisfy that invariant. The paper shows that formal specification synthesis can be reduced to solving polynomial equations derived via algebraic geometry, extending prior affine-loop-only methods to polynomial updates, guarded loops, and arbitrary polynomial invariants. This is a strong example of how the concept reaches into symbolic mathematics as well as software verification.

Another important branch is temporal-logic synthesis for agent programs. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0573__ltlf-synthesis-on-first-order-agent-programs-in-nondeterministic-environments|LTLf Synthesis on First-Order Agent Programs in Nondeterministic Environments]] studies how to synthesize policies for high-level Golog programs so that they realize the program while satisfying an [[concepts/ltl|LTLf]] temporal specification under environmental nondeterminism. The method constructs a finite game arena from a first-order action theory and then solves a game to obtain a winning policy. This shows that specification synthesis can also target robust agent behavior, not just proof obligations: the synthesized artifact can be a policy that is correct across all admissible environmental behaviors.

A newer and important addition is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0738__inductive-predicate-synthesis-modulo-programs-extended|Inductive Predicate Synthesis Modulo Programs (Extended)]]. That work proposes **Inductive Predicate Synthesis Modulo Programs (IPS-MP)**, where unknown predicates appear under `assume` and `assert` statements and therefore behave like specifications modulo program semantics. The paper argues that many analysis tasks reduce to synthesizing pure, loop-free Boolean predicates relative to a program, and that this restricted form of synthesis is both more efficient than general-purpose synthesis and expressive enough to encode verification tasks. It also shows that IPS-MP reduces to constrained Horn clause satisfiability and can encode challenging problems such as parameterized model checking. This strengthens the idea that formal specification synthesis is not only about writing whole contracts or invariants, but also about inserting minimal synthesis features into programs so that analysis and verification can be driven by local, checkable predicates.

Formal specification synthesis also applies to **motion and control programs**. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0104__lamp-language-assisted-motion-planning-for-controllable-video-generation|LAMP]] treats natural-language motion requests as a specification problem: it synthesizes explicit motion programs from text, then deterministically maps those programs to 3D trajectories for objects and cameras. This extends specification synthesis beyond theorem proving into executable control, where the synthesized artifact is not a proof contract but a motion plan that can be interpreted, checked, and rendered reliably.

The newest related document, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0804__task-synthesis-for-elementary-visual-programming-in-xlogoonline-environment|Task Synthesis for Elementary Visual Programming in XLogoOnline Environment]], adds an educational synthesis perspective. It introduces XLogoSyn, which synthesizes high-quality practice tasks for novice learners in XLogoOnline by combining symbolic execution and constraint satisfaction. Given a reference task, the system generates new tasks at varying difficulty levels to expand limited exercise coverage and better match learner needs. This is a direct example of specification synthesis for educational content: the formal artifact is not a proof obligation or controller, but a structured learning task whose constraints preserve pedagogical intent while adapting complexity. Its deployment inside XLogoOnline also shows that synthesized specifications can become live educational infrastructure.

The newest related document, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0771__optimal-control-synthesis-with-relaxed-global-temporal-logic-specifications-for-]], adds an important control-theoretic extension. It shows that when a global temporal logic mission for a homogeneous multi-robot team is infeasible, the specification itself can be **relaxed** according to formal user preferences. Those preferences are encoded as a Weighted Finite-state Edit System, which induces a relaxed specification automaton that enumerates allowable mission relaxations and their costs. The synthesis problem is then solved with a Mixed Integer Linear Programming formulation that combines team motion with the relaxed automaton. This is a strong example of formal specification synthesis because the formal artifact is not just a contract to satisfy, but a structured space of admissible relaxations that preserves progress toward mission fulfillment while avoiding explicit product-automaton state explosion.

Another important branch is **interaction-guided disambiguation**. In [[summaries/multiple-choice-query-synthesis-069c06e0]], the Socrates system asks users to choose among a small set of high-level behaviors instead of labeling examples directly. This is relevant because the same ambiguity that makes code specifications hard to write also makes user intent hard to infer. Multiple-choice query synthesis can help by eliciting intent with less burden than free-form labels, presenting semantically meaningful options, enabling formal reasoning about which query best reduces ambiguity, and making the clarification process more interpretable.

A broader lesson from the literature is that the same structure appears in other domains that demand explicit, falsifiable claims. The [[summaries/e8-octonionic-unification-78a81a18|E_8 \times \omega E_8 octonionic unification program]] is framed as a catalogue of experimentally vulnerable predictions rather than a single monolithic theory. That style of organizing claims into testable pieces mirrors the logic of specification synthesis: complex intent becomes useful only when decomposed into checkable statements.

Recent work on [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0098__quokka-accelerating-program-verification-with-llms-via-invariant-synthesis]] shows that the same idea applies inside program verification itself. Quokka uses large language models to propose loop invariants, then directly validates whether each candidate helps prove the target assertion. That evaluation-centric approach is not full specification synthesis, but it is closely related: the system is still trying to recover a formal statement strong enough to support proof, and it demonstrates that LLMs can be useful when the synthesis loop is anchored by sound checking.

The same pattern also appears in generative media. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0104__lamp-language-assisted-motion-planning-for-controllable-video-generation|LAMP]] treats natural-language motion requests as a specification problem: it synthesizes explicit motion programs from text, then deterministically maps those programs to 3D trajectories for objects and cameras. This extends specification synthesis beyond theorem proving into executable control, where the synthesized artifact is not a proof contract but a motion plan that can be interpreted, checked, and rendered reliably.

A newer line of work shows that the concept also applies to robust decision making under uncertainty. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0133__optimization-based-robust-permissive-synthesis-for-interval-mdps]] formulates robust permissive synthesis for [[concepts/interval-mdp]]s as a global mixed-integer linear program (MILP) with robust Bellman constraints. Rather than synthesizing a single policy, the method synthesizes a permissive controller that keeps multiple actions enabled while guaranteeing that every compliant strategy satisfies the specification under all admissible transition realizations. This is a strong example of specification synthesis in the control setting: the synthesized object is a formal constraint system that preserves both correctness and flexibility.

Type-guided code generation adds another important dimension. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0199__learning-to-guarantee-type-correctness-in-code-generation-through-type-guided-pr|TyFlow]] shows that a model can be trained to internalize type reasoning by changing the synthesis representation itself, maintaining an isomorphism between type derivation trees and synthesis derivation trees. Instead of generating text tokens and rejecting ill-typed outputs afterward, the system generates synthesis decision sequences that are already aligned with the type system. This reinforces a key insight for formal specification synthesis: sometimes the best way to obtain a checkable artifact is to make the structure of the artifact mirror the formal system that will validate it.

The newest example in this theme is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0331__towards-automated-verification-of-llm-synthesized-c-programs|Towards Automated Verification of LLM-Synthesized C Programs]], which presents SynVer, a synthesis-and-verification framework for C programs that uses an LLM to search for candidate programs while imposing syntactic and semantic biases that make the candidates easier to verify automatically. Built on top of Verified Software Toolchain, the tool automates specification verification across coding examples, Separation Logic assertions, and API specifications. This work strengthens the core idea of formal specification synthesis: the formal artifact is most useful when it is shaped from the start to be amenable to automated proof or checking.

SLR, the newest example in the reasoning-benchmark direction, shows that the concept also applies to building curriculum tasks and validation programs at scale. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0243__slr-automated-synthesis-for-scalable-logical-reasoning|SLR]] automates the synthesis of an inductive reasoning task, a validation program, and the latent ground-truth rule from a user task specification. SLR shows that specification synthesis can be fully automated at scale, with no human annotations, and can be used not only to generate formal artifacts but also to build curriculum benchmarks and training signals for reasoning models. That broadens the concept from single-instance specification recovery to large-scale synthesis of structured reasoning environments.

The same theme now appears in directed fuzzing. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0265__locus-agentic-predicate-synthesis-for-directed-fuzzing|Locus]] synthesizes predicates that represent semantically meaningful intermediate states on the path toward a target program state. These predicates act like formal milestones: they can reject executions that are unlikely to reach the target, while also supplying additional coverage guidance. Locus combines program analysis tools with symbolic execution to iteratively refine predicates and ensure they strictly relax the target state, reducing false rejection risk. This is a practical instance of specification synthesis where the synthesized artifact is not a proof contract but a search-guiding predicate for vulnerability discovery.

A newer document, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0430__semantics-of-sets-of-programs|Semantics of Sets of Programs]], gives a semantic foundation for this broader family of problems. It studies how to verify properties of infinite sets of programs described by grammars and shows that compositionally verifying even simple properties requires tracking distinct behaviors over unbounded executions. The paper proves this tracking is necessary and sufficient, develops a reusable denotational-semantics framework for infinite program sets, and derives the first sound and relatively complete Hoare-style logic for such sets. This matters for formal specification synthesis because synthesized specifications often talk about families of programs, not just single programs; the semantic machinery needed to verify those families is part of what makes synthesized specifications meaningful and complete.

A recent benchmark paper, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0408__synthesis-benchmarks-for-automated-reasoning|Synthesis Benchmarks for Automated Reasoning]], adds an important infrastructure angle. It presents a growing benchmark set for deductive synthesis with [[concepts/deductive synthesis]] specifications in \(\forall\exists\)-formulas and support for the uncomputable symbol restriction. This matters because formal specification synthesis does not only need better generators; it also needs shared evaluation sets that let researchers compare systems on common ground. The benchmark work therefore complements synthesis methods by standardizing the target space of formally checkable specifications and encouraging progress in automated reasoning systems that must operate over such formulas.

A new and especially relevant result is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0782__guiding-enumerative-program-synthesis-with-large-language-models|Guiding Enumerative Program Synthesis with Large Language Models]]. It studies a hybrid strategy for formal synthesis in which an LLM is not asked to solve the benchmark directly, but instead provides syntactic guidance inside a weighted enumerative search loop. The paper shows that GPT-3.5 alone is outperformed by strong formal synthesizers on SyGuS benchmarks, but that integrating the model into an enumerative synthesizer yields significant gains over both the standalone LLM and the search engine alone. This is an important extension of formal specification synthesis because it shows how LLMs can improve the synthesis of formal artifacts when they are used as guidance for [[concepts/enumerative-search]] rather than as end-to-end solvers. It also connects the concept to [[concepts/symbolic-neural-hybrids]] and to the broader [[concepts/sygus]] ecosystem, where precise logical specifications remain the target but search can be steered by learned priors.

## Why it matters

In many real codebases, the hardest part of verification is not proving correctness but first writing a good specification. Formal specification synthesis reduces that bottleneck by helping translate intent into a machine-checkable form. When successful, it makes formal methods more practical for larger and more realistic systems.

It also matters because specification construction is often an interaction problem, not just a generation problem. Users may not know how to write a formal contract directly, but they can often recognize intended behavior when presented with clear alternatives. That makes specification synthesis closely related to [[concepts/active-learning]] and human-in-the-loop program disambiguation.

A broader lesson from the literature is that the same structure appears in other domains that demand explicit, falsifiable claims. The [[summaries/e8-octonionic-unification-78a81a18|E_8 \times \omega E_8 octonionic unification program]] is framed as a catalogue of experimentally vulnerable predictions rather than a single monolithic theory. That style of organizing claims into testable pieces mirrors the logic of specification synthesis: complex intent becomes useful only when decomposed into checkable statements.

Recent work on [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0098__quokka-accelerating-program-verification-with-llms-via-invariant-synthesis]] shows that the same idea applies inside program verification itself. Quokka uses large language models to propose loop invariants, then directly validates whether each candidate helps prove the target assertion. That evaluation-centric approach is not full specification synthesis, but it is closely related: the system is still trying to recover a formal statement strong enough to support proof, and it demonstrates that LLMs can be useful when the synthesis loop is anchored by sound checking.

The same pattern also appears in generative media. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0104__lamp-language-assisted-motion-planning-for-controllable-video-generation|LAMP]] treats natural-language motion requests as a specification problem: it synthesizes explicit motion programs from text, then deterministically maps those programs to 3D trajectories for objects and cameras. This extends specification synthesis beyond theorem proving into executable control, where the synthesized artifact is not a proof contract but a motion plan that can be interpreted, checked, and rendered reliably.

A newer line of work shows that the concept also applies to robust decision making under uncertainty. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0133__optimization-based-robust-permissive-synthesis-for-interval-mdps]] formulates robust permissive synthesis for [[concepts/interval-mdp]]s as a global mixed-integer linear program (MILP) with robust Bellman constraints. Rather than synthesizing a single policy, the method synthesizes a permissive controller that keeps multiple actions enabled while guaranteeing that every compliant strategy satisfies the specification under all admissible transition realizations. This is a strong example of specification synthesis in the control setting: the synthesized object is a formal constraint system that preserves both correctness and flexibility.

Type-guided code generation adds another important dimension. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0199__learning-to-guarantee-type-correctness-in-code-generation-through-type-guided-pr|TyFlow]] shows that a model can be trained to internalize type reasoning by changing the synthesis representation itself, maintaining an isomorphism between type derivation trees and synthesis derivation trees. Instead of generating text tokens and rejecting ill-typed outputs afterward, the system generates synthesis decision sequences that are already aligned with the type system. This reinforces a key insight for formal specification synthesis: sometimes the best way to obtain a checkable artifact is to make the structure of the artifact mirror the formal system that will validate it.

The newest example in this theme is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0331__towards-automated-verification-of-llm-synthesized-c-programs|Towards Automated Verification of LLM-Synthesized C Programs]], which presents SynVer, a synthesis-and-verification framework for C programs that uses an LLM to search for candidate programs while imposing syntactic and semantic biases that make the candidates easier to verify automatically. Built on top of Verified Software Toolchain, the tool automates specification verification across coding examples, Separation Logic assertions, and API specifications. This work strengthens the core idea of formal specification synthesis: the formal artifact is most useful when it is shaped from the start to be amenable to automated proof or checking.

SLR, the newest example in the reasoning-benchmark direction, shows that the concept also applies to building curriculum tasks and validation programs at scale. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0243__slr-automated-synthesis-for-scalable-logical-reasoning|SLR]] automates the synthesis of an inductive reasoning task, a validation program, and the latent ground-truth rule from a user task specification. SLR shows that specification synthesis can be fully automated at scale, with no human annotations, and can be used not only to generate formal artifacts but also to build curriculum benchmarks and training signals for reasoning models. That broadens the concept from single-instance specification recovery to large-scale synthesis of structured reasoning environments.

The same theme now appears in directed fuzzing. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0265__locus-agentic-predicate-synthesis-for-directed-fuzzing|Locus]] synthesizes predicates that represent semantically meaningful intermediate states on the path toward a target program state. These predicates act like formal milestones: they can reject executions that are unlikely to reach the target, while also supplying additional coverage guidance. Locus combines program analysis tools with symbolic execution to iteratively refine predicates and ensure they strictly relax the target state, reducing false rejection risk. This is a practical instance of specification synthesis where the synthesized artifact is not a proof contract but a search-guiding predicate for vulnerability discovery.

A newer document, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0430__semantics-of-sets-of-programs|Semantics of Sets of Programs]], gives a semantic foundation for this broader family of problems. It studies how to verify properties of infinite sets of programs described by grammars and shows that compositionally verifying even simple properties requires tracking distinct behaviors over unbounded executions. The paper proves this tracking is necessary and sufficient, develops a reusable denotational-semantics framework for infinite program sets, and derives the first sound and relatively complete Hoare-style logic for such sets. This matters for formal specification synthesis because synthesized specifications often talk about families of programs, not just single programs; the semantic machinery needed to verify those families is part of what makes synthesized specifications meaningful and complete.

A recent benchmark paper, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0408__synthesis-benchmarks-for-automated-reasoning|Synthesis Benchmarks for Automated Reasoning]], adds an important infrastructure angle. It presents a growing benchmark set for deductive synthesis with [[concepts/deductive synthesis]] specifications in \(\forall\exists\)-formulas and support for the uncomputable symbol restriction. This matters because formal specification synthesis does not only need better generators; it also needs shared evaluation sets that let researchers compare systems on common ground. The benchmark work therefore complements synthesis methods by standardizing the target space of formally checkable specifications and encouraging progress in automated reasoning systems that must operate over such formulas.

A new and especially relevant result is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0782__guiding-enumerative-program-synthesis-with-large-language-models|Guiding Enumerative Program Synthesis with Large Language Models]]. It studies a hybrid strategy for formal synthesis in which an LLM is not asked to solve the benchmark directly, but instead provides syntactic guidance inside a weighted enumerative search loop. The paper shows that GPT-3.5 alone is outperformed by strong formal synthesizers on SyGuS benchmarks, but that integrating the model into an enumerative synthesizer yields significant gains over both the standalone LLM and the search engine alone. This is an important extension of formal specification synthesis because it shows how LLMs can improve the synthesis of formal artifacts when they are used as guidance for [[concepts/enumerative-search]] rather than as end-to-end solvers. It also connects the concept to [[concepts/symbolic-neural-hybrids]] and to the broader [[concepts/sygus]] ecosystem, where precise logical specifications remain the target but search can be steered by learned priors.

## Core idea

A formal specification synthesis system tries to infer:

- what the user or developer intended,
- which properties are essential,
- how those properties should be expressed in a formal language,
- how to refine the result when validation shows a mismatch,
- and, in control, testing, fuzzing, benchmark construction, code-generation, or educational settings, how much behavioral flexibility can be preserved without violating the spec.

The synthesized specification should be:

- **intent-aligned**: faithful to the underlying requirement,
- **precise**: expressed in a formal language such as Lean, an effect system, a contract language, a type system, an invariant logic, a motion DSL, a controller model, a predicate language, a logic of \(\forall\exists\)-formulas, a polynomial equation system, a curriculum task schema, a benchmark generator, or an optimization model,
- **checkable**: suitable for verification, theorem proving, test generation, deterministic execution, type checking, symbolic execution, coverage guidance, benchmark validation, constraint solving, algebraic elimination, or educational evaluation,
- **repairable**: easy to update when parts are wrong,
- **interpretable**: understandable enough for users to validate,
- **flexibility-preserving** where relevant: able to admit multiple safe behaviors rather than collapsing to one rigid policy,
- **structure-aligned** when possible: represented in a way that matches the downstream formal system, as in type-guided synthesis or algebraic-geometry-based synthesis,
- **curriculum-friendly** when used for reasoning training, so that difficulty can be progressively controlled as in SLR and task synthesis for XLogoOnline,
- **search-guiding** when used in fuzzing or exploration, so that the specification acts as a meaningful intermediate milestone rather than only a final condition,
- **benchmarkable** when used in automated reasoning, so that the target specification space can be compared across systems using shared datasets,
- **reasoning-supportive** when used in math or symbolic tasks, so that the generated structure can help solve and explain complex problems,
- **semantics-aware** when synthesis ranges over infinite program families, so that the specification model can distinguish distinct behaviors across unbounded executions as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0430__semantics-of-sets-of-programs|Semantics of Sets of Programs]],
- **safety-certifying** when the target is control or autonomy, so that the result can guarantee robust or probabilistic safety under uncertainty as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0496__synthesis-of-safety-certificates-for-discrete-time-uncertain-systems-via-convex-]],
- **policy-realizing** when the target is a nondeterministic agent program, so that the result is a winning policy that satisfies temporal goals across all environmental behaviors as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0573__ltlf-synthesis-on-first-order-agent-programs-in-nondeterministic-environments|LTLf Synthesis on First-Order Agent Programs in Nondeterministic Environments]],
- **relaxation-aware** when exact satisfaction is impossible, so that the synthesis process can select the best admissible specification relaxation rather than failing outright, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0771__optimal-control-synthesis-with-relaxed-global-temporal-logic-specifications-for-]],
- **educationally structured** when the target is practice content for learners, so that synthesized tasks vary difficulty while preserving learning goals as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0804__task-synthesis-for-elementary-visual-programming-in-xlogoonline-environment|Task Synthesis for Elementary Visual Programming in XLogoOnline Environment]],
- **search-guided** when integrated with enumerative program synthesis, so that learned priors can steer a symbolic search toward promising candidates as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0782__guiding-enumerative-program-synthesis-with-large-language-models]],
- and **optimization-friendly** when the formal object is chosen to admit convex, mixed-integer, or algebraic formulations.

In practice, the formal object being synthesized may vary. It can be a pre/postcondition, a type refinement, a behavioral contract, an invariant, a reachability constraint, a predicate, a motion program, a permissive controller, an underapproximate model of allowed behavior, a validation program, a reasoning scaffold, a synthesis trace that is itself executable or checkable, a structured math-solving strategy, a \(\forall\exists\)-style deductive synthesis benchmark instance, a safety certificate for a discrete-time uncertain system, a curriculum task for learners, a polynomial system encoding a loop family, a semantic characterization of a family of programs, a temporal policy for a nondeterministic agent program, or a family of admissible relaxations of a mission specification. The unifying requirement is that the artifact must be strong enough to guide downstream reasoning while still being grounded in observable or user-confirmed intent.

## Common synthesis patterns

### 1. Requirement decomposition
Natural language intent is split into smaller atomic requirements. This makes it easier to reason about each clause independently and reduces ambiguity.

### 2. Targeted validation
The system creates tests, traces, proof checks, type checks, symbolic checks, coverage checks, benchmark instances, execution checks, algebraic constraints, optimization feasibility checks, relaxed-specification feasibility checks, or task-quality checks that correspond to individual requirements. These validation artifacts help determine whether the generated specification actually captures the intended behavior.

### 3. Traceability maps
Traceability links each test outcome to the specific requirement it was designed to validate. This makes failures interpretable rather than generic.

### 4. Localized repair
When a clause is wrong or incomplete, the system edits only the relevant part of the specification instead of regenerating everything.

### 5. Interaction-guided clarification
When intent is underspecified, the system asks targeted questions or presents structured alternatives. This can be more effective than asking users to produce a full formal spec from scratch.

### 6. Candidate generation with sound checking
LLMs can propose candidate invariants, contracts, motion clauses, validation programs, type-aligned synthesis decisions, math-reasoning steps, benchmark candidates, fuzzing predicates, polynomial synthesis constraints, temporal policies, controller certificates, curriculum tasks, or relaxed mission variants, but the synthesis loop remains grounded in verification, typing, symbolic execution, optimization, deterministic execution, or constraint solving. Quokka exemplifies this pattern by generating loop invariants and then checking whether they actually advance the proof obligation. LAMP exemplifies the same pattern in a different domain by generating motion programs that are then deterministically executed into trajectories. TyFlow exemplifies it for code generation by changing the output representation so the model learns type reasoning internally rather than relying on post-hoc rejection of ill-typed code. SLR extends the pattern by synthesizing not only a task prompt but also a validation program and a hidden rule, making the whole reasoning task machine-checkable. SynVer extends it to C verification by biasing synthesis toward programs that are easier for VST-based tooling to prove. REAMS extends the pattern into math reasoning by using synthesis-informed language methods to improve solution quality and explanation. The benchmark work adds yet another version of the pattern: candidate synthesis problems are selected and organized so that automated reasoning methods can be measured consistently on a standard dataset. The algebraic-geometry paper adds a symbolic variant of the same loop: candidate loops are encoded as polynomial systems and then checked with an SMT solver. The Golog/LTLf work adds a policy-synthesis variant: candidate policies are checked against a temporal objective in a finite game arena. The relaxed multi-robot synthesis paper adds a relaxation-aware variant: candidate mission edits are scored and optimized jointly with motion planning. Guiding enumerative synthesis with an LLM adds a complementary hybrid variant: the model provides syntactic priors that improve symbolic search instead of replacing the symbolic solver.

### 7. Optimization-based permissive synthesis
In uncertain control problems, the specification may not be a single exact policy but a set of enabled actions constrained by robust correctness. The IMDP work shows that permissive synthesis can be expressed as a MILP that maximizes enabled state-action pairs while ensuring every compliant strategy satisfies reachability or reward objectives under all admissible transition models. The safety-certificate paper generalizes the same idea in a convex-optimization setting for discrete-time uncertain systems, using SDPs to co-design barrier certificates and controllers with either worst-case or probabilistic guarantees. The relaxed-temporal-logic multi-robot paper extends this into mission relaxation, where the synthesized artifact is not only a permissive policy but also a formally ranked space of allowable specification edits.

### 8. Structure-preserving representation learning
A growing theme is that formal artifact synthesis improves when the model’s representation aligns with the structure of the formal system being targeted. TyFlow’s synthesis decision sequences, which mirror type derivation structure, are a concrete example. SLR adds another perspective: if the synthesized task itself is structured as a curriculum with executable validation, then reasoning models can be trained on increasingly complex formal forms without needing hand-labeled data. The benchmark work adds a third: if the target specification format is canonicalized, then learned systems can be compared against a stable reference problem family. The algebraic-geometry paper suggests a fourth: if the artifact is reducible to polynomial equations, then symbolic geometry itself can become the representation that preserves the specification structure. The Golog/LTLf paper adds a fifth: if the target is a temporal policy over first-order actions, then a finite game arena becomes the right structure-preserving representation. The relaxed-control paper adds a sixth: if user preferences are encoded as weighted edits, then the right structure-preserving representation is a relaxed specification automaton. The educational task-synthesis paper adds a seventh: if the output is a practice problem, then symbolic execution and constraint satisfaction can preserve the learning structure while varying difficulty. The enumerative-LLM hybrid paper adds an eighth: if the representation is a weighted search frontier, then the LLM can act as a structure-aware proposal mechanism rather than a black-box generator.

### 9. Predicate synthesis for directed search
Locus shows that formal specification synthesis can also serve search problems, not only proof or control. By synthesizing intermediate predicates that capture semantic progress toward a target state, the system turns a brittle reachability problem into a sequence of more meaningful milestones. This enables guided pruning, better coverage, and more efficient exploration in directed fuzzing.

### 10. Synthetic benchmark generation
SLR shows that specification synthesis can be used to create benchmark suites such as SLR-Bench, where prompts, rules, and validation programs are all generated from a higher-level specification. This converts specification synthesis from a one-off modeling problem into a scalable infrastructure for evaluating and training reasoning systems. The benchmark work on deductive synthesis reinforces this point by showing that automated reasoning itself benefits from a dedicated canonical benchmark family.

### 11. Reasoning-oriented problem decomposition
REAMS highlights a related pattern in mathematical problem solving: complex tasks become more tractable when the system generates an explicit reasoning structure rather than only a final answer. In this view, synthesis is not limited to formal contracts or code skeletons; it can also produce a structured solution plan that helps with explanation, search, and zero-shot reasoning on hard math problems.

### 12. Semantic abstraction over program families
The semantics-of-sets-of-programs paper adds another pattern: when the target is an infinite set of programs, successful synthesis and verification require a semantic object that can distinguish behaviors across unbounded executions. In such settings, the synthesized specification must be compositional enough to reason about grammar-generated families while still capturing the behavior differences that loops introduce.

### 13. Safety certificate synthesis for uncertain dynamics
The safety-certificate paper adds a control-theoretic pattern: when disturbances are bounded, a synthesized certificate can certify infinite-horizon safety under worst-case uncertainty; when disturbances are unbounded, martingale-based reasoning can recover finite-horizon probabilistic guarantees. In both cases, the specification is not a hand-written contract but a mathematically certified artifact derived from convex feasibility.

### 14. Algebraic synthesis of guarded loops
Beyond affine-loop verification, the geometric loop-synthesis paper shows that specifications can be translated into polynomial constraints on program updates and guards. By computing a finite set of polynomial equations whose solutions correspond to all loops satisfying the given invariant, it turns specification synthesis into symbolic algebra and SMT-based search. This pattern is especially important for mathematical program synthesis, where the downstream artifact is constrained by algebraic structure rather than by syntax alone.

### 15. Temporal-policy synthesis for nondeterministic agent programs
The Golog/LTLf paper adds a temporal-logic pattern: the synthesized artifact is a policy that must realize a high-level agent program while guaranteeing a finite-trace temporal property across all possible environment behaviors. The key synthesis move is to compile the program and specification into a finite game and then solve for a winning strategy.

### 16. Program-modulo-predicate synthesis
IPS-MP adds a new pattern in which specifications are embedded directly into program statements as unknown predicates under `assume` and `assert`. Rather than synthesizing a whole program or a standalone invariant, the system synthesizes **minimal proof-relevant predicates** whose meaning is interpreted modulo the surrounding program. This is particularly effective for verification problems that naturally reduce to pure Boolean predicates and constrained Horn clauses.

### 17. Relaxed mission synthesis
The relaxed multi-robot paper adds a pattern for infeasible temporal missions: instead of requiring exact satisfaction, the synthesis system computes a relaxed automaton that enumerates admissible specification edits and their costs. The resulting optimization problem can trade off mission fidelity and feasibility in a principled way, preserving the formal structure of the original goal while admitting user-approved degradation.

### 18. Educational task synthesis
The XLogoOnline paper adds a pedagogical pattern: the synthesized artifact is a practice task rather than a proof or controller. Symbolic execution and constraint satisfaction preserve the semantic link to the reference task while generating tasks at different difficulty levels. This shows that formal specification synthesis can support curriculum design and learner practice generation, not only verification and control.

### 19. Enumerative search guidance with learned priors
The SyGuS hybrid paper adds a pattern for formal synthesis over precise logical specifications: when direct one-shot generation fails, the system can use an LLM to bias a weighted enumerative search. The enumerator exposes partial progress, the model proposes syntactic continuations, and the loop iterates until a candidate satisfies the logical specification. This is especially useful when the specification space is exact but large, because it combines the completeness flavor of search with the flexibility of learned guidance.

## Traceable refinement

A major pattern in modern specification synthesis is **traceable refinement**. Rather than generating a specification as a single opaque artifact, the system decomposes the intent into atomic requirements, generates targeted validation tests, and maps each test back to the requirement it exercises. When validation fails, the trace reveals which clause needs repair.

This approach appears in [[summaries/traceable-refinement-synthesis-95e736fd]], where the VeriSpecGen framework uses requirement-level attribution and localized clause repair to synthesize Lean specifications more reliably.

The same idea now appears in a broader setting in [[summaries/trace-guided-test-synthesis-c960d4a2]]. There, Clouseau uses **underapproximate type specifications** and **symbolic traces** to synthesize test generators for effectful black-box systems. The traces expose latent data and control dependencies that test sequences must preserve, turning specification-like information into constraints on generated behavior. Although the target is testing rather than theorem proving, the architectural pattern is closely related: a formalized description of reachable behavior is used to guide synthesis, and traceability makes the result actionable.

LAMP broadens this pattern further. Its motion DSL is a specification language for cinematic behavior, and its natural-language-to-program pipeline mirrors traceable refinement in a control setting: the language model proposes a structured plan, the DSL constrains what is expressible, and deterministic mapping ensures that the final motion remains faithful to the specification. This shows that formal specification synthesis can produce not only proof-oriented artifacts, but also executable artifacts that serve as precise control interfaces.

Robust permissive synthesis for IMDPs also fits this refinement story. The synthesized object is not just a policy but a permissive set of safe choices, and its correctness is established through robust Bellman constraints rather than by enumerating all possible uncertainty vertices. That dualization-based encoding is itself a form of refinement: it replaces an exponential uncertainty representation with a more tractable formal model while preserving the specification semantics.

TyFlow adds a different kind of traceability: its representation makes type derivations and synthesis derivations structurally correspond, so the artifact is checkable not only at the semantic level but at the representation level. This suggests that in some domains, synthesis quality improves when the representation itself becomes a mirror of the proof or typing discipline.

SLR adds a complementary refinement loop at the benchmark level. Instead of refining a single specification artifact, it synthesizes prompt, validator, and ground-truth rule together so that the resulting reasoning task can be evaluated end-to-end. That makes the whole synthesis process traceable from task specification to executable reward.

Locus contributes a related refinement loop for fuzzing. Candidate predicates are synthesized and then iteratively refined using program analysis and symbolic execution until they remain strong enough to prune unpromising executions while still safely relaxing the target state. This shows that traceable refinement can operate over search guidance as well as over proof artifacts.

REAMS can also be read through this lens: instead of refining a formal contract, it refines the reasoning structure used to attack a hard math problem. The generated reasoning process acts as a kind of executable specification for the solution path.

The benchmark paper adds a final refinement dimension: by providing a canonical, growing set of deductive synthesis problems, it refines the evaluation substrate itself. In that sense, benchmark synthesis is not just about generating individual artifacts, but about shaping the shared space in which automated reasoning methods are judged.

This broadens formal specification synthesis beyond pure contracts. A specification can also be a reachability guide, a trace constraint, an underapproximate behavioral model, a motion program, a permissive controller, a validation program, a curriculum-level reasoning task, a type-aligned synthesis trace, a structured math-solving plan, a \(\forall\exists\) benchmark instance, a polynomial equation system, a safety certificate, a semantic model of program families, a temporal policy for a nondeterministic agent program, a set of admissible mission relaxations, or a pedagogical task with variable difficulty, as long as it is precise enough to drive downstream reasoning.

## Interactive disambiguation as specification synthesis support

A newer and complementary idea is to use **multiple-choice queries** to disambiguate intent before or during specification synthesis. In [[summaries/multiple-choice-query-synthesis-069c06e0]], the Socrates system asks users to choose among a small set of high-level behaviors instead of labeling examples directly.

This is relevant to formal specification synthesis because the same ambiguity that makes code specifications hard to write also makes user intent hard to infer. Multiple-choice query synthesis can help by:

- eliciting intent with less user burden than free-form labels,
- presenting semantically meaningful options rather than raw examples,
- enabling formal reasoning about which query best reduces ambiguity,
- and making the clarification process more interpretable.

In this view, specification synthesis is not only about generating a formal artifact; it is also about choosing the right interaction mechanism to recover the missing intent behind that artifact.

## Relation to invariant synthesis and program verification

Loop invariants are a specific, high-value instance of specification synthesis. They are formal statements that make a proof go through, and discovering them automatically is often the key step in program verification. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0098__quokka-accelerating-program-verification-with-llms-via-invariant-synthesis]] shows that LLMs can help generate useful invariants, but only when the overall pipeline remains evaluation-driven and proof-aware.

That result reinforces an important principle for this concept: successful specification synthesis is not just about producing text that looks formal. The specification must be verified against the target proof or behavior, and the system must be able to judge whether a candidate statement is actually useful.

Type correctness in code generation is another instance of the same principle. TyFlow demonstrates that type constraints can be internalized rather than imposed externally. The synthesis process itself can be made to respect the formal structure of the type system, which means the model is no longer merely trying to avoid errors but is learning a structured reasoning procedure that supports correctness by construction.

Invariant synthesis modulo programs makes the same point from a different angle. IPS-MP shows that verification tasks can be reframed as the synthesis of predicates that sit directly inside the source program and are interpreted under its semantics. This is a stronger, more local form of specification synthesis than a standalone contract: the unknown predicate becomes part of the program and must be synthesized in a way that makes the whole program analyzable. The reduction to constrained Horn clauses also places the problem squarely in the space of automated reasoning.

Invariants, contracts, motion programs, permissive controllers, type-aligned generation traces, validation programs, predicates, benchmark instances, semantic models of program sets, safety certificates, temporal policies, mission relaxations, educational tasks, and algebraic loop constraints are therefore best understood as part of one continuum:

- **contracts** constrain inputs and outputs,
- **invariants** constrain intermediate states,
- **type derivations** constrain program structure and well-formedness,
- **reachability specs** constrain what behaviors are allowed to occur,
- **predicates** constrain search progress through a state space,
- **motion programs** constrain object and camera trajectories,
- **permissive controllers** constrain the set of allowed actions under uncertainty,
- **safety certificates** constrain uncertain dynamics through convex feasibility,
- **temporal policies** constrain how agent behavior unfolds over finite traces,
- **validation programs** operationalize correctness checks on generated outputs,
- **curriculum tasks** constrain reasoning difficulty and progression,
- **benchmark instances** constrain evaluation to a stable target space,
- **math-reasoning plans** constrain the space of admissible solution strategies,
- **proof obligations** determine whether the synthesized statement is strong and accurate enough,
- **polynomial equation systems** constrain loop synthesis under algebraic structure,
- **unknown predicates inside programs** constrain semantics locally in a way that supports verification modulo program behavior,
- **semantic models of program families** constrain how verification must account for loops and unbounded behavior,
- **relaxed mission automata** constrain which specification edits are admissible when exact satisfaction is infeasible,
- and **educational task generators** constrain practice content while preserving learning objectives.

## Relation to controllable generation

LAMP highlights an important expansion of the concept: in generative systems, the synthesized specification may be an executable control program rather than a theorem-prover artifact. Its motion DSL acts as a formal interface between intent and behavior, translating language into explicit trajectories for objects and cameras. This is a practical example of how specification synthesis can support [[concepts/controllable-generation]] by making the control structure explicit rather than implicit.

That perspective is useful well beyond video generation. Whenever the output of a system must satisfy a user-defined structure—whether that structure is a safety contract, a proof invariant, a testing constraint, a cinematic motion plan, a permissive controller, a validation program, a search predicate, a type-correct code skeleton, a \(\forall\exists\) benchmark instance, a semantic characterization of a grammar-generated program family, a polynomial loop constraint, a safety certificate, a stepwise math-reasoning plan, a curriculum task, or a relaxed mission specification—the problem can often be reframed as synthesizing the right formal specification first.

The IMDP work extends this argument to safety-critical robotics. Instead of demanding one exact action, the specification can be a robust permissive controller that encodes all actions that remain safe under interval uncertainty. In that setting, controllability and correctness are not opposites: the synthesized specification is precisely what allows both.

The safety-certificate paper extends the same idea to uncertain discrete-time systems. Rather than producing a single control law by hand, it co-designs a feedback controller and a control barrier certificate by solving an SDP, yielding either a robust infinite-horizon guarantee or a finite-horizon probabilistic safety certificate. This shows that controllable generation can include certified safety synthesis when the downstream artifact is a certificate rather than a content object.

TyFlow extends the same idea to code generation. A type-aware representation can make generation itself more controllable by aligning the synthesis process with the type discipline that will later check it. In other words, the form of the artifact can be part of the control mechanism.

SLR extends the same idea to reasoning-model training. By synthesizing prompts and executable validators, it creates a controllable evaluation environment where difficulty, curriculum progression, and correctness criteria are all explicit.

Locus extends the same logic to fuzzing. A synthesized predicate becomes a controllable intermediate target for directed search, making exploration more structured than raw input-space brute force.

REAMS extends the same logic to mathematics: a reasoning-enhanced synthesis method makes solution search more controllable by imposing a structured reasoning process rather than relying on unconstrained generation.

The benchmark paper adds a different but related kind of control: by standardizing the deductive synthesis problem family, it controls the evaluation surface so that different systems can be compared under the same specification regime.

The semantics-of-sets-of-programs paper adds an even deeper layer of control: it shows that if the object being specified is an infinite set of programs, then the semantics itself must preserve enough behavioral distinction to support complete verification. That means controllable synthesis of specifications is not just about choosing a good surface language, but also about choosing the right semantic model for the family of programs being described.

The geometric loop-synthesis paper adds a final controllability lesson: when the target is a loop family, the right specification language may be algebraic rather than purely logical. In that case, the control over synthesis comes from selecting the right geometric representation of the admissible solution set.

The Golog/LTLf paper adds a temporal-control lesson: the right specification can be a winning policy over nondeterministic choices, synthesized from a finite game arena rather than a direct action script.

The relaxed-control paper adds an explicit relaxation lesson: if exact temporal satisfaction is infeasible, the right specification may be a weighted family of allowable edits whose costs are optimized jointly with the controller.

The XLogoOnline paper adds a pedagogical-control lesson: when learners need more practice than a fixed task set provides, synthesized tasks can control difficulty while preserving the core computing concept being taught.

## Relation to directed fuzzing and search guidance

Locus is especially important for this concept because it shows that formal specification synthesis can produce not only end-state constraints but also **progress specifications**. Directed fuzzing often fails when the target state is too deeply nested for simple branch distances or hand-written constraints to describe. Locus addresses this by synthesizing predicates that capture semantically meaningful intermediate states.

These predicates act as milestones between the initial input space and the target program state. When used to instrument the program under fuzzing, they can:

- reject executions unlikely to reach the target state,
- provide additional coverage guidance,
- and guide the search toward promising regions of the input space.

The key technical idea is that the synthesized predicate must **strictly relax** the target state. Symbolic execution is used to ensure that the predicate is sound enough to avoid false rejection. This makes Locus a powerful example of specification synthesis in a search setting: the formal artifact is not merely a check, but a guide for exploration.

This perspective connects fuzzing to other synthesis tasks. A synthesized predicate is similar to an invariant in that it summarizes a useful region of the state space, but it is also similar to a contract in that it constrains acceptable behavior. The difference is that in fuzzing the artifact is used to steer a search process rather than to certify a proof. That makes the concept more general than traditional verification-only framings.

IPS-MP adds a related search-and-guidance view at the analysis layer. By synthesizing predicates that live under `assume` and `assert`, it turns specification synthesis into a program-local reasoning tool. The predicate is not just a property to check after the fact; it is a formal aid that changes how the program is analyzed in the first place.

## Relation to deductive synthesis and benchmark construction

The benchmark paper introduces a more formal and infrastructure-heavy side of this concept. Deductive synthesis with \(\forall\exists\)-formulas is a setting where a specification expresses that for every input there exists an output satisfying the desired property. A canonical benchmark set in this regime is valuable because it standardizes a difficult synthesis target that is central to symbolic reasoning and automated theorem proving.

This connects directly to formal specification synthesis in two ways:

1. **The synthesized artifact is itself a formal logical statement** that must be satisfiable and useful for downstream reasoning.
2. **The benchmark is a meta-specification layer** that determines how systems are evaluated on the quality of their synthesis.

In other words, specification synthesis is not only about generating the target formal object; it is also about shaping the benchmark environment in which synthesis systems are compared. A dynamically growing benchmark set lets the community expand coverage as the theory and practice of deductive synthesis develop, while still preserving comparability across systems.

The uncomputable symbol restriction is also relevant conceptually. It reflects the fact that some synthesis settings must reason over limited symbolic vocabularies and restricted logical forms. That restriction forces synthesis systems to produce artifacts that are not just semantically right, but also compatible with the formal language and computational constraints of the target domain.

## Relation to infinite program semantics

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0430__semantics-of-sets-of-programs|Semantics of Sets of Programs]] extends the notion of specification synthesis into the semantics of program families. Its core message is that verifying simple properties of infinite sets of programs requires a semantics that can track distinct behaviors across unbounded executions. Existing verification frameworks overapproximate behavior when loops are present, and that overapproximation can destroy relative completeness.

For formal specification synthesis, this result is important because many synthesized artifacts are not about a single concrete program, but about **all programs generated by a grammar, DSL, or inductive family**. In such settings:

- the synthesized specification must be compositional,
- the verification semantics must distinguish relevant behaviors across arbitrarily many executions,
- and the resulting logic must be expressive enough to remain both sound and relatively complete.

That means specification synthesis and verification cannot be separated cleanly in the infinite-family setting. The semantic model chosen for the family determines what kinds of specifications can be synthesized meaningfully and what kinds can be checked completely. This makes denotational semantics part of the specification-synthesis problem itself, not merely a downstream implementation detail.

The geometric loop-synthesis paper reinforces this point from the algebraic side: when the target family is described by polynomial updates and guards, the correct specification representation is not just a logical formula but a system of polynomial equations whose solutions characterize the admissible loops.

## Relation to temporal agent synthesis

The Golog/LTLf paper adds a particularly important extension to the concept. Instead of synthesizing a proof obligation or a controller constraint, it synthesizes a **policy** for a high-level agent program. The policy must realize a nondeterministic Golog program and satisfy an LTLf objective on all finite execution traces, even when environmental nondeterminism affects outcomes.

This matters because it shows that formal specification synthesis can operate at the level of **agent behavior under uncertainty**:

- the source language can be rich and first-order,
- the environment can interfere with execution,
- the temporal goal can be expressed on finite traces,
- and the solution can be recovered by converting the problem into a finite game.

This sits naturally beside robust planning, controllable generation, and safety certificate synthesis. It also reinforces the broader principle that a specification can be something the system must **realize** under adversarial or nondeterministic conditions, not merely something it must satisfy in a static proof.

## Relation to falsification-oriented modeling

Specification synthesis is also useful as a conceptual bridge to falsification-oriented scientific modeling. The E_8 \times \omega E_8 paper shows how an ambitious theory can be recast as a list of experimentally vulnerable claims, each with its own observational handle. That same move is what makes formal specifications valuable: they turn broad intent into a structured set of assertions that can be individually checked, revised, or rejected.

The test-generator work in [[summaries/trace-guided-test-synthesis-c960d4a2]] extends this logic into effectful systems: rather than proving a full safety contract, it synthesizes generators that try to reach specified behaviors. That suggests a general synthesis pattern across domains:

- high-level intent is too vague to use directly,
- decomposition makes the intent testable or reachable,
- traceability makes failures actionable,
- benchmark structure makes results comparable,
- semantic modeling makes infinite families verifiable,
- temporal policies make agent behavior robust under nondeterminism,
- mission relaxation makes infeasible goals still actionable,
- educational task generation makes learner practice scalable,
- hybrid LLM-enumerative search makes hard formal synthesis tractable,
- and repair turns a failed guess into improved structure.

Quokka adds another verification-oriented version of the same pattern: the candidate formal statement is valuable only if it can actually help prove the target assertion. This makes the synthesis loop more disciplined and keeps the system focused on statements that are not merely plausible, but proof-relevant.

The IMDP result adds a control-theoretic version of the same falsification mindset. A permissive controller is useful only if every compliant strategy survives all admissible transition realizations. The synthesis problem therefore looks less like one-shot policy extraction and more like deriving a formally robust envelope of acceptable behavior.

The safety-certificate paper reinforces this view: a candidate controller-certificate pair is useful only if the corresponding semidefinite feasibility problem is satisfied, making the guarantee explicitly checkable and refutable by infeasibility.

SLR contributes a reasoning-benchmark version of this pattern. Instead of checking a single theory claim, it synthesizes validation programs that can falsify incorrect rules for thousands of prompts across curriculum levels. The result is a large-scale, mechanically checkable environment for comparing reasoning methods.

TyFlow suggests a parallel lesson for type systems: a generation system is most robust when its internal structure already reflects the checking discipline it must satisfy. The artifact is not just falsifiable after generation; it is shaped so that correctness is more naturally reachable in the first place.

REAMS suggests a similar lesson for math reasoning: if the generated reasoning structure itself is strong enough, it can improve not only the final answer but also the explanation and generalization of the solution.

The benchmark paper makes the same point at the level of evaluation infrastructure: if the benchmark family is canonical and growing, then falsification and comparison become more meaningful because every system is measured against a shared deductive synthesis target.

The geometric loop-synthesis paper adds a symbolic-mathematics version of falsification: if the polynomial system has no suitable solution in the specified subset of the complex numbers, then no loop satisfying the invariant exists under the given constraints.

The Golog/LTLf paper adds the temporal-logic version: if no winning strategy exists in the finite game arena, then no policy can simultaneously realize the agent program and satisfy the temporal goal under all environmental behaviors.

IPS-MP adds a local verification version of falsification: if no inductive predicate can be synthesized for the relevant `assume`/`assert` structure, the verification problem cannot be completed in the intended encoding. This makes the unknown predicate itself a refutable hypothesis embedded in the program.

The relaxed multi-robot paper adds an infeasibility-aware version of falsification: if the original mission cannot be satisfied exactly, the question becomes which formal relaxation minimizes cost while preserving the largest feasible fragment of the spec.

The enumerative-LLM hybrid paper adds a search-oriented version of falsification: if one-shot synthesis fails, the system can still keep the exact specification fixed while using a model-guided weighted search to discover a satisfying artifact.

The XLogoOnline paper adds a pedagogical version of this pattern: if a limited task set cannot provide sufficient practice, the system can synthesize new tasks at different difficulty levels while preserving the educational objective.

## Benefits

Formal specification synthesis can provide:

- lower manual effort for writing specifications,
- better coverage of implicit requirements,
- more interpretable verification failures,
- stronger integration between LLMs and formal methods,
- reusable training data from refinement traces,
- more effective user interaction through structured clarification,
- reachability-oriented constraints that can guide testing of effectful systems,
- executable motion specifications that improve controllability in generative media,
- robust permissive controllers that preserve flexibility in uncertain robotics,
- type-aligned generation procedures that improve code correctness,
- search-guiding predicates for directed fuzzing,
- scalable benchmark generation for reasoning models,
- canonical deductive synthesis benchmarks for automated reasoning,
- semantic foundations for verifying grammar-generated program families,
- structured reasoning scaffolds for hard mathematical problem solving,
- certified safety barriers for uncertain control systems,
- algebraic encodings that make loop synthesis tractable through symbolic geometry,
- temporal policies for nondeterministic agent programs,
- local predicates inside programs that make verification modular,
- relaxed mission automata that make infeasible specifications still optimizable,
- exact formal synthesis with LLM-guided weighted search,
- and educational task generation that expands learner practice while preserving concept fidelity.

The cited work on traceable refinement reports that refinement trajectories can also be turned into large-scale training data, improving both specification synthesis and downstream reasoning performance. The multiple-choice query work shows a related benefit at the interaction layer: better intent recovery with intuitive, easy-to-answer prompts. The test-generator work shows a complementary benefit at the execution layer: underapproximate specifications can directly improve how systems are probed.

LAMP adds a further benefit: if the synthesized specification is an executable motion program, then the resulting system can support both interpretability and cinematic control. The IMDP work adds another: if the synthesized specification is a permissive controller, then the result can preserve action diversity while still enforcing robust correctness. The safety-certificate paper adds the corresponding control-theoretic benefit that formal guarantees can be derived even when uncertainty is present, using semidefinite programming and martingale arguments rather than ad hoc heuristics.

Quokka adds another practical benefit: if the candidate specification-like artifact is evaluated directly against proof success, LLMs can be used more safely and effectively in verification workflows. TyFlow adds a final one: if the output representation itself is aligned with the type system, models can improve type correctness by learning the structure of valid derivations rather than merely filtering invalid text. SLR adds the benchmark-scale benefit that reasoning tasks themselves can be synthesized, validated, and curriculumized without human annotation. Locus adds the search benefit that synthesized predicates can make directed fuzzing far more efficient. SynVer adds the verification benefit that LLM-generated C candidates can be biased toward forms that are easier for automated tools like VST to prove. REAMS adds the reasoning benefit that structured synthesis can improve performance on demanding math problems without depending entirely on large labeled datasets. The benchmark paper adds the infrastructure benefit that deductive synthesis has a canonical and expandable evaluation set. The semantics-of-sets-of-programs paper adds the semantic benefit that specification frameworks can be made complete enough to reason about infinite program families with loops. The geometric loop-synthesis paper adds the algebraic benefit that difficult synthesis tasks can sometimes be reduced to polynomial equations and solved with SMT support. The Golog/LTLf paper adds the autonomy benefit that policies for nondeterministic agent programs can be synthesized against temporal objectives rather than manually engineered. IPS-MP adds the modular-verification benefit that local unknown predicates can guide analysis while staying within the program language itself. The relaxed multi-robot paper adds the feasibility benefit that mission synthesis can fall back to formally ranked relaxations instead of failing when the original global spec is too strict. The educational task-synthesis paper adds the pedagogical benefit that one reference task can be expanded into a family of practice tasks at multiple difficulty levels. The enumerative-LLM hybrid paper adds the search benefit that exact formal synthesis can still benefit from model guidance in a weighted search loop.

## Related directions

This concept connects to several broader research themes:

- [[concepts/program-synthesis]] — generating structured artifacts from intent.
- [[concepts/symbolic-reasoning]] — using explicit rules and constraints to guide inference.
- [[concepts/traceable_refinement]] — iterative improvement with observable failure attribution.
- [[concepts/formal-verification]] — proving that implementations satisfy specifications.
- [[concepts/active-learning]] — choosing informative queries to resolve uncertainty.
- [[concepts/program-disambiguation]] — identifying the intended program or specification among candidates.
- [[concepts/falsification]] — framing claims so they can be checked and rejected.
- [[concepts/testing-for-reachability]] — guiding tests toward reachable behaviors rather than only asserting safety.
- [[concepts/llms]] — using language models as proposal engines inside formal workflows.
- [[concepts/invariant-synthesis]] — synthesizing proof-relevant assertions for verification.
- [[concepts/type-systems-in-ml]] — making type correctness part of the synthesis process.
- [[concepts/controllable-generation]] — using synthesized control structures to steer generated outputs.
- [[concepts/domain-specific-languages]] — encoding intent in a constrained, interpretable form.
- [[concepts/robust-planning]] — preserving correctness under uncertainty.
- [[concepts/permissive-policies]] — allowing multiple safe behaviors instead of a single rigid choice.
- [[concepts/interval-mdp]] — modeling transition uncertainty with interval-valued probabilities.
- [[concepts/structure-preserving-representations]] — aligning generation space with formal checking structure.
- [[concepts/curriculum-learning]] — progressively increasing reasoning difficulty during training.
- [[concepts/verifiable-rewards]] — using executable checks to reward correct outputs.
- [[concepts/abstraction-learning]] — learning intermediate representations that make hard tasks tractable.
- [[concepts/directed-fuzzing]] — searching for inputs that reach a specified target state.
- [[concepts/mathematical-reasoning]] — solving and explaining formal problem structures.
- [[concepts/deductive synthesis]] — solving synthesis problems given logical specifications.
- [[concepts/enumerative-search]] — symbolic search over candidate programs or artifacts.
- [[concepts/symbolic-neural-hybrids]] — combining neural guidance with symbolic search or proof.
- [[concepts/sygus]] — syntax-guided synthesis benchmarks and methods.
- [[concepts/benchmark datasets]] — shared evaluation sets for comparing reasoning systems.
- [[concepts/automated-reasoning]] — systems that derive conclusions or artifacts from formal rules.
- [[concepts/denotational-semantics]] — semantic models that explain compositional verification.
- [[concepts/hoare-logic]] — proof systems for reasoning about program behavior.
- [[concepts/loop-verification]] — verifying programs with unbounded iterative behavior.
- [[concepts/control-barrier-functions]] — certificates that enforce safety in control systems.
- [[concepts/semidefinite-programming]] — convex optimization for safety and synthesis problems.
- [[concepts/martingale-theory]] — probabilistic tools for time-uniform safety guarantees.
- [[concepts/algebraic-geometry]] — geometric methods for reasoning about polynomial constraints.
- [[concepts/polynomial-invariants]] — loop properties expressed as polynomial relations.
- [[concepts/loop-synthesis]] — constructing programs from invariant constraints.
- [[concepts/ltl]] — temporal logic for finite or infinite traces.
- [[concepts/agent-programming]] — high-level symbolic programs for autonomous behavior.
- [[concepts/game-theoretic-synthesis]] — solving synthesis problems by game solving.
- [[concepts/constrained-horn-clauses]] — a logical target for inductive predicate synthesis modulo programs.
- [[concepts/mission-relaxation]] — optimizing among admissible specification edits when exact goals are infeasible.
- [[concepts/educational-task-synthesis]] — generating learner practice tasks from a reference example.

It also overlaps with hybrid LLM workflows that combine natural-language understanding with theorem proving, constraint solving, interactive clarification, trace-guided testing, symbolic execution, deterministic execution, optimization-based synthesis, type-guided synthesis, curriculum generation, predicate synthesis, structured math reasoning, semantic modeling of program families, algebraic solving, temporal policy synthesis, relaxed mission planning, test-driven repair, and automated practice-task generation.

## In the source documents

The document [[summaries/traceable-refinement-synthesis-95e736fd]] presents VeriSpecGen, a framework for synthesizing Lean specifications from natural language using requirement-level attribution and localized repair. Its main contribution is showing that specification synthesis becomes more accurate and scalable when intent is broken into traceable parts and repaired iteratively.

The document [[summaries/multiple-choice-query-synthesis-069c06e0]] adds a complementary perspective: when intent is ambiguous, it can be clarified more effectively by asking users to choose among formally meaningful behaviors rather than to provide labeled examples. That idea strengthens formal specification synthesis by improving the intent-elicitation step before formalization begins.

The document [[summaries/e8-octonionic-unification-78a81a18]] contributes a cross-domain analogy: it organizes a speculative theory into a catalogue of falsifiable claims spanning quantum foundations, particle physics, gravitation, and cosmology. While not about software, it illustrates the same architectural principle that formal specification synthesis relies on—turning diffuse ambition into explicit, checkable propositions.

The document [[summaries/trace-guided-test-synthesis-c960d4a2]] extends the same principle into effectful testing. Clouseau uses underapproximate type specifications and symbolic traces to synthesize test generators that preserve control and data dependencies, showing that specification synthesis can also support reachability-oriented testing, not just verification.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0098__quokka-accelerating-program-verification-with-llms-via-invariant-synthesis]] shows how LLMs can help synthesize proof-relevant invariants when the loop is tightly coupled to verification. It reinforces the idea that formal specification synthesis works best when generation is paired with direct, sound evaluation.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0104__lamp-language-assisted-motion-planning-for-controllable-video-generation]] shows that the same synthesis logic applies to motion control in video generation. LAMP uses an LLM to synthesize a motion DSL program from natural language and then deterministically maps that program to 3D trajectories for objects and cameras. This demonstrates that formal specification synthesis can power executable control interfaces, not just correctness proofs.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0133__optimization-based-robust-permissive-synthesis-for-interval-mdps]] shows the concept in robust robotics. It synthesizes permissive controllers for interval MDPs using a global MILP with robust Bellman constraints, maximizing enabled state-action pairs while guaranteeing correctness under all admissible transition realizations. This is a direct example of specification synthesis for uncertainty-aware control, where the synthesized formal artifact preserves both safety and flexibility.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0199__learning-to-guarantee-type-correctness-in-code-generation-through-type-guided-pr]] shows that type correctness in code generation can be improved by changing the synthesis representation itself. TyFlow aligns synthesis decisions with type derivations, making type reasoning internal to the generation process. That makes it especially relevant to formal specification synthesis because it demonstrates that the artifact being synthesized can be structured to match the formal checker that will validate it.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0243__slr-automated-synthesis-for-scalable-logical-reasoning|SLR]] extends the concept to scalable reasoning infrastructure. It synthesizes inductive reasoning prompts, validation programs, and hidden rules automatically, producing a large curriculum benchmark and showing that curriculum learning over synthesized tasks can substantially improve model reasoning. Together with verification, testing, control, and fuzzing examples, it shows that specification synthesis can operate at both the artifact level and the benchmark/training-regime level.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0265__locus-agentic-predicate-synthesis-for-directed-fuzzing|Locus]] adds a search-guidance perspective. It synthesizes predicates that act as semantically meaningful milestones toward a target program state, improving directed fuzzing through additional guidance and pruning. This demonstrates that specification synthesis can also produce intermediate formal artifacts for search, not just final contracts or invariants.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0331__towards-automated-verification-of-llm-synthesized-c-programs|Towards Automated Verification of LLM-Synthesized C Programs]] strengthens the verification side of the concept. SynVer shows that if an LLM is used to search for candidate programs, the generation process should be biased so that the outputs are syntactically and semantically easier to verify in a tool like VST. This directly supports the broader claim that specification synthesis is most effective when the synthesized artifact is shaped to be checkable from the outset.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0375__reams-reasoning-enhanced-algorithm-for-maths-solving|REAMS: Reasoning Enhanced Algorithm for Maths Solving]] extends the concept into advanced math solving. REAMS combines zero-shot learning, mathematical reasoning, and program synthesis to improve accuracy on difficult university-level mathematics problems, showing that structured reasoning artifacts can be valuable even when the target is not a formal contract but a mathematically solvable plan.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0408__synthesis-benchmarks-for-automated-reasoning|Synthesis Benchmarks for Automated Reasoning]] adds a benchmark-centric foundation for deductive synthesis. It introduces a growing benchmark set for \(\forall\exists\)-specifications and the uncomputable symbol restriction, filling a gap in canonical evaluation for automated reasoning. This is especially relevant here because formal specification synthesis depends not only on generation methods but also on stable, shared benchmark spaces that let researchers measure whether those methods actually recover useful formal artifacts.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0430__semantics-of-sets-of-programs|Semantics of Sets of Programs]] provides the semantic backbone for reasoning about synthesized specifications over infinite program families. Its relatively complete Hoare-style logic and minimal compositional semantics show that specification synthesis must sometimes reason about the meaning of program sets, not just individual programs.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0496__synthesis-of-safety-certificates-for-discrete-time-uncertain-systems-via-convex-]] extends the concept into certified control synthesis. It shows that SDPs can synthesize both barrier certificates and feedback controllers for discrete-time uncertain systems, giving either infinite-horizon worst-case safety or finite-horizon joint-in-time probabilistic guarantees. That result broadens formal specification synthesis from logical statements and invariants to safety certificates and convex feasibility problems.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0507__beyond-affine-loops-a-geometric-approach-to-program-synthesis|Beyond Affine Loops: A Geometric Approach to Program Synthesis]] adds a geometric and algebraic branch to the concept. It shows that loop synthesis from polynomial invariants can be reduced to solving polynomial equations, extending earlier affine-only methods and demonstrating that formal specification synthesis can be driven by algebraic geometry as well as by logical reasoning.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0573__ltlf-synthesis-on-first-order-agent-programs-in-nondeterministic-environments|LTLf Synthesis on First-Order Agent Programs in Nondeterministic Environments]] adds temporal-policy synthesis under nondeterminism. It shows how to synthesize policies for Golog programs so that they realize a symbolic agent program and satisfy an LTLf goal across all environmental behaviors, using a finite game arena derived from a first-order action theory. This expands formal specification synthesis from contracts and invariants to robust agent policies.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0738__inductive-predicate-synthesis-modulo-programs-extended|Inductive Predicate Synthesis Modulo Programs (Extended)]] adds a new program-local synthesis regime. It shows that unknown predicates under `assume` and `assert` can serve as specifications modulo program semantics, that the Boolean case can be solved efficiently, and that the problem reduces to constrained Horn clauses. This is important because it places formal specification synthesis directly inside the source program, making the specification itself part of the analyzable code.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0771__optimal-control-synthesis-with-relaxed-global-temporal-logic-specifications-for-]] adds a relaxation-aware control synthesis perspective. It shows that admissible mission relaxations can be represented by a Weighted Finite-state Edit System, compiled into a relaxed specification automaton, and optimized jointly with robot motion via MILP. This is especially relevant because it demonstrates how formal specification synthesis can gracefully handle infeasible missions by synthesizing the best acceptable relaxed spec instead of failing outright.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0782__guiding-enumerative-program-synthesis-with-large-language-models]] shows how LLMs can be used as search guidance inside a weighted enumerative synthesis loop for SyGuS. It demonstrates that hybrid symbolic-neural synthesis can outperform either the model or the enumerator alone, making it a key example of specification synthesis that remains formally grounded while benefiting from learned priors.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0804__task-synthesis-for-elementary-visual-programming-in-xlogoonline-environment|Task Synthesis for Elementary Visual Programming in XLogoOnline Environment]] adds an educational synthesis angle. XLogoSyn combines symbolic execution and constraint satisfaction to generate practice tasks at varying difficulty levels from a reference task, addressing the shortage of exercises in XLogoOnline and showing that specification synthesis can be used to scale learner practice in beginner programming environments.

Together, these works suggest that formal specification synthesis is best understood as a family of methods for converting vague intent into structured, traceable, semantically grounded, and operationally useful artifacts—whether those artifacts are theorem-prover specifications, disambiguation prompts, invariants, motion programs, test-generation constraints, type-aligned synthesis traces, validation programs, curriculum tasks, search predicates, permissive controllers, safety certificates, verification-friendly code skeletons, deductive synthesis benchmark instances, semantic models of program families, polynomial loop constraints, local predicates inside programs, temporal policies for nondeterministic agent programs, families of admissible mission relaxations, educational practice tasks, or LLM-guided weighted search frontiers for exact enumerative synthesis.

See also: [[summaries/hierarchical-model-reduction-5add6350]]

See also: [[summaries/first-order-algorithm-synthesis-9d4b7c45]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0144__saturn-sat-based-reinforcement-learning-to-unleash-llms-reasoning]]

See also: [[summaries/neuroprolog-cocktail-effect-a70a8e5a]]

See also: [[summaries/sparc-unit-test-synthesis-372cd1da]]

See also: [[summaries/kapso-synthesis-framework-2864f9da]]

See also: [[summaries/controllable-code-completion-d81d695c]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0287__synthesizing-visual-concepts-as-vision-language-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0298__kforge-program-synthesis-for-diverse-ai-hardware-accelerators]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0331__towards-automated-verification-of-llm-synthesized-c-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0375__reams-reasoning-enhanced-algorithm-for-maths-solving]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0430__semantics-of-sets-of-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0771__optimal-control-synthesis-with-relaxed-global-temporal-logic-specifications-for-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0804__task-synthesis-for-elementary-visual-programming-in-xlogoonline-environment]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0914__programmatic-strategy-synthesis-resolving-nondeterminism-in-probabilistic-progra]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0980__predicting-winning-regions-in-parity-games-via-graph-neural-networks-extended-ab]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0320__symbolic-neural-generation-with-applications-to-lead-discovery-in-drug-design]]