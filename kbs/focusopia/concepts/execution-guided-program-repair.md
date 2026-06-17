---
sources: [summaries/kapso-synthesis-framework-2864f9da.md, summaries/sparc-unit-test-synthesis-372cd1da.md, summaries/neuroprolog-cocktail-effect-a70a8e5a.md]
brief: Iterative repair that uses execution feedback to guide code correction
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2244
focusopia_cluster_tags:
  - focusopia/cluster/gamification-2244
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verification-1618
  - focusopia/cluster/gamification-1947
  - focusopia/cluster/active-learning-1982
  - focusopia/cluster/gamification-2218
  - focusopia/cluster/gamification-2244
---

# Execution-Guided Program Repair

## Definition
Execution-guided program repair is a generation-and-correction strategy in which a candidate program is executed, its failure signals are analyzed, and the program is revised repeatedly until it becomes valid, semantically correct, or no further improvement is possible. The central idea is to treat observed behavior as supervision for search: execution, compilation, testing, profiling, symbolic checks, and other runtime signals tell the system what to fix next.

Unlike one-shot generation, execution-guided repair treats program synthesis as a search process over candidates. Execution acts as the feedback channel that distinguishes plausible text from working programs. This makes the pattern especially useful in [[concepts/program-synthesis]], [[concepts/neurosymbolic-reasoning]], and other settings where symbolic structure, formal evaluation, or executable representations matter.

## How it works
A typical execution-guided repair loop includes:

1. **Generate a candidate program** from a natural language problem, symbolic specification, or existing codebase.
2. **Execute, compile, or evaluate the program** in a controlled runtime.
3. **Inspect failures** such as syntax errors, type mismatches, compilation errors, runtime crashes, domain violations, semantic inconsistencies, test failures, symbolic mismatches, or poor profiling outcomes.
4. **Classify the signal** into a repairable category.
5. **Patch and rerun** the program.
6. **Stop when successful** or when the system reaches a repair budget.

This makes program generation closer to a search-and-debug process than a single-pass prediction task.

## Why it matters
Many LLM-generated programs are superficially plausible but fail when run. Execution feedback exposes issues that pure token-level decoding often misses, including:

- malformed syntax,
- incorrect variable or type usage,
- invalid symbolic operations,
- incorrect control flow,
- logic that produces the wrong answer even when the program runs.

By coupling generation with execution, the system can move from fluent output toward verifiable reasoning. In practice, the repair loop can also reveal whether a model has enough capacity to truly support [[concepts/symbolic-reasoning]] or only enough surface competence to produce plausible code.

The same logic now extends beyond source code into visual representation. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0309__vcode-a-multimodal-coding-benchmark-with-svg-as-symbolic-visual-representation]] shows that SVG can serve as an executable symbolic format for multimodal understanding, and that execution-based evaluation can test whether generated visuals preserve meaning. In that framing, repair is not only about fixing code syntax or runtime behavior, but also about preserving symbolic fidelity in rendered artifacts.

## Bootstrapping repair behavior
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0441__dr-boot-bootstrapping-program-synthesis-language-models-to-perform-repairing]] adds an important training-time perspective: instead of using execution feedback only at inference, the model can be bootstrapped to **learn repairing as part of synthesis itself**. Dr. Boot argues that program synthesis datasets such as MBPP and APPS are limited in size and quality, and that current models are misaligned with how humans program because they usually generate code in one shot rather than iteratively repairing it.

Key implications from Dr. Boot:

- bootstrapping consistently outperforms regular fine-tuning;
- a bootstrapped model can match fine-tuned models that are **68% larger**;
- training with repairing can improve **non-repairing performance** too;
- at inference time, repairing may be worse than sampling the same number of candidates;
- dataset test cases in APPS can be problematic, which matters because many repair and reinforcement-learning methods depend on them.

This makes execution-guided repair not just a decoding strategy, but a **training objective** that can teach a model to reason in a more human-like, feedback-driven way. It also suggests that repair ability and raw sample quality are related but not identical capabilities.

## Multi-agent execution-guided repair
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0793__mapcoder-multi-agent-code-generation-for-competitive-problem-solving]] extends the same repair philosophy into a structured multi-agent synthesis pipeline. MapCoder decomposes code generation into four specialized LLM agents:

- **example recall**,
- **planning**,
- **code generation**,
- **debugging**.

This is important for execution-guided repair because it makes repair one stage of a larger synthesis loop rather than a late patching step. The debugging agent uses failures as feedback, while the planning and recall agents help reduce downstream errors before execution ever happens. In other words, MapCoder shows that execution-guided repair works best when paired with **upstream decomposition**: good examples and plans lower the burden on the repair stage.

