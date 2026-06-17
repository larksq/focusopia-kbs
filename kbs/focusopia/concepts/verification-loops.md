---
sources: [summaries/v-cage-context-verification-bdde814d.md]
brief: Closed-loop generation that verifies outputs against explicit criteria before acceptance.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/unification-2214
  - focusopia/cluster/look-ahead-2242
---

# Verification Loops

## Overview
Verification loops are closed-loop systems that generate an output, check it against an explicit criterion, and then accept, reject, or revise it. Instead of trusting that a plan, program, dataset example, proof, analysis, mesh selection, or action sequence is correct because it executed successfully, a verification loop asks a second question: **did it actually satisfy the intended goal?**

This pattern is especially important when execution can succeed superficially while the semantic result is still wrong. It appears in [[summaries/v-cage-context-verification-bdde814d]] through the use of a VLM-based visual critic that rejects failed subtasks even when code runs without errors. It also appears in probabilistic analysis settings where derived bounds are checked for soundness and tightness before being accepted. More recently, it shows up in realistic code benchmark design, where stronger test suites and manual alignment checks help ensure that generated solutions are judged by actual correctness rather than superficial plausibility, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0300__dscodebench-a-realistic-benchmark-for-data-science-code-generation]].

A newer example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0432__slicemate-accurate-and-scalable-static-program-slicing-via-llm-powered-agents]], which uses an explicit synthesize-verify-refine loop for static program slicing. There, a synthesis agent proposes candidate slices, a verification agent checks completeness and conciseness, and a refinement agent performs minimal repairs. This shows that verification loops are not limited to generation quality or execution correctness; they can also be used to improve structural program analysis and code understanding.

Chemist-X extends the same pattern into chemistry and autonomous experimentation. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0520__chemist-x-large-language-model-empowered-agent-for-reaction-condition-recommenda]], an LLM-empowered agent first retrieves relevant molecular and literature knowledge, then proposes reaction conditions, and finally validates them through an automated robotic wet-lab system. The loop matters because the system does not stop at recommendation: it verifies suggested conditions in the physical world and uses the results to support self-driving laboratory workflows. This is a strong example of verification loops operating across retrieval, planning, tool use, and real-world execution.

The pattern also appears in formal code generation benchmarks. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0597__proving-the-coding-interview-a-benchmark-for-formally-verified-code-generation]], the FVAPPS benchmark extends APPS-style programming tasks by pairing code synthesis with Lean 4 correctness theorems. Here the verification step is not a runtime test or a critic model, but a formal proof obligation: a candidate solution must satisfy both the programming task and the specification encoded as theorem statements. This pushes verification loops into [[concepts/formal-verification]] and [[interactive theorem proving]], where the output is only accepted if it can be proven correct.

A related direction appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0685__combining-llm-code-generation-with-formal-specifications-and-reactive-program-sy]], which proposes splitting code generation into two parts: one handled by an LLM and one handled by formal methods-based program synthesis. This makes verification part of the synthesis pipeline itself rather than a post-hoc filter. The LLM can produce the flexible or conventional portion of the code, while formal synthesis handles the parts that require precise specifications, uncommon logic, or stronger guarantees. This hybrid design is especially useful when verification would otherwise take longer than hand-writing the program, or when the task is too complex or out-of-distribution for pure LLM generation. It reinforces the idea that verification loops can be embedded directly into the generation architecture.

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0696__large-language-models-synergize-with-automated-machine-learning]] adds an important machine-learning variant of the same pattern. There, Text-to-ML uses an LLM to generate full ML workflows from natural-language task descriptions, then verifies and optimizes them with testing and [[concepts/automl]]. Because ML programs are long and heterogeneous, the system decomposes them into smaller parts, checks compatibility between parts, and uses numerical evaluation rather than a simple pass/fail judgment. This expands verification loops beyond symbolic correctness into empirical performance optimization: the verifier is not only asking whether code runs, but whether the generated pipeline is the best-performing candidate under automated evaluation.

