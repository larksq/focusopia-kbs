---
sources: [summaries/krasovskii-safety-control-e4fd42b8.md, summaries/analog-multi-antenna-transmitter-120939ae.md, summaries/autoregressive-synthesis-system-2d35cce9.md, summaries/abstract-interpretation-synthesis-dcbb8a10.md, summaries/symbolic-synthesis-limits-97402920.md]
brief: Synthesis of compact symbolic models that explain data, behavior, or specifications.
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
  - focusopia/cluster/program-slicing-1983
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Symbolic Model Synthesis

Symbolic model synthesis is the process of discovering explanatory models from discrete structure, rules, programs, mechanisms, and formal specifications rather than only fitting statistical correlations. It emphasizes representation, abstraction, and compositional structure, making it especially relevant for tasks that require systematic generalization, search, verification, and reasoning.

## What it means

In contrast to pure distributional learning, symbolic model synthesis aims to recover the **generative mechanism** behind observed data. Instead of asking only what patterns are likely, it asks what rule, program, abstract structure, compact generator, or formal specification could produce the data in the first place.

This concept sits at the intersection of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/neurosymbolic-integration]]. It is also closely related to [[concepts/arc-style-problem-solving]], where success often depends on discovering compact rules or latent algorithms from sparse examples.

A useful practical interpretation is that symbolic model synthesis is not just about predicting outputs, but about constructing a small, inspectable model that explains behavior and can be reused across cases. That model may be a program, a DSL expression, a symbolic rule set, a learned generator constrained enough to remain interpretable, a structured verification specification, or even a compact behavioral script.

## Why it matters

Symbolic model synthesis matters because it offers a path to reasoning systems that are more interpretable, controllable, and experimentally tractable than large opaque models alone. Rather than relying only on learned correlations, it seeks mechanisms that can be inspected, modified, and tested.

The source document [[summaries/symbolic-synthesis-limits-97402920]] argues that fully autonomous recursive self-training can degenerate when external grounding disappears. In that framing, symbolic model synthesis offers an alternative path:

- it does not rely solely on recursive density matching,
- it seeks mechanism discovery rather than self-reinforcing surface statistics,
- it can remain anchored through explicit structure, programs, rules, or formal specifications,
- it may avoid some failure modes of closed-loop self-improvement.

The newer source [[summaries/autoregressive-synthesis-system-2d35cce9]] strengthens this view by showing that small, controlled program-synthesis systems can be scientifically valuable in their own right. Cadmus demonstrates that with a true-program dataset, an integer virtual machine, and a small autoregressive transformer, researchers can study reasoning under fine-grained control and even outperform GPT-5 on a narrow arithmetic DSL task while preserving transparency about the training distribution.

The Phaedrus paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0237__phaedrus-predicting-dynamic-application-behavior-with-lightweight-generative-mod]] broadens the concept further: symbolic model synthesis is not limited to toy reasoning tasks or abstract self-improvement debates. It can also be used in systems optimization, where the target is dynamic program behavior. Phaedrus combines LLM-based inference from source code with generative modeling over execution profiles to synthesize likely call sequences, then uses those synthesized behaviors to guide compiler optimizations without running the target workload.

The steganography paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0248__defining-cost-function-of-steganography-with-large-language-models]] adds another important example: symbolic model synthesis can be used to generate domain-specific objective functions, not just predictors. In that work, an LLM synthesizes candidate cost-function programs from structured prompts, and evolutionary search plus retraining selects the best ones. This shows that symbolic synthesis can help discover compact algorithmic components that are optimized against downstream performance metrics, even in highly specialized domains.