MapCoder also demonstrates that this style of staged synthesis can achieve strong pass@1 results on competitive programming benchmarks such as HumanEval, MBPP, APPS, CodeContests, and xCodeEval. The result supports a broader claim: execution feedback is powerful, but it becomes even more effective when combined with [[concepts/llm-agents]] that separately handle retrieval, planning, generation, and debugging.

## Natural-language kernel extension repair
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0903__ken-kernel-extensions-using-natural-language]] shows an especially compelling variant of execution-guided repair: **natural-language synthesis for kernel extensions**. KEN translates English prompts into eBPF programs and then uses a mix of LLM-based program comprehension, symbolic execution, and feedback loops to ensure the generated program is semantically aligned with the prompt.

KEN is notable because it combines three repair-relevant ingredients:

- **LLM synthesis** to draft the candidate eBPF program,
- **program comprehension** to infer what the draft actually does,
- **symbolic execution** to check whether the synthesized behavior matches the user’s intent.

The paper reports that KEN produces correct eBPF programs on **80%** of its benchmark prompts, a **2.67× improvement** over an LLM-empowered synthesis baseline. This is a strong example of execution-guided repair in a high-stakes systems domain where correctness is constrained by kernel verifier rules and low-level control/data access restrictions.

KEN also strengthens the conceptual link between execution-guided repair and [[concepts/symbolic-reasoning]]: the system does not merely rerun code after failure, but actively uses symbolic reasoning to reconcile the generated program with the natural-language specification. That makes it closely related to [[concepts/llm-hybrid-systems]] and to broader efforts in [[concepts/program-synthesis]] where search, semantic checking, and iterative correction are combined.

## Web-augmented execution-guided repair
A newer extension of the same loop is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0419__warp-web-augmented-real-time-program-repairer-a-real-time-compilation-error-reso|WARP]], which targets compilation errors in real time. WARP monitors developer terminals, detects compilation failures, and combines a fine-tuned Code-LLM with up-to-date web retrieval from forums and official documentation.

This adds a crucial new ingredient to execution-guided repair:

- execution or compilation feedback identifies the failure,
- retrieval supplies candidate fixes, explanations, and code snippets,
- the model synthesizes a repair grounded in current external evidence.

WARP reports a **72.5% compile-correct fix rate** on its CGP benchmark across C/C++, Python, and Go, outperforming LLM-only approaches and traditional IDE quick-fixes. This makes it an important example of [[concepts/llm-plus-retrieval]] applied directly to repair loops, especially when local debugging benefits from live external knowledge rather than memory alone.

## Variants and related framing
Execution-guided repair appears in several related forms:

- **Execution-guided decoding**: the model uses runtime failure as a signal during generation.
- **Self-debugging**: the model revises its own output after seeing errors.
- **Verification-guided generation**: formal checks or tests constrain the search space.
- **Evaluation-driven optimization**: progress is defined by an external score or benchmark outcome rather than by textual plausibility alone.
- **Coverage-guided repair**: execution statistics help rank candidate fixes or guide search toward more promising behavior.
- **Symbolic-fidelity repair**: rendered outputs are judged by whether they preserve semantic structure for downstream reasoning, as in VCode's SVG pipeline.
- **Web-augmented repair**: the system retrieves external solutions, explanations, or documentation to support repair when local signals are insufficient, as in WARP.
- **Bootstrapped repairing**: the model is trained to produce and improve repairs directly, as in Dr. Boot.
- **Multi-agent repair decomposition**: different agents handle recall, planning, synthesis, and debugging, as in MapCoder.
- **Program-comprehension-guided repair**: the system first interprets candidate code before checking or revising it, as in KEN.
- **Symbolic-execution-guided repair**: symbolic reasoning is used to validate or constrain generated code, especially when semantic fidelity matters.

More recent work extends this family beyond single-program correction. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0254__evolattice-persistent-internal-population-evolution-through-multi-alternative-qu]] shows that execution feedback can be used not just to fix one candidate, but to steer an entire persistent internal population of alternatives. In that setting, execution statistics become a dense signal for mutation, recombination, and pruning while preserving useful substructures inside a shared graph representation. This reframes execution-guided repair as part of a broader evolutionary search process rather than only a local correction step.

KAPSO extends this family by placing repair inside a broader long-horizon optimization loop. Instead of treating execution-guided correction as a local fix, it embeds synthesis, execution, and repair in an iterative system with provenance tracking, knowledge retrieval, and memory. That makes repair a reusable operator inside autonomous improvement, not just a post-processing step. This connects execution-guided repair to [[concepts/knowledge-grounded-agents]], [[concepts/retrieval-augmented-reasoning]], and [[concepts/evaluation-driven-optimization]].

