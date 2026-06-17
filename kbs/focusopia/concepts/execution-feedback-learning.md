---
sources: [summaries/compiler-in-the-loop-math-f30cf18c.md, summaries/seed-scaled-proof-synthesis-280846b6.md, summaries/agentic-epidemiology-55b5a0c1.md, summaries/temporal-spec-mining-d37c8602.md, summaries/visual-set-synthesizer-198b0576.md, summaries/cognitive-discovery-automation-a714bae1.md, summaries/solution-nanoparticle-synthesis-c03c6a13.md, summaries/linear-algebraic-hypervisor-837f8c4a.md, summaries/novel-neural-architectures-64a96e99.md]
brief: Learning loop where model outputs are judged by execution, verification, or reward signals.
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

# Execution Feedback Learning

Execution feedback learning is a training loop where a model improves future outputs by observing how generated artifacts behave when executed, evaluated, compiled, tested, profiled, or verified. Rather than learning only from static examples, the system closes the loop between **generation** and **measurement**, using runtime signals to update what it prefers to produce.

## Core idea

A model proposes candidates, those candidates are run or scored, and the resulting feedback becomes training signal. Over repeated cycles, the model learns which structures are valid, useful, or high-performing and begins to internalize those patterns as an empirical prior.

This is especially useful when correctness cannot be judged reliably from text alone, such as:

- program synthesis
- neural architecture design
- symbolic reasoning systems
- puzzle solving with external validators
- agentic code generation
- control policy synthesis
- scientific simulator construction
- compiler-targeted model generation
- kernel generation for heterogeneous accelerators
- visual reasoning with multimodal validators
- motion graphics verification and refinement
- parallel training strategies that depend on measured execution speed and accuracy
- task decomposition and execution-driven synthesis
- reinforcement learning with long-horizon credit assignment

## How it works

A typical execution feedback loop includes:

1. **Generate** a candidate solution, program, architecture, simulator, kernel, policy, reasoning trace, or verification program.
2. **Execute, compile, evaluate, profile, or verify** the candidate in a sandbox, benchmark, simulation, hardware target, or test harness.
3. **Collect signals** such as accuracy, validity, runtime success, reward, constraint satisfaction, compiler diagnostics, latency, throughput, grounding quality, decomposition quality, or failure mode.
4. **Filter or rank** outputs using those signals.
5. **Retrain or fine-tune** the model on successful or promising examples.
6. Repeat the process across many cycles.

The key difference from ordinary supervised learning is that the training data is partly produced by the model itself and then selected using execution-based evidence.

## Why it matters

Execution feedback learning helps models move from imitation to adaptation. It can improve:

- syntactic validity
- empirical performance
- robustness to new inputs
- structural diversity
- task-specific priors
- interpretability when outputs are constrained to readable artifacts
- faithfulness to physical or domain constraints
- portability across runtimes and hardware targets
- grounding quality in multimodal settings
- throughput and latency in parallelizable training pipelines
- compliance with motion constraints in generated animations
- quality of decomposition in program synthesis
- credit assignment in long-horizon reinforcement learning

It is particularly valuable when the space of possible outputs is large and the desired output must satisfy hidden constraints that only execution, compilation, simulation, profiling, verification, or reward feedback can reveal.

## Forms of execution feedback

### Program-centric synthesis

The model generates code, runs tests, and uses pass/fail outcomes or benchmark scores to improve future generations. A strong recent example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0559__fully-autonomous-programming-using-iterative-multi-agent-debugging-with-large-la]], which introduces **SEIDR** (*Synthesize, Execute, Instruct, Debug, and Repair*). SEIDR attacks the "near-miss syndrome" in program synthesis by iteratively generating, executing, ranking, and repairing candidate programs. The paper compares replace-focused, repair-focused, and hybrid debug strategies, along with lexicase and tournament selection, and shows that this multi-agent loop outperforms plain Codex-style generation without repair and traditional genetic programming on PSB2. This is execution feedback learning in a very direct form: the model does not merely produce code, it learns from test failures and repair rounds.

### Compiler-in-the-loop synthesis