The pyspect toolbox [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0336__pyspect-an-extensible-toolbox-for-automatic-construction-of-temporal-logic-trees]] extends the concept into verification infrastructure. Instead of synthesizing a solver or a prediction rule, pyspect synthesizes a workflow for temporal logic verification by separating high-level specification from the underlying reachability backend. Its temporal logic trees (TLTs) let users express safety and liveness requirements in a method-agnostic way, so the same specification can be checked with different reachability implementations such as Hamilton-Jacobi or Hybrid Zonotope methods. This is a symbolic model synthesis pattern at the systems level: the synthesized artifact is not just a program, but a reusable, backend-independent specification structure.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0358__modeling-others-minds-as-code]] pushes the same idea into social reasoning. It treats human and AI behavior as **behavioral programs** rather than belief-desire policies, arguing that many everyday interactions are compact scripts that minimize cognitive load for actors and observers. Its ROTE system combines LLM-based synthesis of a hypothesis space of behavioral programs with probabilistic inference over that space. That makes symbolic model synthesis relevant not only for abstract reasoning and software systems, but also for predicting human behavior from sparse observations.

The new paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0622__constrained-ltl-specification-learning-from-examples]] adds an important verification and specification-learning perspective. It shows that symbolic model synthesis can also mean learning **formal specifications** from examples under explicit constraints. In constrained LTL learning, the learner is given positive and negative traces plus user-defined constraints over the target formula, such as minimality or other structural requirements. This is a particularly clear example of symbolic model synthesis because the desired artifact is not just any formula that fits the data, but one that also satisfies human-chosen properties. The ATLAS system solves the problem by encoding it in first-order relational logic and reducing it to MaxSAT, showing how specification synthesis can be guided by constraints while remaining computationally practical.

The new paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0963__learning-mdl-logic-programs-from-noisy-data]] adds a robustness perspective to the same theme. It shows that symbolic model synthesis can succeed even when the data are imperfect by learning **minimal description length (MDL) logic programs** from noisy examples, including recursive programs. This matters because many inductive logic programming systems struggle once labels or observations are corrupted. By explicitly optimizing for compactness under noise, the method recovers explanatory symbolic structure rather than overfitting to errors, and it performs well across domains such as drug design, game playing, and program synthesis. In the broader concept, this paper is important because it demonstrates that symbolic model synthesis is not only about exact specification recovery or clean benchmark settings; it can also be a practical method for robust symbolic learning under uncertainty.

The Pix2Code paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0743__pix2code-learning-to-compose-neural-visual-concepts-as-programs]] extends this framing into visual reasoning. Pix2Code retrieves object representations from images and synthesizes relational concepts as lambda-calculus programs, combining explicit compositional symbolic structure with implicit neural perception. This makes the resulting concepts both generalizable and human interpretable, and it shows that symbolic model synthesis can operate not only on text, code, or traces, but also on visual scenes. In that setting, the synthesized model is a compact program that explains how visual objects relate, rather than a black-box detector.

The newer paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0798__finding-structure-in-logographic-writing-with-library-learning]] adds a language-science perspective: symbolic model synthesis can be used to discover structure in a writing system itself. Using library learning and program synthesis, the authors recover known linguistic structure in Chinese writing and model how the system evolves toward simplification under pressures for representational efficiency. This is an especially strong example of the concept because the model is not just predicting symbols; it is discovering reusable building blocks and compressed explanations for a combinatorial symbol system. It also links symbolic model synthesis to [[concepts/language-evolution]], [[concepts/combinatoriality]], and [[concepts/efficient-representation]].

## Key ideas

The concept connects to several recurring ideas across the literature:

- **Algorithmic probability**: favoring compact explanatory programs over raw correlation.
- **Coding Theorem Method (CTM)**: a way to identify likely generative mechanisms.
- **Neurosymbolic integration**: combining learned representations with symbolic structure.
- **External grounding**: preserving signal from the world, humans, or formal constraints.
- **Controlled experimentation**: using small systems to isolate effects that are hard to interpret in large models.
- **True-program datasets**: training on real executable programs rather than synthetic labels alone.
- **Inspectable reasoning**: enabling instrumentation of models and data relationships.
- **Profile-less behavior synthesis**: inferring runtime behavior directly from code and static analysis.
- **Profile generalization**: extrapolating execution traces to unseen inputs.
- **Input-specific optimization**: using synthesized behavior to specialize compilation decisions.
- **LLM-guided program synthesis**: generating candidate programs, rules, or cost functions from structured prompts.
- **Evolutionary search over symbolic candidates**: using downstream evaluation to refine synthesized mechanisms.
- **Objective-function discovery**: synthesizing the scoring rule itself rather than only the solution policy.
- **Behavioral program inference**: treating social routines as executable scripts.
- **Probabilistic inference over program spaces**: reasoning under uncertainty across many candidate symbolic models.
- **Temporal logic trees (TLTs)**: structured logical compositions for safety and liveness requirements.
- **Method-agnostic verification specifications**: keeping specifications separate from reachability solvers.
- **Backend comparison**: evaluating multiple numerical implementations against the same symbolic specification.
- **Specification reusability**: reusing one logical model across different verification techniques.
- **Constraint-guided specification learning**: shaping learned formal models with user-specified structural constraints.
- **MaxSAT-based synthesis**: turning constrained symbolic learning into an optimization problem.
- **Minimality bias**: preferring concise formulas or programs when multiple explanations fit the data.
- **Noise-robust logic program learning**: recovering recursive symbolic structure despite corrupted examples.
- **MDL-based induction**: using compression as a principled objective for symbolic learning.
- **Visual program induction**: recovering symbolic structure from images by synthesizing programs over object relations.
- **Human-editable concept representations**: keeping learned concepts inspectable and revisable.
- **Compositional visual reasoning**: representing image understanding as structured relations among entities.
- **Combinatoriality in symbol systems**: explaining how a small set of reusable parts can generate a much larger space of forms.
- **Representational efficiency**: favoring compressed symbol systems that encode structure economically.
- **Library learning**: discovering reusable abstractions that improve compression and generalization.
- **Writing-system structure discovery**: recovering latent organization in logographic scripts.

The Cadmus result adds an important nuance: symbolic synthesis is not only valuable as a remedy for model collapse or self-training pathologies. It is also a methodology for **small-scale, controlled science**. When the task is well-defined and the data-generating process is explicit, symbolic systems can expose latent priors, distribution shifts, and algorithmic structure in ways that large models may obscure.

Phaedrus adds a complementary systems perspective. Its two modes — [[large language models]] for source-guided dynamic behavior synthesis and generative models for profile generalization — show that symbolic model synthesis can operate in the space between exact program semantics and statistical trace prediction. In practice, this means the synthesized model need not be a complete formal proof or an exact simulation; it can be a compact behavior predictor that is still useful for optimization and analysis.

The steganography cost-function paper shows a related but distinct use of the same mindset: instead of synthesizing a policy or a predictor, the system synthesizes a cost function. That shifts symbolic model synthesis one level deeper, toward discovering the mechanism that shapes the search or optimization landscape itself. The result is a two-stage loop: first generate candidate symbolic mechanisms, then score them by downstream effectiveness and iterate. This makes symbolic model synthesis relevant not only to reasoning and control, but also to the design of objectives and inductive biases.

ROTE extends the same logic to human behavior modeling. By modeling others' minds as code, it suggests that compact symbolic descriptions can predict human behavior in everyday interactions and embodied tasks. This is a form of symbolic model synthesis because the target is a reusable, inspectable program that captures routine structure. The probabilistic layer does not replace the symbolic model; it makes the symbolic hypothesis space usable under uncertainty.

pyspect contributes a different but compatible abstraction: rather than synthesizing an algorithmic solution to a task, it synthesizes the *organizational structure* of verification around a logic specification. The paper shows how a temporal-logic tree can encode complex requirements independently of the numerical reachability backend, making it easier to compare methods, reuse specifications, and reduce the burden on domain experts. In symbolic terms, the important model is not the low-level numerical procedure alone, but the reusable formal scaffold that captures the intended behavior.

The constrained LTL paper adds a complementary point: symbolic model synthesis can be guided by **constraints on the artifact itself**, not just by input-output examples. This matters because many useful symbolic models are judged not only by correctness but by shape: they should be short, minimal, human-legible, or otherwise well-formed. Learning under constraints makes these preferences explicit and integrates them directly into the search procedure.

The MDL noisy-program paper reinforces the same point from the inductive logic programming side. If a symbolic model is chosen by compression, then the learner has a principled way to prefer programs that are both short and predictive, even when examples are noisy. In effect, MDL acts as a robustness prior that helps separate signal from corruption. This is especially relevant for recursive programs, where a small symbolic description can capture rich structure that would be hard to infer from a purely statistical view.

