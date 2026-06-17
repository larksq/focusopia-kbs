---
sources: [summaries/clarify-first-cad-agents-cfd6b87d.md, summaries/tablenet-autonomous-tables-47d88d5e.md]
brief: Synthetic generation with explicit control over structure, validity, and quality
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Controllable Structured Data Generation

## Definition
Controllable structured data generation is the creation of synthetic data in which the generator can explicitly steer important properties of the output, such as layout, structure, semantics, annotations, style, validity, coverage, and quality level. Rather than producing examples randomly or through simple augmentation, the system is designed to satisfy user-defined constraints while remaining internally coherent.

This concept applies beyond image-like datasets. It also includes generating executable structured artifacts such as tables, diagrams, visualizations, CAD programs, optimization problems, log sequences, and code evaluation benchmarks, where the output must satisfy hard constraints and remain logically consistent. In these settings, controllability is often less about free-form creativity and more about preserving the relationships that make the structure meaningful.

It also includes benchmark synthesis for scientific reasoning, where examples may need dynamic inputs, generated figures, executable verification code, and calibrated reasoning traces, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0271__prism-an-agentic-multimodal-benchmark-for-scientific-reasoning-via-python-ground|PRiSM]]. A closely related benchmark design is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0480__optibench-meets-resocratic-measure-and-improve-llms-for-optimization-modeling|OptiBench Meets ReSocratic]], which uses solver-backed optimization problems and synthetic demonstrations to evaluate and improve LLMs on end-to-end optimization modeling.

Another important extension is **type-guided repair of generators**: when a handwritten generator is incomplete, the system can synthesize repairs so that the generator’s range covers all valid inputs. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0348__we-ve-got-you-covered-type-guided-repair-of-incomplete-input-generators|We've Got You Covered]], the Cobb tool uses coverage types and enumerative synthesis to patch incomplete OCaml input generators so they can produce every value satisfying a precondition. This expands the concept from controlling what a generator should produce to also controlling **what it is allowed to miss**.

A further extension is **log sequence synthesis**. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0964__autolog-a-log-sequence-synthesis-framework-for-anomaly-detection|AutoLog]], program analysis is used to synthesize runtime-like log sequences without executing the system. AutoLog probes logging statements, constructs execution graphs from call graphs, and then walks log-related execution paths to generate flexible sequences with controllable parameters. This shows that controllable structured generation can also target operational artifacts such as logs, where the important constraints are coverage of events, scalability across systems, and the ability to vary sequences in a realistic but synthetic way.

Another important extension is **optimization benchmark synthesis**. OptiBench shows that controllability can involve not only the visible form of a problem, but also the way the benchmark is constructed: human-readable prompts, structured mathematical formulations, solver-backed execution, and synthetic demonstrations that are back-translated into questions. This is still structured generation, but with a stronger emphasis on end-to-end problem validity and precise numerical verification.

## Why it matters
Reasoning-heavy tasks often require variation along many axes at once. A useful generator must therefore do more than imitate surface appearance; it must preserve the structural dependencies that make an example valid. This is especially important in domains where models must understand arrangement, hierarchy, alignment, dimensions, schema compatibility, functional behavior, formal laws, execution traces, or other latent structure.

This concept connects closely to [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]], because the generation process is not just sampling pixels or tokens: it is assembling objects under explicit rules and constraints. It also supports [[ARC-style problem solving]]-like thinking, where compositional structure and abstraction matter more than simple pattern matching.

It further overlaps with [[concepts/llm-agents]] and [[interactive-reasoning]], because a generator may need to inspect a specification, detect ambiguity, repair missing information, or ask for clarification before producing a trusted output. In benchmark settings, the same logic can be used to create balanced, well-labeled datasets for evaluating [[llm-as-a-judge]] systems.

Type-guided repair strengthens this pattern by showing that controllability is not only about sampling from a constrained space, but also about **repairing the specification mechanism itself**. If a generator cannot reach part of the valid space, then the generation system is incomplete even if the final examples look plausible. Cobb demonstrates that coverage-oriented synthesis can make structured generation more trustworthy by ensuring the generator can actually realize the intended distribution of valid outputs.

AutoLog extends the same idea to operational data. If logs are too sparse, too narrow, or too expensive to collect passively, then the dataset is incomplete even if the available examples are accurate. By generating log sequences through static analysis and execution-graph traversal, AutoLog shows that controllable generation can create large, flexible, and more comprehensive resources for [[concepts/log-anomaly-detection]] and related evaluation pipelines. This links the concept to [[concepts/static-analysis]] as a way of deriving structured synthetic data from program structure rather than from runtime sampling alone.