A further extension appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0773__constraint-based-adversarial-example-synthesis]], which uses concolic testing to synthesize adversarial examples for Python neural-network programs. The PyCT tool is extended to support a broader range of neural-network operations, including floating-point arithmetic and activation functions, and then generates prediction-path constraints to search for inputs that break model behavior. This is another form of verification loop, but in reverse: the system does not merely confirm that a model behaves as intended, it actively tries to falsify that behavior by constructing counterexamples. That makes the loop useful for [[concepts/adversarial-example-generation]], robustness testing, and security analysis of AI systems.

PaD, from [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0828__pad-program-aided-distillation-can-teach-small-models-reasoning-better-than-chai]], adds an important training-time variant of the pattern. Instead of relying on noisy chain-of-thought supervision, Program-aided Distillation replaces free-form reasoning with **reasoning programs** that can be checked for correctness. The system then injects errors, retrains the student, and uses step-wise beam search with verification to refine the reasoning chain. This is a verification loop inside distillation itself: the model generates candidate reasoning, checks it against an explicit criterion, and then revises the training signal based on what passes. The result is stronger reasoning distillation for arithmetic and symbolic tasks, and in some cases better performance than much larger models.

A recent related example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0861__open-universe-indoor-scene-generation-using-llm-program-synthesis-and-uncurated-]], which applies the same closed-loop idea to open-universe 3D scene generation. In that system, an LLM synthesizes a domain-specific layout program from a text prompt, the program is executed into a constraint satisfaction problem, and gradient-based optimization verifies and realizes a feasible scene layout. A second verification-like stage handles geometry retrieval from massive unannotated mesh databases using vision-language models, which helps bridge the gap between symbolic scene structure and messy real-world assets. This is a useful example of verification loops in [[concepts/llm-program-synthesis]], [[concepts/3d-scene-generation]], and [[concepts/hybrid-symbolic-neural-systems]], where the checker is not just a test suite but an optimizer and retrieval pipeline that enforces spatial and semantic consistency.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0905__llm4tdd-best-practices-for-test-driven-development-using-large-language-models]] adds a direct program-synthesis perspective to the concept. It studies **LLM4TDD**, where ChatGPT is guided through a test-driven development loop to iteratively generate code for LeetCode-style problems. The paper examines how test attributes, prompt design, and problem structure affect the success of this loop. This is an especially clear instance of verification loops in software engineering: tests serve as the executable criterion, and the model improves by repeatedly responding to failed checks. It reinforces the idea that verification is not just for final correctness; it can actively shape code generation from the start.

## Core idea
A verification loop usually has three stages:
1. **Generate** an output, plan, scene, proof, slice, bound, adversarial input, or action sequence.
2. **Evaluate** it against constraints, rules, a formal criterion, a test suite, or a model-based critic.
3. **Accept, reject, or revise** based on the evaluation result.

This makes the overall system more robust than one-shot generation, especially when the target task is ambiguous, multi-step, or easy to fake syntactically.

## Why verification loops matter
Verification loops help solve a common failure mode in reasoning and synthesis systems: **silent failure**. A silent failure occurs when a program or policy appears to complete normally but does not actually achieve the intended effect.

They are useful when:
- outputs must satisfy physical constraints
- task success is semantic, not just syntactic
- long-horizon plans can drift from the original goal
- generated content must be filtered before downstream use
- high-quality synthetic data is needed at scale
- derived quantitative claims must be sound before they are trusted
- benchmark tasks need stronger tests to distinguish genuine competence from brittle pattern matching
- program analyses must remain accurate and scalable without relying solely on expensive graph construction
- real-world systems must validate recommendations against an external environment, as in automated wet-lab chemistry
- code generation must satisfy an explicit formal specification, not merely pass tests
- hybrid systems need to split responsibility between statistical generation and formal synthesis
- ML pipelines must be optimized numerically rather than only checked for syntactic validity
- adversarial robustness tools must search for counterexamples rather than only confirm expected behavior
- distillation pipelines need to suppress faulty reasoning before it becomes training signal
- open-universe generation systems must reconcile flexible symbolic prompts with inconsistent asset databases
- test suites must steer iterative code generation toward correct implementations