Pix2Code reinforces the same principle in a perception setting. Rather than asking a neural network to internalize visual abstractions implicitly, it synthesizes those abstractions as programs over object representations. That makes the learned concepts easier to verify, revise, and transfer across scenes. The key lesson is that symbolic model synthesis can be applied wherever the underlying task contains compositional structure, whether that structure appears in code, traces, behavior, specifications, images, or writing systems.

The Chinese-writing study extends this lesson to a cultural symbol system. It suggests that a symbolic synthesis framework can uncover the latent abstractions that make a writing system compressible and reusable. In that sense, symbolic model synthesis is also a model of cultural and cognitive abstraction: a way to infer how symbol systems organize themselves under pressures for efficiency and reuse.

## Relation to reasoning systems

Symbolic model synthesis is especially relevant to systems that must infer abstractions from limited evidence. In those settings, a good model is not just a predictor but a compact explanation that can be recombined and reused.

This makes the concept useful for:

- program induction,
- compositional reasoning,
- rule learning,
- abstraction discovery,
- ARC-like generalization tasks,
- experimental studies of program completion,
- compiler-assisted behavior prediction,
- objective-function synthesis,
- formal verification workflow synthesis,
- behavioral modeling,
- specification learning,
- constraint-guided search,
- noise-robust symbolic learning,
- visual concept learning,
- and comparisons between symbolic systems and large language models.

The Cadmus result is especially relevant here: it suggests that small models trained on explicit programs can serve as a controlled substrate for studying [[concepts/symbolic-reasoning]] and [[concepts/program-synthesis]] without the confounding effects of massive pretraining.

The Phaedrus result extends the same logic to dynamic software systems. Instead of synthesizing a puzzle-solving program, the system synthesizes likely runtime behavior from source and traces. That makes symbolic model synthesis useful not only for discovering latent algorithms, but also for predicting execution structure well enough to support profile-guided optimization, code layout decisions, and binary specialization.

The steganography cost-function paper extends the same logic again: the synthesized artifact is not a solver or a predictor, but a domain objective. That is important because many practical reasoning systems depend on the shape of their objective function as much as on the model class itself. When an LLM can help synthesize candidate objectives that are then validated by downstream performance, symbolic synthesis becomes a tool for discovering hidden design space in optimization problems.

ROTE adds a social-cognitive counterpart to this story. By modeling others' minds as code, it suggests that compact symbolic descriptions can predict human behavior in everyday interactions. This makes symbolic model synthesis relevant to human-AI collaboration, where the system must infer not just what the world is like, but what another agent is likely to do next.

pyspect adds a verification-oriented counterpart to this story. In safety-critical cyber-physical systems, the challenge is often not only to solve a problem, but to express the problem in a form that multiple methods can share. By using temporal logic trees as a method-agnostic scaffold, pyspect helps decouple the symbolic specification of a property from the numerical machinery used to check it. That separation is a hallmark of symbolic model synthesis: the meaningful model is the reusable abstraction layer itself.

The constrained LTL paper reinforces this point from a specification-learning angle. It shows that we can make the target symbolic model itself partially user-specified, giving the learner not only examples but also constraints about what the formula should look like. This is particularly relevant for formal methods, where concise and structurally meaningful specifications are often preferable to merely correct but unwieldy ones.

The MDL noisy-program paper strengthens the same point for inductive logic programming. It demonstrates that symbolic model synthesis can remain effective when the training data are imperfect, provided the learner is biased toward compactness. That makes the concept more realistic: many real datasets are noisy, and a synthesis framework that cannot tolerate noise will fail in practice. MDL gives symbolic learning a principled route to robustness without abandoning interpretability.

Pix2Code reinforces it from the visual side. By turning learned visual concepts into explicit lambda-calculus programs, it demonstrates that interpretability and generalization need not be tradeoffs. When concepts are represented as programs, users can inspect the structure, revise incorrect behavior, and transfer the same abstractions to novel object configurations.