OptiBench extends the same lesson into optimization modeling: realistic benchmarks are not just collections of problems, but carefully constructed tasks that force models to interact with structure, computation, and exact answer verification. ReSocratic further shows that synthetic data can be made more useful when the generation process itself is structured step by step, rather than directly mapping questions to answers.

PRiSM extends this pattern to scientific VLM evaluation: instead of generating only static questions, it produces dynamic multimodal problems with generated figures, Python-grounded answers, and structured reasoning traces so that correctness can be verified automatically and failure modes can be audited more precisely.

## Core ideas
- **Explicit control** over visual, structural, geometric, semantic, annotational, and quality properties.
- **Semantically coherent outputs** that remain valid under user-defined settings.
- **Scalable synthesis** that can produce large volumes of diverse examples.
- **Annotation-aware generation** so the output can be directly used for training or evaluation.
- **Domain flexibility** so the same framework can adapt across tasks and styles.
- **Constraint satisfaction** so outputs respect hard rules such as dimensions, topology, schema, code behavior, optimization feasibility, execution traces, or layout consistency.
- **Clarification before synthesis** when the input specification is incomplete or ambiguous.
- **Specification repair** when controllability depends on transforming the input into a generation-ready form.
- **Targeted score control** when synthetic examples must span a balanced range of quality levels.
- **Label calibration** when a generator also serves benchmark construction and scoring.
- **Executable verification** when generated artifacts need automatic checking against Python code, code solvers, or other formal validators.
- **Dynamic multimodal generation** when the same example must combine text, figures, reasoning traces, and machine-checkable outputs.
- **Coverage-guided repair** when an existing generator must be expanded so that it can produce all valid inputs.
- **Type-driven synthesis** when structural types or coverage types can characterize missing outputs and candidate fixes.
- **Solver-backed benchmark construction** when examples must be checked by precise numerical execution rather than free-form judgment.
- **Stepwise demonstration synthesis** when the system first constructs a formal solution trace and only later turns it into a question.
- **Execution-graph synthesis** when program structure is traversed to derive realistic synthetic logs or traces.
- **Static-analysis-driven data generation** when source code is mined for structured artifacts without running the target system.

## How it appears in TableNet
In [[summaries/tablenet-autonomous-tables-47d88d5e]], the authors present an LLM-powered autonomous multi-agent system for table generation and recognition. The generation side is a strong example of controllable structured data generation:

- It integrates **visual**, **structural**, and **semantic** parameters.
- It synthesizes table images with **consistent annotations**.
- It supports many table variants, including different numbers of rows and columns, merged cells, and varied cell contents.
- It is described as **theoretically infinite**, **domain-agnostic**, and **style-flexible**.

This makes the system useful not only for building a large dataset, but also for covering the long tail of difficult examples that better expose model weaknesses.

## How it appears in ProCAD
In [[summaries/clarify-first-cad-agents-cfd6b87d]], the ProCAD system applies the same broader principle to text-to-CAD generation. Rather than directly synthesizing a CadQuery program from an ambiguous prompt, ProCAD first resolves specification issues and only then produces code.

This is a form of controllable structured generation because the output is not merely a plausible artifact; it must satisfy explicit geometric constraints:

- The generator must preserve **dimensions**, **relations**, and **consistency**.
- The clarifying agent checks whether the specification is complete enough to support valid synthesis.
- Targeted questions are asked only when needed, reducing hallucinated dimensions and invalid programs.
- The CAD coding agent then converts the refined specification into an executable program.

ProCAD shows that controllability can be improved not only by conditioning on more labels, but also by adding a **specification repair step** before generation. In structured domains, this can be more effective than asking a generator to guess missing details.

## How it appears in visualization retargeting
In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0227__challenges-opportunities-with-llm-assisted-visualization-retargeting]], controllability appears as a practical requirement for adapting existing chart implementations to new data. The paper compares direct LLM code generation with a more constrained program synthesis pipeline that guides code construction through structural information such as visual encodings.

That work highlights an important failure mode for controllable structured generation: both approaches struggle when the new data has not been appropriately transformed. In other words, controlling the final artifact is not enough if the input data remains incompatible with the chart’s assumptions.