## In V-CAGE
The V-CAGE paper uses verification loops in a manipulation-data generation pipeline. After each subtask:
- a hierarchical instruction decomposition module produces compositional action primitives
- a VLM acts as a visual critic
- the verifier performs rejection sampling
- failed subtasks are filtered out before becoming training data

This improves both:
- **physical fidelity**, by reducing impossible or cluttered scene configurations
- **semantic fidelity**, by catching cases where the scene or action sequence does not match the instruction

The result is a more reliable synthetic dataset for long-horizon embodied tasks.

## In probabilistic program analysis
Verification loops are not limited to embodied reasoning. In probabilistic program analysis, a similar closed-loop pattern appears when candidate quantitative bounds are synthesized, checked, and refined.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0245__piecewise-analysis-of-probabilistic-programs-via-k-induction]] shows how **piecewise bounds** can be synthesized for probabilistic programs by combining:
- **latticed k-induction operators** to extract useful region-specific information
- the **Optional Stopping Theorem** to derive sound bounds
- optimization-based synthesis methods for piecewise polynomial bounds

This is a verification loop in mathematical form: the system proposes a bound, verifies it against probabilistic reasoning principles, and keeps only bounds that are sound and sufficiently tight. The loop is especially valuable because monolithic bounds are often too conservative or too coarse, while piecewise verification can preserve structure across different state regions.

The synthesis pipeline also shows two common acceptance mechanisms:
- **bilinear programming** in the linear case
- **semidefinite programming** in the polynomial case

In both settings, the verifier is not just checking final outputs; it is shaping the form of the output so that only valid quantitative claims survive.

## In static program slicing
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0432__slicemate-accurate-and-scalable-static-program-slicing-via-llm-powered-agents]] extends the verification-loop idea into static program analysis. SLICEMATE avoids explicit dependency-graph construction and instead orchestrates three LLM agents:
- a **synthesis agent** that expands candidate slices across functions and files
- a **verification agent** that checks slices for conciseness and completeness
- a **refinement agent** that repairs slices with minimal edits

Here the loop is not just about judging a finished answer. It is used to progressively shape a program slice until it is both accurate and scalable. The pattern is especially relevant for [[concepts/static-program-slicing]] because slicing quality depends on semantic dependence rather than surface-level similarity, and verification helps detect missing or irrelevant statements that a one-shot proposal might overlook.

The introduction of **SliceBench** also reflects a verification mindset at the benchmark level: the benchmark is designed so that slice quality can be judged against manually annotated ground truth across a large range of program sizes.

## In realistic code generation benchmarks
Verification loops also matter in benchmark design for code generation. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0300__dscodebench-a-realistic-benchmark-for-data-science-code-generation]] introduces DSCodeBench, a benchmark of 1,000 realistic data science coding problems sourced from GitHub across ten Python libraries. Its construction pipeline combines task selection, code construction, test generation, prompt synthesis, and manual editing.

This benchmark is relevant to verification loops because its stronger test suites act as an explicit acceptance criterion for generated code. A candidate solution is not considered good merely because it looks plausible or compiles; it must pass the tests that encode the intended behavior. In this sense, DSCodeBench operationalizes verification at the evaluation level:
- **generation**: the model produces code
- **evaluation**: tests check correctness and alignment
- **accept/reject**: solutions are scored by pass/fail outcomes

The reported results also reinforce why verification matters. Even the best model tested, GPT-4o, reaches only **pass@1 = 0.392**, showing that realistic programming tasks still expose large gaps between fluent generation and true task satisfaction.

## In ML program synthesis and AutoML
The Text-to-ML system in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0696__large-language-models-synergize-with-automated-machine-learning]] extends verification loops to end-to-end machine learning workflow generation. Instead of synthesizing a small code fragment, the system generates the full ML pipeline from data preparation through modeling and post-processing.

Its verification loop has several notable properties:
- **decomposition before verification**: the pipeline is split into smaller parts so each can be generated and checked separately
- **compatibility checking**: generated parts are tested for mutual consistency
- **numerical evaluation**: outputs are assessed by performance, not only correctness
- **AutoML-based selection**: the best candidate is chosen from multiple generated and evaluated programs