The model generates structured artifacts for a formal language, then uses compiler diagnostics to revise invalid outputs before re-evaluating them. This variant is especially important for algebraic modelling languages and other grammar-constrained targets, where syntax errors are informative training signals rather than mere failures. [[concepts/compiler-in-the-loop]]

### Grammar-aware generation

The model is prompted or conditioned on a formal grammar, which reduces invalid outputs before execution even begins. When paired with compiler feedback, this produces a tighter generate → compile → assess → revise cycle. [[concepts/grammar-aware-prompting]] [[concepts/structured-generation]]

### Literate exemplar-guided synthesis

The model retrieves and imitates well-commented, human-readable examples that demonstrate both syntax and style. This can improve not only correctness but also maintainability and semantic alignment.

### Architecture search

The model proposes neural architectures, evaluates them, and feeds the best-performing designs back into further training or search.

### Symbolic and puzzle solving

Candidates are checked against an external validator or environment, which provides an objective signal for refinement.

### Control policy synthesis

The model generates controller programs, evaluates them in simulation, and uses performance feedback to evolve more effective policies.

### Scientific simulator synthesis

The model generates domain simulators, verifies structural constraints, and refines them through execution or simulation feedback. This extends the idea from code and policy synthesis to mechanistic scientific modeling.

### Agentic kernel coding

The model generates or transforms kernels, compiles them against hardware-specific toolchains, evaluates correctness and performance, and uses the results to steer further search. KernelEvolve is a strong example: it treats kernel coding as a graph-based search problem with selection policy, universal operator, fitness function, and termination rule, while using retrieval-augmented prompt synthesis to adapt to runtime context. The system operates across Triton, CuTe DSL, and lower-level hardware-agnostic languages, then validates the resulting kernels on heterogeneous platforms. [[concepts/heterogeneous-acceleration]] [[concepts/agentic-workflows]]

### Multimodal verifier-guided visual reasoning

A newer variant uses **AI-powered verifiers** to train visual reasoners without labels. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0262__no-labels-no-problem-training-visual-reasoners-with-multimodal-verifiers]], an LLM verifier improves reasoning through reinforcement learning while a VLM verifier improves grounding through automated hard-negative mining. This creates an annotation-free loop where the model learns from critique rather than ground-truth labels.

This broadens execution feedback learning beyond code and simulation into **visual reasoning**:

- the model generates reasoning traces or answer candidates
- an LLM verifier checks the logic of spatial decomposition
- a VLM verifier checks grounding against the image
- the resulting signals improve both reasoning and perception

### Motion verification and correction

MoVer: Motion Verification for Motion Graphics Animations adds another useful variant. The system defines a verification DSL based on first-order logic that checks whether SVG-based motion graphics satisfy prompt-described spatio-temporal properties such as direction, timing, and relative positioning. An LLM generates both an animation and a corresponding MoVer program, the verifier reports failed predicates, and the error report is fed back into the LLM for iterative correction.

This makes execution feedback learning especially concrete for creative generation:

- the artifact is a **motion graphics animation**
- the feedback is a **predicate-level verification report**
- the correction loop improves both **prompt adherence** and **temporal consistency**
- the system scales to a synthetic dataset of **5,600 prompts** with ground-truth verification programs
- results improve from **58.8%** correct without iteration to **93.6%** with up to **50 correction iterations**

MoVer connects execution feedback learning to [[concepts/first-order-logic]], [[concepts/program-synthesis]], and [[concepts/llm-verification]], showing how structured predicates can convert vague natural-language animation instructions into actionable repair signals.

### Parallel training and speculative execution

Execution feedback learning can also appear in optimization methods for training itself, not just in downstream synthesis tasks. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0306__exploring-parallelism-in-fpga-based-accelerators-for-machine-learning-applicatio]], speculative backpropagation overlaps the forward pass with a speculative backward pass and uses a gradient threshold to decide when speculative updates are acceptable. That threshold becomes a measured feedback signal controlling whether the update path is trusted.

This is a performance-oriented variant of the same loop:

- the system generates speculative updates
- it measures whether gradients remain within a chosen threshold
- it accepts or rejects the speculation based on execution-time and accuracy outcomes
- the result is a faster training loop with bounded quality loss