The Chinese-writing paper reinforces it from the language-science side. If logographic systems can be explained as learned compressed libraries of reusable parts, then symbolic model synthesis is also a model of cultural and cognitive abstraction: a way to infer how symbol systems acquire structure.

## Practical interpretation

A symbolic model synthesis workflow typically involves:

- observing examples,
- searching over candidate programs, rules, or latent mechanisms,
- scoring candidates by simplicity and fit,
- selecting abstractions that explain multiple cases,
- refining the symbolic library as new structure is discovered.

In a more experimentally grounded setting, this workflow may also include:

- designing a constrained virtual machine or DSL,
- training small autoregressive models on true programs,
- measuring whether the model recovers the intended mechanism,
- checking whether hidden priors or out-of-distribution assumptions appear,
- and comparing behavior against a large language model baseline.

For systems like Phaedrus, the workflow may instead look like:

- extracting source-level and static compiler features,
- synthesizing likely dynamic call sequences,
- generalizing compressed execution profiles to unseen inputs,
- ranking hotspot functions by predicted runtime impact,
- and using those predictions to drive specialization without execution.

For the steganography cost-function work, the workflow shifts to:

- prompting an LLM to emit candidate cost-function programs,
- evaluating those candidates with a pretrained steganalysis model,
- retraining steganalysis models against the best candidates,
- and iterating until the strongest cost function is found.

For ROTE, the workflow becomes:

- observing a small number of actions or interactions,
- synthesizing candidate behavioral scripts,
- maintaining uncertainty over those scripts,
- and predicting future actions from sparse evidence.

For pyspect, the workflow is more like:

- writing a temporal logic specification once,
- compiling it into a temporal logic tree,
- plugging in different reachability backends,
- comparing verification outcomes across methods,
- and reusing the same logical specification across tasks and implementations.

For constrained LTL learning, the workflow adds an explicit specification layer:

- gather positive and negative traces,
- define constraints on the desired formula,
- encode the search in relational logic,
- reduce to MaxSAT,
- and recover an LTL formula that fits the traces while meeting the structural requirements.

For the MDL noisy-program approach, the workflow is closer to inductive logic programming:

- collect noisy examples,
- search for a compact logic program that explains them,
- include recursion when it improves explanatory power,
- and select the program that minimizes description length while preserving predictive performance.

For Pix2Code, the workflow becomes:

- retrieve object representations from images,
- synthesize relational concepts as programs,
- evaluate them on compositional visual benchmarks,
- and revise the learned program when human correction is needed.

For the Chinese-writing study, the workflow is:

- treat characters or components as compositional objects,
- use library learning to identify reusable substructures,
- apply program synthesis to explain how those parts combine,
- and study how compression pressures can favor simpler representational libraries.

That approach differs from standard LLM self-improvement because the learning target is not merely better next-token prediction, but a better underlying model of the world or system being studied. It also shows that symbolic synthesis can operate as an optimizer over objective design, over program structure, over behavioral scripts, over formal verification scaffolding, over constrained logical specifications, over noisy symbolic datasets, over visual concept representations, and over writing-system structure — not just over explanatory structure.

## Connected concepts

- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/neurosymbolic-integration]]
- [[concepts/arc-style-problem-solving]]
- [[concepts/self-training-dynamics]]
- [[concepts/distributional-learning]]
- [[concepts/controlled-experimentation]]
- [[concepts/inductive-reasoning]]
- [[concepts/compiler-optimization]]
- [[concepts/profile-guided-optimization]]
- [[concepts/dynamic-program-behavior]]
- [[concepts/generative-models]]
- [[concepts/large-language-models]]
- [[concepts/objective-function-design]]
- [[concepts/evolutionary-search]]
- [[concepts/reachability-analysis]]
- [[concepts/temporal-logic-trees]]
- [[concepts/verification-workflows]]
- [[concepts/cyber-physical-systems]]
- [[concepts/behavioral-modeling]]
- [[concepts/human-ai-collaboration]]
- [[concepts/probabilistic-program-inference]]
- [[concepts/temporal-logic-learning]]
- [[concepts/formal_specification_synthesis]]
- [[concepts/maxsat-based-synthesis]]
- [[concepts/constraint-guided-search]]
- [[concepts/minimality-in-synthesis]]
- [[concepts/noise-robust-learning]]
- [[concepts/mdl]]
- [[concepts/visual-concept-learning]]
- [[concepts/visual-program-induction]]
- [[concepts/compositional-visual-reasoning]]
- [[concepts/human-editable-models]]
- [[concepts/combinatoriality]]
- [[concepts/efficient-representation]]
- [[concepts/library-learning]]
- [[concepts/language-evolution]]
- [[concepts/writing-system-structure]]