Locus broadens the same principle from correcting a single candidate to **guiding search through intermediate predicates**. In directed fuzzing, raw branch distances or hand-written constraints are often too weak to characterize progress toward deeply nested target states. Locus addresses this by synthesizing semantically meaningful predicates that act as milestones, rejecting executions unlikely to reach the target while also providing additional coverage guidance. This is an execution-guided repair pattern at the level of input search: the system executes programs, analyzes progress signals, and refines the guidance loop until it reaches a stronger approximation of the target behavior.

KForge adds another important extension: execution-guided repair can be used in **platform-agnostic program synthesis for hardware accelerators**. Rather than repairing only source code logic, KForge uses a generation agent and a performance analysis agent to iteratively refine GPU kernels for diverse targets such as NVIDIA CUDA and Apple Metal. The generation agent receives compilation and correctness feedback, while the analysis agent interprets profiling data from both programmatic APIs and GUI tools to produce actionable optimization advice. This shows that execution-guided repair can operate not only on functional correctness, but also on low-level performance behavior, where the "failure" signal may be a profiler trace, a slow kernel, or a mismatch with cross-platform expectations. KForge also demonstrates that a single-shot example and cross-platform reference implementation can meaningfully bootstrap adaptation to new accelerators, linking repair to [[concepts/hardware-acceleration]] and [[concepts/llm-agents]].

VCode pushes the concept into multimodal representation learning. Instead of repairing a program after execution fails, the system repairs SVG generation after rendering and question answering reveal symbolic loss. This suggests a broader interpretation: execution-guided repair can target any intermediate representation that must remain faithful under downstream execution or interpretation, not just traditional source code.

## Key properties
### Strengths
- Provides concrete feedback from program behavior.
- Improves robustness over direct text generation.
- Helps distinguish repairable from non-repairable errors.
- Supports measurable debugging and correction loops.
- Works well when paired with symbolic structure such as CFGs, helper maps, knowledge retrieval, executable logic, symbolic execution, or symbolic visual representations.
- Can be embedded in broader autonomous systems like KAPSO that preserve provenance and reuse lessons.
- Can scale from single-program repair to population-level search, as in EvoLattice-style internal evolution.
- Can also improve search guidance itself, as in Locus-style predicate synthesis for directed fuzzing.
- Can extend to platform-aware synthesis and optimization, as in KForge, where profiling feedback guides accelerator-specific repair.
- Can apply to multimodal symbolic outputs, as in VCode, where SVG fidelity is repaired through revision and tool use.
- Can incorporate live web evidence, as in WARP, when local failure signals need up-to-date external knowledge.
- Can be learned directly during training, as in Dr. Boot, where bootstrapping teaches models to repair.
- Can be decomposed across specialized agents, as in MapCoder, where recall, planning, generation, and debugging are separate stages.
- Can combine natural-language synthesis, program comprehension, and symbolic execution, as in KEN, to produce semantically aligned kernel extensions.

### Limitations
- Requires an executable representation or interpreter.
- Can fail when the model lacks enough capacity to repair deeper reasoning errors.
- May fix syntax while leaving semantic mistakes untouched.
- Effectiveness depends on the quality of the error taxonomy, repair policy, and available feedback signals.
- In low-level languages like C and eBPF, memory and pointer behavior can make repair much harder than in more abstract programming environments.
- In long-horizon settings, execution feedback alone is often insufficient without memory and knowledge retrieval.
- In web-augmented settings, retrieved snippets may be noisy, outdated, incomplete, or misleading.
- In evolutionary settings, execution signals must be aggregated carefully across alternatives or paths to avoid overfitting to local improvements.
- In directed fuzzing, execution feedback must be turned into predicates or constraints carefully enough to avoid pruning promising executions too aggressively.
- In hardware optimization settings, profiling feedback can be noisy, tool-specific, or difficult to compare across accelerators.
- In multimodal settings, rendered outputs may preserve syntax while still losing symbolic meaning.
- In training-time bootstrapping, repair examples may depend on benchmark quality and on test cases that are themselves imperfect.
- Inference-time repairing may underperform simple multi-sample generation if the repair policy is not strong enough.
- Multi-agent decomposition can introduce coordination overhead or inconsistent intermediate assumptions between agents.
- Program-comprehension and symbolic-execution pipelines may be more expensive than direct generation, especially for large or verifier-constrained programs.