The paper reports up to **24% end-to-end speedup** and up to **35% speedup per step**, with accuracy remaining within **3–4% of baseline** on MNIST, and positions the method for later **FPGA synthesis**. That makes it a useful example of execution feedback learning applied to **parallelism**, **hardware acceleration**, and **training-time control** rather than only to output generation.

### Task decomposition and iterative synthesis

Execution feedback learning also explains recent work on program decomposition. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0548__shedding-light-in-task-decomposition-in-program-synthesis-the-driving-force-of-t]], the authors compare **ExeDec**, which explicitly decomposes tasks with a Subgoal Model before synthesis, against **REGISM**, which removes decomposition guidance and relies on repeated execution-driven synthesis.

The comparison suggests two important things:

- **Explicit task decomposition helps** on difficult compositional settings, especially length generalization and concept composition.
- **Iterative execution-guided synthesis is itself very powerful**, and REGISM often matches or exceeds ExeDec while sometimes producing solutions closer to ground-truth decompositions.

This makes task decomposition a special case of execution feedback learning: the system may either learn from explicit subgoals or learn through repeated proposal-and-execution cycles. The paper suggests that repeated execution feedback can be a major driver of synthesis performance even when decomposition is present.

This connects the concept to [[concepts/task-decomposition]], [[concepts/execution-guided-synthesis]], and [[concepts/compositional-generalization]].

### Macro-action RLHF for long-horizon credit assignment

Execution feedback learning also includes reinforcement-learning settings where the feedback signal is not a compiler or test result, but human preference or reward. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0592__ma-rlhf-reinforcement-learning-from-human-feedback-with-macro-actions]] proposes **MA-RLHF**, which replaces token-level actions with **macro actions**—sequences of tokens or higher-level language constructs—to make credit assignment easier.

This is a particularly important extension because it shifts the loop from fine-grained token updates to more abstract decision units:

- token-level RLHF struggles when rewards are delayed across long sequences
- macro actions reduce the temporal distance between action and reward
- the resulting gradients are more stable and easier to attribute
- training becomes faster without adding computational complexity

The paper reports improvements across multiple tasks, including text summarization, dialogue generation, question answering, and program synthesis. It reaches parity with vanilla RLHF **1.7 to 2 times faster** and continues to outperform it with additional training. That makes MA-RLHF a bridge between execution feedback learning and [[concepts/reinforcement-learning-from-human-feedback]], showing that the same feedback-loop logic can operate at a higher abstraction level when the environment is long-horizon and the reward is delayed.

## Example from the source documents

The source document [[summaries/novel-neural-architectures-64a96e99]] applies this idea to neural architecture design. A code-oriented LLM generates PyTorch convolutional networks, the candidates are evaluated with low-fidelity performance signals, and successful outputs are fed back into further LoRA fine-tuning cycles.

That loop produces several notable effects:

- better validity of generated architectures
- higher first-epoch accuracy over time
- more structurally novel models
- a shift from scarce to common high-performing outputs

This shows execution feedback learning can reshape a language model into a domain-specific generator that improves by observing how its own outputs perform in practice.

A second example comes from [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0141__synthesizing-interpretable-control-policies-through-large-language-model-guided-]]: the system represents control policies as standard programs, evaluates them in simulation, and uses a pre-trained LLM to guide evolutionary search toward better controllers. The resulting policies remain readable and editable, which makes the execution feedback loop not only performance-driven but also more transparent than black-box control methods.

That paper highlights a useful variant of execution feedback learning:

- the model is used primarily at **design time** rather than runtime
- the final artifact is a **human-readable program**
- performance feedback comes from **simulation** rather than static labels
- the search process can target both **effectiveness** and **interpretability**

A third example comes from [[summaries/agentic-epidemiology-55b5a0c1]]: EPIAGENT treats epidemiological simulator construction as an iterative program synthesis problem. It synthesizes, verifies, and refines mechanistic models using an explicit epidemiological flow graph IR, then compiles verified structures into simulators for parameter learning and counterfactual evaluation. Here, execution feedback is not just about choosing among outputs; it is about repeatedly checking domain constraints, preventing degeneration, and converging toward a valid mechanistic model.