This is a broader form of verification loop than in classic program synthesis. The criterion is not merely whether a program satisfies a specification, but whether it achieves strong empirical performance under automated optimization. That makes the loop especially relevant for [[concepts/automl]], [[concepts/llm-program-synthesis]], and [[concepts/closed-loop-generation]] in data-centric settings.

## In open-universe 3D scene generation
The open-universe scene generation paper adds an important geometric and retrieval-oriented extension to the verification-loop pattern. Its pipeline uses three successive forms of checking:

- **symbolic verification** through LLM-generated layout programs that encode objects and spatial relations
- **optimization-based verification** through a constraint satisfaction solver that places objects consistently
- **retrieval validation** through VLM-guided selection of meshes from uncurated, inconsistently aligned databases

This is notable because the system does not merely validate a final candidate. It verifies both the **structure** of the scene and the **feasibility** of its realization. The layout language constrains the scene semantically, the solver enforces spatial compatibility, and the mesh retrieval pipeline grounds the output in actual 3D assets. That makes the paper a strong example of verification loops applied to [[concepts/open-world-generation]], where the input space and object inventory are not closed in advance.

## In formal code generation and theorem proving
FVAPPS makes verification explicit by combining programming tasks with formal proofs. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0597__proving-the-coding-interview-a-benchmark-for-formally-verified-code-generation]], the benchmark generalizes APPS-style unit tests into Lean 4 theorems given without proof. The benchmark contains **4,715 samples**, including **1,083 curated and quality-controlled samples**, and evaluates whether models can both write programs and prove their correctness.

This is a particularly strong example of a verification loop because the verification criterion is formal rather than approximate:
- the generator produces code and proof obligations
- the verifier is the proof assistant
- acceptance depends on theorem validity, not just empirical test passing

The reported baseline results highlight both progress and difficulty: on **406 theorems** from **100 randomly selected samples**, Sonnet proves **30%** correctly and Gemini proves **18%** correctly. FVAPPS therefore reframes code generation as a joint problem of synthesis and proof, not just implementation.

## In chemistry and self-driving laboratories
Chemist-X broadens the verification-loop pattern beyond software and symbolic reasoning into experimental science. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0520__chemist-x-large-language-model-empowered-agent-for-reaction-condition-recommenda]], the agent performs reaction condition recommendation through a sequence of closed-loop steps:
- retrieve relevant molecular and literature knowledge
- narrow the search space using retrieval-augmented generation
- propose candidate conditions with an LLM-supervised CAD workflow
- execute and validate the recommendation using automated robotic wet-lab infrastructure

Here the verification step is physical rather than purely textual. Suggested reaction conditions are checked by the environment itself through automation, and the resulting feedback supports iterative improvement. This makes Chemist-X a useful example of verification loops in [[concepts/scientific-discovery-automation]] and [[concepts/self-driving-labs]]: the system does not merely generate hypotheses, it verifies them through experimental action.

## In adversarial example synthesis and concolic testing
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0773__constraint-based-adversarial-example-synthesis]] shows a complementary use of verification loops for security testing. The paper extends concolic testing to generate **adversarial examples** for Python neural-network programs by reasoning over path constraints. PyCT is enhanced to support more neural-network operations, including floating-point computation and activation functions, which makes symbolic path generation more realistic for modern models.

This is a verification loop in a different mode:
- the system generates an input candidate
- it evaluates whether the input satisfies the path constraints needed to expose a failure
- it accepts counterexamples that falsify the model's apparent behavior

Rather than verifying that a system is correct, the loop verifies that the system can be made incorrect under admissible conditions. That makes it a practical example of [[concepts/adversarial-example-generation]], concolic reasoning, and robustness evaluation. It also reinforces a broader point: verification loops can be used not only to confirm correctness, but also to systematically search for violations of correctness.

## In hybrid LLM and formal synthesis systems
The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0685__combining-llm-code-generation-with-formal-specifications-and-reactive-program-sy]] adds an important refinement to the concept: verification loops do not always need to be a separate checker after generation. They can be built into a **hybrid synthesis architecture**.