This adds a useful general lesson:

- **Output control depends on input normalization.**
- A generator may need intermediate representations, not just prompts.
- Structural guidance helps, but only when the source data and target structure are aligned.
- The most robust systems treat data transformation, structure inference, and code synthesis as separate but connected steps.

Visualization retargeting therefore expands the concept beyond “generate a structured artifact from scratch” to “adapt an existing structured artifact while preserving its formal dependencies.”

## How it appears in AXIOM
In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0249__axiom-benchmarking-llm-as-a-judge-for-code-via-rule-based-perturbation-and-multi]], controllable structured generation is applied to benchmark construction for code evaluation. AXIOM reframes program scores as the amount of refinement effort needed for deployment and uses a two-stage synthesis pipeline:

- **Rule-guided perturbation** transforms high-quality programs by applying predefined rules in controlled sequences.
- **Multisource quality calibration** improves the reliability of the resulting labels.

This is a strong example of controllable structured data generation because the generator is not merely producing code-like text; it is constructing programs at chosen quality levels, with a target distribution across scores. The key controllability axis is not style or layout, but **functional degradation and repair distance**.

AXIOM also shows that controllability matters for benchmark realism:

- coarse labels hide subtle behavioral differences,
- subjective rubrics make labels unreliable,
- uncontrolled synthesis creates unrepresentative score distributions.

By controlling quality through perturbation rules, AXIOM produces a more balanced dataset for evaluating [[llm-as-a-judge]] systems. This extends the concept from generating valid artifacts to generating **graded artifacts** with calibrated difficulty and annotation quality.

## How it appears in PRiSM
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0271__prism-an-agentic-multimodal-benchmark-for-scientific-reasoning-via-python-ground|PRiSM]] applies controllable structured generation to scientific reasoning benchmarks. Its benchmark is synthetic and fully dynamic, built from an agentic pipeline that can generate university-level physics and math problems with multiple coupled outputs:

- **textual prompts** that define the scientific task,
- **generated figures** that provide multimodal context,
- **Python code** for ground-truth generation and verification,
- and **step-by-step reasoning** for auditing model behavior.

This is a particularly important extension of the concept because controllability is not just about making examples look consistent. It is about making the entire example pipeline inspectable and executable. PRiSM shows that a benchmark can be controlled along several dimensions at once:

- problem type and difficulty,
- visual formulation,
- symbolic structure,
- verification logic,
- and reasoning trace format.

The paper’s five evaluation tasks—generalization, symbolic program synthesis, perturbation robustness, reasoning correction, and ambiguity resolution—illustrate how controllable generation can support richer audits of model behavior than static datasets can provide. In this framing, the generator is not only producing data, but also producing the conditions needed to test whether a model can reason under controlled variation.

## How it appears in OptiBench and ReSocratic
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0480__optibench-meets-resocratic-measure-and-improve-llms-for-optimization-modeling|OptiBench Meets ReSocratic]] shows a complementary form of controllable structured generation for optimization modeling. OptiBench defines an end-to-end benchmark where LLMs must solve realistic optimization problems, including linear and nonlinear programming, with and without tabular data, and then call a code solver to obtain exact numerical answers.

This matters for the concept in several ways:

- The problems are controlled to be **human-readable** but still **solver-verifiable**.
- The benchmark spans multiple structural forms, not just one optimization template.
- The system requires **execution-backed precision**, which is a stronger constraint than textual plausibility.
- The benchmark is designed to measure how well models handle **applied mathematical structure**, not just surface-level reasoning.

ReSocratic then uses a structured synthesis strategy to produce training data:

- it begins with **formatted optimization demonstrations**,
- builds the mathematical formulation **step by step**,
- and only then **back-translates** the demonstration into a question.

This is a clear example of controllable generation where the order of synthesis is part of the control mechanism. The resulting ReSocratic-29k dataset is used for supervised fine-tuning and improves open-source models, showing that structured synthetic data can close part of the gap with larger proprietary models.

OptiBench and ReSocratic therefore extend the concept into the optimization domain:

- controllability can mean controlling problem structure,
- controlling the path from formal solution to natural-language question,
- controlling whether the model must call an external solver,
- and controlling the training distribution through synthetic demonstrations.