This adds an important scientific variant of the pattern:

- the output is a **domain simulator**, not just a program or policy
- validation happens through **modular correctness checks** before compilation
- the loop preserves **epidemiological constraints** and interpretability
- feedback mimics **expert modeling workflows** for complex scientific domains

A fourth example comes from [[summaries/compiler-in-the-loop-math-f30cf18c]]: SyntAGM generates PyOPL algebraic models from natural language using a generate → compile → assess → revise loop. It combines in-context exposure to the PyOPL BNF grammar, few-shot retrieval of literate model exemplars, compiler diagnostics from PyOPL, and an LLM-based alignment judge to ensure that the produced model is both syntactically valid and semantically faithful to the problem description.

This example sharpens the execution-feedback pattern in a formal-language setting:

- the target is a **compiler-checked algebraic modelling language** rather than general code
- grammar exposure reduces invalid generations before execution
- compiler errors are used as actionable feedback during revision
- an alignment judge adds semantic validation beyond syntax
- the approach improves **token, cost, and latency efficiency** while maintaining competitive accuracy

A fifth example comes from [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0229__kernelevolve-scaling-agentic-kernel-coding-for-heterogeneous-ai-accelerators-at-]]: KernelEvolve applies execution feedback learning to production kernel optimization for DLRM workloads. It automates kernel generation and improvement across heterogeneous accelerators by searching over kernel candidates, validating them on real hardware, and adapting prompts to runtime context.

KernelEvolve shows a more systems-oriented version of the same loop:

- the artifact is a **kernel**, not just a program or model
- the objective combines **correctness** and **performance**
- feedback comes from **benchmarks and hardware execution**
- the system spans multiple programming abstractions, from **Triton** and **CuTe DSL** to lower-level representations
- the loop scales across **NVIDIA GPUs, AMD GPUs, and Meta AI accelerators**

It also demonstrates that execution feedback learning can operate at production scale, where the payoff is not only better outputs but a reduction in engineering time from weeks to hours.

A sixth example comes from [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0262__no-labels-no-problem-training-visual-reasoners-with-multimodal-verifiers]]: the VALOR framework trains visual reasoners without labels by using multimodal verifiers. The LLM verifier improves reasoning with reinforcement learning, while the VLM verifier mines hard negatives to strengthen visual grounding. Instead of learning from labeled image-query-answer pairs, the system learns from verifier feedback.

This introduces a visual-reasoning variant of the general loop:

- the artifact is a **reasoning trace over an image**, not only a program
- the objective combines **logical decomposition** and **grounding accuracy**
- feedback comes from **LLM critique** and **VLM grounding checks**
- the loop is **annotation-free**, reducing dependence on expensive supervision
- the method improves performance across diverse spatial reasoning tasks

A seventh example comes from [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0306__exploring-parallelism-in-fpga-based-accelerators-for-machine-learning-applicatio]]: speculative backpropagation uses measured gradient thresholds to decide whether overlapping forward and backward passes are safe. Rather than optimizing a generated artifact after the fact, it learns to trust speculative execution when runtime signals say the update is likely to remain accurate.

This adds another useful pattern:

- the artifact is a **training schedule or update decision**, not just an output object
- feedback comes from **error thresholds and observed speedups**
- the loop balances **performance** against **accuracy degradation**
- it demonstrates that execution feedback can regulate **parallel computation** as well as synthesis

An eighth example is the comparison between ExeDec and REGISM in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0548__shedding-light-in-task-decomposition-in-program-synthesis-the-driving-force-of-t]]. That work shows that execution feedback can be the primary engine of program decomposition itself: explicit subgoals help, but repeated synthesis with execution validation can often recover the right structure without decomposition guidance.

A ninth example is MA-RLHF in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0592__ma-rlhf-reinforcement-learning-from-human-feedback-with-macro-actions]]: macro actions turn long-horizon preference learning into a more tractable feedback loop by making the action units larger and the credit assignment path shorter. This suggests that execution feedback learning is not limited to external validation; it also includes internal action abstraction when reward is delayed.