In that setting:
- the LLM handles the parts of code generation that benefit from flexibility and broad prior knowledge
- formal methods-based program synthesis handles the parts that require exact specifications and uncommon logic
- the overall system can solve tasks that are difficult or impractical for LLMs alone

This matters because it changes the role of verification from a passive gatekeeper into an active division-of-labor mechanism. The system is not merely generating a candidate and testing it at the end; it is using specification-aware synthesis to constrain what gets generated in the first place. That makes the verification loop more efficient and more suitable for high-risk or highly structured software tasks.

## In reasoning distillation
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0828__pad-program-aided-distillation-can-teach-small-models-reasoning-better-than-chai]] shows that verification loops can also improve how reasoning data is created for smaller models. In Program-aided Distillation, a reasoning program replaces a potentially noisy chain-of-thought trace, allowing the system to **automatically check** whether the synthetic reasoning is valid. The method then injects errors and retrains iteratively so the student model can refine its reasoning under verifiable supervision.

This is important because it moves verification inside the **data generation and distillation pipeline** rather than only using it at inference time. Instead of trusting generated rationales, PaD checks them; instead of keeping all synthetic traces, it filters or repairs them; instead of one-shot supervision, it uses step-wise verification and beam search to produce cleaner reasoning chains.

PaD extends the verification-loop pattern in two ways:
- it turns reasoning supervision itself into a verifiable artifact
- it shows that better verification can lead to better distilled reasoning even for small models

That makes it closely related to [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], [[concepts/chain-of-thought]], [[concepts/distillation]], and [[concepts/self-refinement]].

## In test-driven code generation with LLMs
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0905__llm4tdd-best-practices-for-test-driven-development-using-large-language-models]] adds a directly software-engineering-centered case. The paper studies **LLM4TDD**, where a large language model iteratively generates code guided by tests, prompt structure, and problem constraints. The loop is not only a way to evaluate the final answer; it is the mechanism that steers the generation process itself.

This matters because it demonstrates that verification loops can be lightweight and practical:
- tests become the explicit criterion
- prompt design influences how well the model responds to failed checks
- iterative repair can expose problem structure that one-shot generation misses

LLM4TDD is a useful bridge between traditional TDD practice and [[concepts/llm-code-generation]]. It shows that the verification loop does not need formal proofs or expensive critics to be valuable; even ordinary test suites can create a meaningful closed loop when the model is asked to revise code until the tests pass.

## Related ideas
Verification loops connect closely to:
- [[concepts/symbolic-reasoning]]
- [[concepts/program-synthesis]]
- [[concepts/long-horizon-planning]]
- [[concepts/closed-loop-generation]]
- [[concepts/semantic-alignment]]
- [[concepts/probabilistic-program-analysis]]
- [[concepts/invariant-synthesis]]
- [[concepts/benchmarking]]
- [[concepts/data-science-code-generation]]
- [[concepts/static-program-slicing]]
- [[concepts/llm-agents]]
- [[concepts/scientific-discovery-automation]]
- [[concepts/self-driving-labs]]
- [[concepts/retrieval-augmented-generation]]
- [[concepts/tool-use]]
- [[concepts/formal-verification]]
- [[interactive theorem proving]]
- [[Lean 4]]
- [[concepts/hybrid-ai-systems]]
- [[concepts/formal-specifications]]
- [[concepts/llm-code-generation]]
- [[concepts/reactive-program-synthesis]]
- [[concepts/automl]]
- [[concepts/llm-program-synthesis]]
- [[concepts/adversarial-example-generation]]
- [[concepts/concolic-testing]]
- [[concepts/chain-of-thought]]
- [[concepts/distillation]]
- [[concepts/self-refinement]]
- [[concepts/open-world-generation]]
- [[concepts/3d-scene-generation]]
- [[concepts/hybrid-symbolic-neural-systems]]
- [[concepts/test-driven-development]]
- [[concepts/llm-for-code-generation]]