## Source note

This concept page synthesizes ideas from [[summaries/symbolic-synthesis-limits-97402920]], [[summaries/autoregressive-synthesis-system-2d35cce9]], [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0237__phaedrus-predicting-dynamic-application-behavior-with-lightweight-generative-mod]], [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0248__defining-cost-function-of-steganography-with-large-language-models]], [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0336__pyspect-an-extensible-toolbox-for-automatic-construction-of-temporal-logic-trees]], [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0358__modeling-others-minds-as-code]], [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0622__constrained-ltl-specification-learning-from-examples]], [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0743__pix2code-learning-to-compose-neural-visual-concepts-as-programs]], [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0798__finding-structure-in-logographic-writing-with-library-learning]], and [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0963__learning-mdl-logic-programs-from-noisy-data]]. The first emphasizes symbolic model synthesis as a way to preserve grounding and avoid recursive self-training collapse; the second shows that small, inspectable program-synthesis systems can provide a strong experimental platform for studying mechanisms, priors, and compositional reasoning; the third shows that the same synthesis mindset can support dynamic behavior prediction and compiler optimization in real software systems; the fourth shows that LLM-guided synthesis can discover new symbolic cost functions and optimize them through downstream evaluation; the fifth shows that symbolic synthesis can also organize formal verification by separating temporal-logic specifications from reachability backends and enabling reusable temporal logic trees; the sixth shows that behavioral scripts can be synthesized and inferred as code-like models of other agents' minds; the seventh shows that symbolic synthesis can also learn formal specifications from examples while enforcing user-defined constraints through a MaxSAT-based pipeline; the eighth shows that visual concepts can also be synthesized as explicit relational programs, preserving interpretability and enabling human revision; the ninth shows that library learning and program synthesis can uncover combinatorial structure in Chinese writing and model how representational systems evolve toward efficiency; and the new MDL paper shows that logic programs can also be learned robustly from noisy data, including recursive programs, by explicitly trading off fit and description length.

See also: [[summaries/abstract-interpretation-synthesis-dcbb8a10]]

See also: [[summaries/analog-multi-antenna-transmitter-120939ae]]

See also: [[summaries/krasovskii-safety-control-e4fd42b8]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0226__k-inductive-and-interpolation-inspired-barrier-certificates-for-stochastic-dynam]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0259__characterizing-equivalence-of-logically-constrained-terms-via-existentially-cons]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0270__matching-markets-meet-llms-algorithmic-reasoning-with-ranked-preferences]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0303__vector-symbolic-algebras-for-the-abstraction-and-reasoning-corpus]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0336__pyspect-an-extensible-toolbox-for-automatic-construction-of-temporal-logic-trees]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0358__modeling-others-minds-as-code]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0446__llm-based-config-synthesis-requires-disambiguation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0468__structured-program-synthesis-using-llms-results-and-insights-from-the-iparc-chal]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0490__from-reasoning-to-generalization-knowledge-augmented-llms-for-arc-benchmark]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0523__anomalygen-an-automated-semantic-log-sequence-generation-framework-with-llm-for-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0534__the-uv-legacy-library-of-young-stars-as-essential-standards-ullyses-large-direct]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0578__procedural-synthesis-of-synthesizable-molecules]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0622__constrained-ltl-specification-learning-from-examples]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0743__pix2code-learning-to-compose-neural-visual-concepts-as-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0798__finding-structure-in-logographic-writing-with-library-learning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0886__smoothing-methods-for-automatic-differentiation-across-conditional-branches]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0919__pregeometry-formal-language-and-constructivist-foundations-of-physics]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0963__learning-mdl-logic-programs-from-noisy-data]]