Together, these examples show that execution feedback learning works across a spectrum of artifacts: neural architectures, control programs, scientific simulators, compiler-targeted mathematical models, heterogeneous accelerator kernels, parallel training strategies, motion graphics verification programs, visually grounded reasoning systems, multi-agent debugging loops, decomposition-aware synthesizers, and abstraction-aware RLHF.

## Key properties

### Execution-grounded

The learning signal comes from actual runs, tests, simulations, compilation, benchmark evaluation, verification, profiling, hardware execution, or preference reward rather than purely from text similarity.

### Iterative

The model is updated repeatedly, so its output distribution changes over time.

### Self-reinforcing

Successful outputs become new training examples, creating a positive feedback loop.

### Constraint-sensitive

The system learns to respect hard constraints such as validity, compile success, simulation reward, benchmark thresholds, compiler grammar rules, hardware compatibility, grounding quality, runtime thresholds, motion predicates, domain-specific physical laws, decomposition structure, and delayed-reward credit assignment.

### Human-steerable

When outputs are expressed as programs, architectures, policies, simulators, kernels, motion verifiers, reasoning traces, or macro actions, people can inspect and modify them more easily than opaque latent representations.

## Why this is useful for symbolic and compositional tasks

Execution feedback learning pairs well with [[concepts/program-synthesis]] because many symbolic tasks have crisp success criteria. It also supports [[concepts/compositional-reasoning]] because the model can discover reusable structures that survive execution, not just textual plausibility.

In these settings, feedback from the environment can encourage:

- better abstraction reuse
- more modular constructions
- stronger alignment between representation and behavior
- emergent search heuristics over program space
- explicit structure that can be verified before deployment
- useful decompositions even without explicit supervision
- action abstractions that improve RLHF credit assignment

Grammar-aware and compiler-in-the-loop systems extend this logic to formal modeling languages: the model can be guided by a BNF grammar, checked by a compiler, and refined with a semantic judge before any solution is accepted. KernelEvolve extends the same logic to heterogeneous kernel engineering, where the execution target is not symbolic correctness alone but also efficient hardware execution. VALOR extends it again to spatial reasoning, where verification must jointly address logic and perception. MoVer extends it to motion graphics, where first-order predicates verify temporal and spatial constraints in generated animations. Speculative backpropagation extends it to training-time scheduling, where the loop uses measured thresholds and speedup outcomes to choose when parallel execution is worth the risk. ExeDec and REGISM extend it to task decomposition, where synthesis can be improved either by explicit subgoals or by repeated execution-guided refinement. SEIDR adds another important instance: multi-agent debugging and repair make the execution loop itself the core mechanism for escaping the near-miss syndrome in program synthesis. MA-RLHF adds a complementary instance: the loop can also improve delayed-reward learning by grouping low-level actions into macro actions that make credit assignment more tractable.

## Common failure modes

Execution feedback is powerful, but it can overfit to the proxy used for evaluation. If the signal is too narrow, the model may learn to exploit the metric rather than improve the underlying task. Other risks include:

- reward hacking
- mode collapse toward safe outputs
- bias toward low-variance solutions
- expensive or noisy evaluation pipelines
- over-optimization for simulation artifacts rather than real-world behavior
- brittle convergence when validation rules are incomplete
- overfitting to compiler quirks instead of modeling intent
- overfitting to benchmark-specific kernel behavior instead of generalizable performance
- verifier bias when an LLM or VLM critic is itself imperfect
- hard-negative mining that improves local discrimination but not true reasoning
- threshold tuning that improves speed while hiding small but important accuracy regressions
- animation overfitting to verification predicates without preserving intended creative quality
- decomposition overfitting, where a system learns superficial subgoals instead of the task structure that actually matters
- repair loops that repeatedly patch near-miss programs without broadening the underlying search enough
- macro-action mismatch, where larger action units simplify credit assignment but blur useful fine-grained distinctions

## Related concepts