They also overlap with broader patterns in AI systems where a generator is paired with a critic, checker, validator, optimizer, or theorem-proving step.

## Patterns commonly used in verification loops
- **Rule-based validation**: check hard constraints directly
- **Model-based critique**: use another model to judge quality
- **Rejection sampling**: discard failed candidates and resample
- **Iterative repair**: revise outputs until they pass checks
- **Stepwise verification**: validate each subtask rather than only the final output
- **Soundness checking**: confirm that a synthesized mathematical claim is valid before acceptance
- **Test-suite verification**: use executable tests to separate correct programs from plausible but wrong ones
- **Slice verification**: compare a candidate program slice against completeness and conciseness criteria before accepting it
- **Physical validation**: verify recommendations through robotic or experimental execution
- **Formal proof verification**: require theorem-level correctness before accepting code or analysis
- **Specification splitting**: divide generation across LLM and formal synthesis components
- **Compatibility checking**: ensure generated subcomponents can be composed into a working whole
- **Performance-based selection**: accept the best candidate by numerical evaluation rather than binary correctness alone
- **Counterexample search**: actively look for inputs that expose failures, as in concolic adversarial synthesis
- **Training-time verification**: filter or repair synthetic reasoning before using it as supervision
- **Layout-and-asset verification**: enforce scene feasibility through both symbolic programs and retrieval grounded in real meshes
- **TDD-style iterative refinement**: use test feedback to progressively guide LLM code generation

## Practical takeaway
Verification loops improve reliability by making correctness an explicit part of generation, not an afterthought. They are especially valuable in reasoning-heavy, embodied, mathematical, code-analysis, retrieval, and ML-optimization settings where successful execution does not guarantee successful task completion. When outputs are structured, quantifiable, or compositional, a verification loop can turn brittle one-shot generation into a more trustworthy closed-loop system.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0267__dynamic-boolean-synthesis-with-zero-suppressed-decision-diagrams]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0278__functional-program-synthesis-with-higher-order-functions-and-recursion-schemes]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0289__llm-dse-searching-accelerator-parameters-with-llm-agents]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0311__oriented-metrics-for-bottom-up-enumerative-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0333__zero-and-one-shot-data-augmentation-for-sentence-level-dysarthric-speech-recogni]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0344__evaluating-sound-similarity-metrics-for-differentiable-iterative-sound-matching]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0355__provably-optimal-quantum-circuits-with-mixed-integer-programming]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0366__holistic-optimization-framework-for-fpga-accelerators]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0399__chemical-classification-program-synthesis-using-generative-artificial-intelligen]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0454__ai-s-euclid-s-elements-moment-from-language-models-to-computable-thought]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0509__lift-llm-based-pragma-insertion-for-hls-via-gnn-supervised-fine-tuning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0553__certified-inductive-synthesis-for-online-mixed-integer-optimization]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0575__a-unified-framework-for-automated-code-transformation-and-pragma-insertion]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0586__control-barrier-function-based-attack-recovery-with-provable-guarantees]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0597__proving-the-coding-interview-a-benchmark-for-formally-verified-code-generation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0608__achieving-operational-universality-through-a-turing-complete-chemputer]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0641__scaling-program-synthesis-based-technology-mapping-with-equality-saturation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0652__metamorphic-malware-evolution-the-potential-and-peril-of-large-language-models]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0707__automating-unrealizability-logic-hoare-style-proof-synthesis-for-infinite-sets-o]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0718__verification-of-diagnosability-for-cyber-physical-systems-a-hybrid-barrier-certi]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0729__synthesizer-sound-matching-using-audio-spectrogram-transformers]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0740__on-completeness-of-sdp-based-barrier-certificate-synthesis-over-unbounded-domain]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0751__latent-optimal-paths-by-gumbel-propagation-for-variational-bayesian-dynamic-prog]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0784__rex-designing-user-centered-repair-and-explanations-to-address-robot-failures]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0806__fewer-truncations-improve-language-modeling]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0916__learning-predictive-safety-filter-via-decomposition-of-robust-invariant-set]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0960__data-extraction-via-semantic-regular-expression-synthesis]]