## Related concepts
- [[concepts/program-synthesis]]
- [[concepts/neurosymbolic-reasoning]]
- [[concepts/symbolic-reasoning]]
- [[concepts/self-debugging]]
- [[concepts/executable-reasoning]]
- [[concepts/verification-guided-decoding]]
- [[concepts/control-flow-analysis]]
- [[concepts/test-generation]]
- [[concepts/llm-hybrid-systems]]
- [[concepts/knowledge-grounded-agents]]
- [[concepts/retrieval-augmented-reasoning]]
- [[concepts/llm-plus-retrieval]]
- [[concepts/evaluation-driven-optimization]]
- [[concepts/quality-diversity-optimization]]
- [[concepts/program-search]]
- [[concepts/directed-fuzzing]]
- [[concepts/predicate-synthesis]]
- [[concepts/hardware-acceleration]]
- [[concepts/llm-agents]]
- [[concepts/symbolic-visual-representation]]
- [[concepts/multimodal-benchmarks]]
- [[concepts/agentic-reasoning]]
- [[concepts/bootstrapped-repair]]
- [[concepts/multi-agent-prompting]]
- [[concepts/competitive-programming]]
- [[concepts/kernel-programming]]
- [[concepts/program-comprehension]]
- [[concepts/symbolic-execution]]

## Summary
Execution-guided program repair uses execution, compilation, profiling, symbolic checks, and other behavior-derived feedback as an oracle for repeated correction and search. It is especially valuable in neurosymbolic systems like NeuroProlog and SPARC, and it becomes more powerful when embedded in knowledge-grounded long-horizon frameworks like KAPSO, where repair is supported by retrieval, memory, and evaluator-driven iteration. Recent EvoLattice-style graph representations suggest an even broader interpretation: execution feedback can guide not only the repair of one candidate, but the evolution of a persistent population of program alternatives. Locus extends this idea further by using execution feedback to synthesize and refine predicates that improve directed fuzzing itself, showing that the repair loop can target both code and the search machinery around it. KForge pushes the concept into accelerator synthesis, where compilation and profiling feedback repair both correctness and performance across CUDA and Metal targets. VCode further broadens the lens by showing that execution-guided repair can apply to multimodal symbolic outputs such as SVG, where revision and tool use preserve meaning for downstream reasoning. WARP adds a web-augmented version of the same pattern for live compilation errors, combining terminal monitoring, LLM synthesis, and external documentation retrieval to produce real-time fixes. Dr. Boot adds a complementary training-time view: instead of only repairing at inference, models can be bootstrapped to learn repairing behavior directly, improving efficiency and aligning synthesis with the iterative way humans debug code. MapCoder adds a multi-agent version of the same philosophy by splitting synthesis into recall, planning, generation, and debugging, showing that execution-guided repair is most effective when it is part of a structured agentic workflow rather than an isolated correction step. KEN extends the pattern into natural-language kernel extension authoring by combining LLM synthesis, program comprehension, and symbolic execution to produce correct eBPF programs from English prompts.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0199__learning-to-guarantee-type-correctness-in-code-generation-through-type-guided-pr]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0243__slr-automated-synthesis-for-scalable-logical-reasoning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0287__synthesizing-visual-concepts-as-vision-language-programs]]

## Related Documents
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0298__kforge-program-synthesis-for-diverse-ai-hardware-accelerators]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0309__vcode-a-multimodal-coding-benchmark-with-svg-as-symbolic-visual-representation]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0419__warp-web-augmented-real-time-program-repairer-a-real-time-compilation-error-reso]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0441__dr-boot-bootstrapping-program-synthesis-language-models-to-perform-repairing]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0793__mapcoder-multi-agent-code-generation-for-competitive-problem-solving]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0903__ken-kernel-extensions-using-natural-language]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0331__towards-automated-verification-of-llm-synthesized-c-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0364__promptcot-2-0-scaling-prompt-synthesis-for-large-language-model-reasoning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0375__reams-reasoning-enhanced-algorithm-for-maths-solving]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0386__symbolic-graphics-programming-with-large-language-models]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0430__semantics-of-sets-of-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0452__llmcup-ranking-enhanced-comment-updating-with-llms]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0518__quantifying-the-benefits-of-code-hints-for-refactoring-deprecated-java-apis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0650__learning-to-reason-via-program-generation-emulation-and-search]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0782__guiding-enumerative-program-synthesis-with-large-language-models]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0804__task-synthesis-for-elementary-visual-programming-in-xlogoonline-environment]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0892__coarse-tuning-models-of-code-with-reinforcement-learning-feedback]]