- [[concepts/program-synthesis]]
- [[concepts/llm-fine-tuning]]
- [[concepts/novelty-filtering]]
- [[concepts/architectural-search]]
- [[concepts/symbolic-reasoning]]
- [[concepts/self-improvement-loops]]
- [[concepts/compositional-reasoning]]
- [[concepts/llm-guided-search]]
- [[concepts/interpretable-control]]
- [[concepts/agentic-workflows]]
- [[concepts/compiler-in-the-loop]]
- [[concepts/grammar-aware-prompting]]
- [[concepts/structured-generation]]
- [[concepts/heterogeneous-acceleration]]
- [[concepts/visual_reasoning]]
- [[concepts/visual_grounding]]
- [[concepts/hard-negative-mining]]
- [[concepts/parallelism]]
- [[concepts/hardware-acceleration]]
- [[concepts/speculative-execution]]
- [[concepts/first-order-logic]]
- [[concepts/llm-verification]]
- [[concepts/task-decomposition]]
- [[concepts/execution-guided-synthesis]]
- [[concepts/compositional-generalization]]
- [[concepts/iterative-repair]]
- [[concepts/debugging-loops]]
- [[concepts/reinforcement-learning-from-human-feedback]]
- [[concepts/hierarchical-actions]]
- [[concepts/credit-assignment]]

## Takeaway

Execution feedback learning is a practical way to train generative systems from their own measured behavior. By turning runtime results, compiler diagnostics, benchmark scores, simulation outcomes, verifier judgments, throughput measurements, motion predicate failures, decomposition quality, reward signals, and accuracy thresholds into training data, it enables models to learn not just what looks plausible, but what actually works — whether that means a valid program, a better architecture, an interpretable controller, a verified scientific simulator, a grammar-constrained mathematical model, a performant kernel for heterogeneous AI accelerators, a faster speculative training loop, a motion graphics animation that satisfies spatio-temporal constraints, a visually grounded reasoner trained without labels, a multi-agent debugger that repairs near-miss code, a synthesizer that discovers useful task decompositions through repeated execution-guided refinement, or an RLHF policy that learns from macro actions instead of delayed token-level credit.

See also: [[summaries/linear-algebraic-hypervisor-837f8c4a]]

See also: [[summaries/solution-nanoparticle-synthesis-c03c6a13]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0102__llm-as-an-algorithmist-enhancing-anomaly-detectors-via-programmatic-synthesis]]

See also: [[summaries/cognitive-discovery-automation-a714bae1]]

See also: [[summaries/visual-set-synthesizer-198b0576]]

See also: [[summaries/temporal-spec-mining-d37c8602]]

See also: [[summaries/seed-scaled-proof-synthesis-280846b6]]

See also: [[summaries/compiler-in-the-loop-math-f30cf18c]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0229__kernelevolve-scaling-agentic-kernel-coding-for-heterogeneous-ai-accelerators-at-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0262__no-labels-no-problem-training-visual-reasoners-with-multimodal-verifiers]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0306__exploring-parallelism-in-fpga-based-accelerators-for-machine-learning-applicatio]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0372__out-of-distribution-generalization-in-the-arc-agi-domain-comparing-execution-gui]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0394__synthesizing-high-quality-programming-tasks-with-llm-based-expert-and-student-ag]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0427__loop-invariant-generation-a-hybrid-framework-of-reasoning-optimised-llms-and-smt]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0482__hardtests-synthesizing-high-quality-test-cases-for-llm-coding]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0493__mover-motion-verification-for-motion-graphics-animations]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0548__shedding-light-in-task-decomposition-in-program-synthesis-the-driving-force-of-t]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0559__fully-autonomous-programming-using-iterative-multi-agent-debugging-with-large-la]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0592__ma-rlhf-reinforcement-learning-from-human-feedback-with-macro-actions]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0603__learning-semantics-aware-search-operators-for-genetic-programming]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0614__agon-automated-design-framework-for-customizing-processors-from-isa-documents]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0658__neuro-symbolic-learning-yielding-logical-constraints]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0724__evaluating-large-language-models-for-automatic-register-transfer-logic-generatio]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0735__unsat-solver-synthesis-via-monte-carlo-forest-search]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0823__enchanting-program-specification-synthesis-by-large-language-models-using-static]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0845__improving-code-generation-by-training-with-natural-language-feedback]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0955__neuri-diversifying-dnn-generation-via-inductive-rule-inference]]