## How it appears in AutoLog
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0964__autolog-a-log-sequence-synthesis-framework-for-anomaly-detection|AutoLog]] extends controllable structured data generation into log analysis. The system uses program analysis to synthesize runtime-like log sequences from Java projects without running the target software. Its pipeline includes probing logging statements from call graphs, building method-level execution graphs, pruning to log-related execution paths, and propagating anomaly labels to those paths using human knowledge.

This matters because logs are a structured operational artifact with clear generation constraints:

- they must reflect plausible execution structure,
- they must cover many event types,
- they must scale across diverse systems,
- and they must remain flexible enough to support different downstream uses.

AutoLog shows that controllability can be applied to the generation of operational traces, not just benchmark questions or visual artifacts. By walking along execution paths with controllable parameters, AutoLog can generate flexible log sequences that are more comprehensive than passive collection. The paper reports that on 50 popular Java projects, AutoLog acquires significantly more log events than existing datasets from the same system and does so much faster on a single machine than passive data collection.

This extends the concept in two ways:

- **structured generation from code:** the artifact is synthesized from program structure rather than human transcription,
- **coverage-oriented control:** the goal is not only plausibility, but also broad event coverage and scalable synthesis.

AutoLog therefore connects controllable generation to [[concepts/log-anomaly-detection]], where dataset quality depends heavily on the richness and diversity of the log space. It also reinforces the idea that static-analysis-driven synthesis can be a practical alternative to execution-driven data collection.

## How it appears in generator repair
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0348__we-ve-got-you-covered-type-guided-repair-of-incomplete-input-generators|We've Got You Covered]] adds an important complementary angle: controllability must include not only the final data but also the **generator’s completeness**. The paper tackles incomplete input generators for property-based testing, where handwritten generators may fail to produce some values satisfying the desired precondition.

The key idea is to use **coverage types** and **enumerative synthesis** to repair the generator so that its range includes every valid input. This matters for controllable structured generation because:

- a generator that misses valid cases cannot fully control coverage,
- incomplete range means the output space is only partially realizable,
- repair can be framed as a synthesis problem over the generator itself,
- and type information can guide the search for missing behaviors.

Cobb shows that generation systems can be treated as structured artifacts that themselves require synthesis, repair, and validation. This broadens the concept from “produce constrained data” to “produce constrained data with a generator that is itself constraint-complete.”

## Relation to learning strategy
Controllable generation is most effective when paired with a good selection strategy. TableNet combines generation with **diversity-based active learning**, which chooses informative samples from multiple sources to fine-tune the recognizer. This pairing matters because diverse synthetic data can broaden coverage, while active learning can focus training on the most useful examples.

Similarly, ProCAD pairs controlled generation with **agentic supervised fine-tuning** of both the clarifier and the coder. The clarifying agent learns when to intervene, and the coding agent learns how to translate a clean specification into executable output.

PRiSM suggests a related strategy for scientific benchmarks: use a scalable agentic pipeline to generate structured examples, then rely on executable verification to audit correctness and expose failure modes. In that setting, the learning loop is not only about generating examples, but also about making the examples precise enough to support reliable evaluation.

AXIOM suggests another complementary strategy for benchmark creation: use controlled perturbation to span quality levels, then use multisource calibration to reduce label noise. This is especially important when the target is a graded quality object rather than a binary label.

OptiBench adds a further strategy: structure the benchmark so models must interact with an external solver, which creates a more faithful test of optimization modeling ability. ReSocratic then uses structured synthesis to create more useful demonstrations for fine-tuning.

AutoLog adds a different but related strategy: synthesize logs from static analysis so that the resulting dataset is large, diverse, and efficient to produce. This is useful when the bottleneck is not annotation ambiguity but the lack of enough representative structured event traces.

Cobb adds a final complementary strategy: use **repair synthesis** to ensure the generator itself is complete. A structured data pipeline is more reliable when it can both generate and repair the mechanisms that create examples.

A general recipe for structured synthesis systems is:

1. generate or repair a specification,
2. enforce constraints before final synthesis,
3. represent intermediate structure explicitly,
4. train on high-quality trajectories rather than only final outputs,
5. calibrate labels when the generation target includes graded quality,
6. add executable verification when correctness can be formally checked,
7. repair incomplete generators so they cover the entire valid space,
8. synthesize operational traces or logs from program structure when execution is costly,
9. structure benchmark construction so the solver or verifier is part of the evaluation loop,
10. synthesize demonstrations before converting them back into questions when that improves controllability.

## Broader pattern
This concept shows up whenever a system needs to generate training data, benchmarks, or synthetic environments with precise constraints. Common advantages include:

- better coverage of edge cases,
- lower dependence on manual labeling,
- faster iteration over dataset design,
- improved transfer to real-world, messy inputs,
- higher validity for executable or structured outputs,
- better separation between data preparation and artifact construction,
- more reliable evaluation when the output is a graded quality object rather than a binary one,
- and deeper auditing when generation includes machine-checkable reasoning or code.

It is especially valuable when the output space is compositional and errors can arise from missing, contradictory, or misaligned constraints, as in [[concepts/symbolic-reasoning]], [[concepts/program-synthesis]], geometry-heavy generation tasks, optimization modeling, code benchmarking, scientific reasoning benchmarks, property-based testing, log analysis, and chart adaptation workflows.

## Summary
Controllable structured data generation is a way to synthesize high-quality examples by explicitly steering structure, semantics, style, constraints, and, when needed, quality levels. In TableNet, it enables large-scale, diverse table creation with usable annotations. In ProCAD, it enables robust text-to-CAD synthesis by clarifying ambiguous specifications before code generation. In visualization retargeting, it highlights the importance of aligning data transformations with chart structure before adaptation succeeds. In AXIOM, it supports benchmark construction by perturbing code in controlled ways and calibrating labels across sources. In PRiSM, it extends to dynamic scientific reasoning benchmarks where text, figures, executable Python verification, and reasoning traces are all jointly controlled. In OptiBench and ReSocratic, it reaches optimization modeling, where benchmark problems and synthetic demonstrations are structured so models must reason with formal formulations and solver-backed answers. In AutoLog, it reaches log anomaly detection, where static analysis and execution-path traversal produce flexible synthetic log sequences with far greater coverage than passive collection. And in Cobb, it extends one level deeper by repairing incomplete generators so the generation mechanism itself can cover all valid inputs. Across all these cases, the central lesson is the same: robust generation depends on controlling both the final form and the intermediate structure that makes that form valid.

## Related concepts
- [[concepts/symbolic-reasoning]]
- [[concepts/program-synthesis]]
- [[ARC-style problem solving]]
- [[concepts/active-learning]]
- [[concepts/synthetic-data-generation]]
- [[table structure recognition]]
- [[concepts/llm-agents]]
- [[interactive-reasoning]]
- [[text-to-cad-generation]]
- [[concepts/clarification-agents]]
- [[visualization retargeting]]
- [[data transformation]]
- [[structured program synthesis]]
- [[llm-as-a-judge]]
- [[concepts/rule-based-perturbation]]
- [[quality-calibration]]
- [[benchmark-synthesis]]
- [[multimodal reasoning]]
- [[scientific reasoning]]
- [[executability]]
- [[dynamic benchmarks]]
- [[concepts/property-based-testing]]
- [[concepts/coverage-types]]
- [[concepts/program-repair]]
- [[enumerative-synthesis]]
- [[type-guided-reasoning]]
- [[optimization modeling]]
- [[solver-backed evaluation]]
- [[synthetic demonstration generation]]
- [[structured benchmark design]]
- [[log-anomaly-detection]]
- [[concepts/static-analysis]]
- [[synthetic log generation]]
- [[execution graphs]]
- [[coverage-guided generation]]

## Related Documents
- [[summaries/tablenet-autonomous-tables-47d88d5e]]
- [[summaries/clarify-first-cad-agents-cfd6b87d]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0227__challenges-opportunities-with-llm-assisted-visualization-retargeting]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0249__axiom-benchmarking-llm-as-a-judge-for-code-via-rule-based-perturbation-and-multi]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0271__prism-an-agentic-multimodal-benchmark-for-scientific-reasoning-via-python-ground]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0348__we-ve-got-you-covered-type-guided-repair-of-incomplete-input-generators]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0480__optibench-meets-resocratic-measure-and-improve-llms-for-optimization-modeling]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0964__autolog-a-log-sequence-synthesis-framework-for-anomaly-detection]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0304__toward-a-deterministic-nucleation-theory-for-chirality-controlled-nanotube-synth]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0359__physically-feasible-reactive-synthesis-for-terrain-adaptive-locomotion]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0381__klear-codetest-scalable-test-case-generation-for-code-reinforcement-learning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0436__executable-functional-abstractions-inferring-generative-programs-for-advanced-ma]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0612__design-and-synthesis-of-scalable-quantum-programs]]