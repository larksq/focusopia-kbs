---
sources: [summaries/gradient-descent-circuit-synthesis-714e9c41.md, summaries/hierarchical-planning-abstractions-0dbe7990.md, summaries/optiml-kernel-synthesis-740fd9aa.md, summaries/haskell-evariste-5e2a475f.md, summaries/invariant-guided-verification-fdebcf60.md, summaries/quantum-ground-state-discovery-3d11e4aa.md, summaries/game-based-chw-training-e08b8a5a.md, summaries/dual-consistency-graphics-synthesis-62b1a222.md]
brief: Synthesis where users iteratively inspect, correct, and refine programs.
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

# Interactive Program Synthesis

Interactive program synthesis is a [[concepts/program-synthesis]] approach in which users do not simply specify a task once and wait for a solution. Instead, they actively teach, inspect, refine, and correct the synthesized program over time. The goal is to make learned behavior **editable**, **interpretable**, and **recoverable from mistakes** through a human-in-the-loop interaction loop.

## Core idea

Traditional program synthesis searches for code that satisfies examples, constraints, or demonstrations. Interactive program synthesis adds a feedback channel so users can refine the result after synthesis begins. This is especially useful when the target behavior is ambiguous, underspecified, or difficult to capture in a single prompt.

The interaction loop can involve narrated demonstrations, direct edits, corrective examples, structured intermediate representations, static type context, or other forms of feedback that let people shape the program without needing to write all of it from scratch. In this way, synthesis becomes a collaborative process rather than a one-shot inference step.

A key modern extension is to ground synthesis in the program’s **static structure**. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0704__statically-contextualizing-large-language-models-with-typed-holes]], the system uses typed holes and a language server to expose the type and binding context around missing code, even when errors are present. That makes the prompt semantically richer and token-efficient, and it lets LLM completions be refined through dialog with the language server. This is an important interactive-synthesis pattern: the user is not the only source of feedback; the IDE and type system become part of the interaction loop.

A related pattern is to treat the synthesized artifact as something that can be inspected for structure even when there is no live correction loop. In [[summaries/quantum-ground-state-discovery-3d11e4aa]], an AI synthesis system discovers near-term quantum algorithms for molecular ground states and then analyzes which functions drive the efficiency gains. That shows how synthesis can support interpretability, auditing, and downstream refinement even in automated discovery settings.

The same broader idea appears in [[summaries/haskell-evariste-5e2a475f]], which argues for an **easy-hard-split** formal strategy: separate an easy surface layer from a harder core layer, then use that decomposition to improve both program analysis and synthesis. In functional programming, this kind of decomposition helps expose conceptual structure, making programs easier to explain, reuse, and correct. That perspective fits interactive synthesis well because editable programs are easier to revise when their structure is already decomposed into understandable parts.

A newer adjacent direction extends the same philosophy from editing to **learning abstractions for planning**. In [[summaries/hierarchical-planning-abstractions-0dbe7990]], TheoryCoder-2 learns reusable abstractions from experience and integrates them into a hierarchical planning loop. Although this work is more about agentic synthesis than direct user editing, it reinforces a key interactive-synthesis principle: the synthesized representation should stay legible enough that higher-level structure can be inspected, reused, and revised. Human feedback becomes more effective when the system is already organized around explicit abstractions.

The same design logic appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0308__program-synthesis-dialog-agents-for-interactive-decision-making]], where dialog planning for eligibility screening is reframed as a program synthesis problem. Instead of asking a model to reason purely in natural language, ProADA maps question selection and stopping decisions to code generation over structured gaps in user information. This is an important extension of interactive synthesis: the synthesized program is not just editable after the fact, but can directly govern **interactive decision-making** by deciding what to ask next, when to terminate, and how to avoid hallucinated reasoning. In that setting, the user’s responses provide the missing data that the program needs in order to advance the decision process.

Another adjacent synthesis direction is **synthesis with guided environments (SGE)**, which extends the interaction loop beyond the human user and into the environment itself. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0429__synthesis-with-guided-environments]], the synthesized system can issue programs that guide the environment’s actions, including on signals that are hidden from the system but visible to the environment. This is a formal version of interactive synthesis in which part of the missing information is supplied not by a human correction step, but by a cooperative or partially cooperative environment. The key shared principle is the same: synthesis becomes more powerful when the system can rely on an external agent to fill in structure it cannot directly observe.

A closely related design pattern appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0451__simstep-chain-of-abstractions-for-incremental-specification-and-debugging-of-ai-]]. SimStep introduces a **Chain-of-Abstractions** framework for programming-by-prompting that decomposes generation into intermediate, cognitively meaningful checkpoints. Instead of moving directly from prompt to final artifact, the system uses a sequence of structured representations — such as concept, scenario, learning-goal, and UI-interaction graphs — so users can inspect and revise the synthesis process incrementally. Its inverse-correction mechanism also surfaces model assumptions, making debugging possible without editing code. This strengthens the interactive-synthesis idea by showing how intermediate abstractions can make feedback more precise and more understandable for non-programmers.

Recent work on quantum circuit decompilation extends this same logic into scientific discovery. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0528__deqompile-quantum-circuit-decompilation-using-genetic-programming-for-explainabl]], DeQompile uses genetic programming, symbolic regression, and AST manipulation to reverse-engineer high-level Qiskit algorithms from low-level quantum assembly. Although the setting is different, the underlying principle is the same: the synthesized artifact should remain interpretable and editable, not just performant. This suggests that interactive synthesis is not limited to end-user coding interfaces; it also applies to domains like quantum architecture search, where users need a way to inspect, validate, and refine discovered structure.

The same principle appears outside pure code synthesis in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0605__logic-q-improving-deep-reinforcement-learning-based-quantitative-trading-via-pro]]. Logic-Q uses a **program sketch-based tuning** approach to improve deep reinforcement learning for quantitative trading. Rather than learning market-trading behavior end-to-end, it injects a lightweight, plug-and-play market-trend sketch that captures abstract expert knowledge and then adjusts the DRL policy post-hoc. This is interactive synthesis in a broader sense: the system stays editable because a symbolic sketch can be inserted, interpreted, and used to correct learned behavior. The paper shows that such structured feedback can significantly improve performance on trading tasks, especially when the base model struggles to recognize market regime changes.

A different but highly relevant direction is code migration and verified translation. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0671__nlp-guided-synthesis-transitioning-from-sequential-programs-to-distributed-progr]], ROOP uses a BERT-based NLP model to translate Python loop fragments into PySpark. Although this work is not interactive in the classic human-correction sense, it reinforces a key idea for the concept: synthesized programs become more useful when they are **checkable**, **editable**, and validated by built-in testing. The system translated 25 of 26 loop fragments in its evaluation set and used a functional-equivalence test to confirm that the translated code preserved behavior. That is important for interactive synthesis because feedback loops are more trustworthy when every refinement can be verified against the original intent.

The same static-context idea from typed holes also fits this concept strongly. LLM code completion is often brittle when it lacks local lexical clues, but a language-server-backed workflow can expose the relevant type context, binding environment, and project-wide definitions needed to complete a hole meaningfully. That makes the system more interactive in a different sense: instead of asking users to spell out every missing detail, the IDE can continuously supply structured context that narrows the search space and improves the quality of correction.

A newer related result extends interactive synthesis into scientific instrumentation and experimental design. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0869__synergizing-human-expertise-and-ai-efficiency-with-language-model-for-microscopy]], GPT-4 is used with microscope APIs to convert high-level experimental intentions into executable microscopy workflows. The paper shows that an LLM can help translate ideas into code, support basic microscopy image analysis, and assist with automation, while still struggling with deeper technical design. This is a strong example of interactive synthesis outside software engineering: the human expert supplies scientific intent, the model supplies code generation and operational assistance, and the instrument API becomes the execution target. It also highlights a key limitation of general-purpose LLMs — they are useful as a language interface, but domain-specific fine-tuning may be needed for more robust scientific workflow synthesis.

## Why it matters

Interactive program synthesis matters when:

- the target behavior is hard to define upfront,
- examples alone are not enough,
- users need to inspect why the system behaves a certain way,
- corrections must be understandable to non-programmers,
- static type or binding context can disambiguate missing code,
- and the learned representation must stay aligned with human intent.

This makes the approach attractive for systems that combine [[concepts/symbolic-reasoning]] with user-centered learning and [[concepts/human-in-the-loop-learning]]. It is also useful in domains where programs must remain reliable under correction, because users need a way to detect and repair failure modes rather than simply regenerate from scratch.

The TheoryCoder-2 result adds another important motivation: if a synthesis system can learn abstractions rather than only consume them, then it becomes easier to scale interaction to harder tasks. Users do not need to specify every useful concept in advance; instead, the system can propose higher-level structure and fold it into planning. That is a strong fit for [[concepts/hierarchical-planning]] and [[concepts/compositional-reasoning]], where progress depends on discovering reusable parts.

The dialog-agent paper adds a complementary motivation: interactive synthesis can improve not only static artifacts but also **conversational policies**. For eligibility tasks, the main challenge is not merely generating an answer; it is choosing the right next question from partial information. ProADA shows that program synthesis can make this process more precise by turning dialog planning into an executable policy over structured data. In that setting, synthesis helps manage the trade-off between accuracy and question count, which is central to both user experience and cost.

SGE adds a further motivation for partial observability settings. If the environment can see signals hidden from the system and is willing to follow guidance, then synthesis can recover behavior that would otherwise be impossible under standard visibility assumptions. This makes interaction useful not only for human correction, but also for distributed control, coordination, and delegated execution.

The SimStep paper adds one more motivation: when the user is a non-programmer working in a domain like education, interaction should expose **task-aligned abstractions** rather than raw code. That makes the artifact easier to inspect, and it gives the user a place to intervene that matches their mental model. In practice, this suggests that interactive synthesis works best when the interface itself helps translate between human intent and machine assumptions.

The typed-hole paper adds another motivation: good interactive synthesis can be powered by the language server and type checker, not only by examples or demonstrations. If the system can infer the hole’s static context, then it can propose completions that are semantically local even when they are lexically far away. That makes AI-assisted programming more robust and reduces the amount of prompt text needed to make progress.

The Haskell paper adds yet another angle: good documentation and good synthesis both benefit from conceptual clarity. If a program is organized by an easy-hard split, then both human explanation and machine-guided refinement become more tractable. That aligns with the broader view that useful abstractions emerge when complex tasks are broken into stable subparts.

Logic-Q contributes an important domain-specific lesson: in domains where learned policies are brittle, a small symbolic sketch can provide a controllable correction mechanism. In quantitative trading, the sketch acts like an editable policy prior for market regime awareness. This suggests that interactive synthesis is not only about overt user editing; it can also mean inserting structured expert knowledge into a learned system so the final behavior stays adjustable and safer under changing conditions.

DeQompile contributes a different but compatible lesson: even in technical domains with no direct human correction loop, making the output interpretable can enable later inspection and refinement. The same program structure that supports explanation also supports reverse engineering, validation, and cross-checking against benchmark behavior. That reinforces interactive synthesis as a general design principle for systems whose outputs must remain legible to experts.

The ROOP paper adds a practical code-migration lesson: synthesis becomes much more useful when the output can be checked automatically against the source behavior. Even without a live human correction loop, functional testing provides a form of interaction with the original specification, since the synthesized code must pass behavior-preserving validation before it can be trusted. That makes program translation a useful companion case for interactive synthesis, especially in settings where the user wants a translated artifact that can still be edited and verified.

The microscopy paper adds a scientific-workflow lesson: interactive synthesis can also bridge human expertise and machine execution in the lab. When experimental intent is transformed into microscope-control code, the synthesis system becomes a collaborator in scientific operations rather than just a coding assistant. That broadens the concept beyond software interfaces into [[concepts/scientific-workflow-automation]] and [[concepts/human-ai-collaboration]].

## Key characteristics

### Editable representations

The synthesized result is not a black box. It is a program that can be changed after learning, which supports debugging, refinement, and user trust.

### Bidirectional interaction

Users teach the system, and the system can also communicate its learned logic back through the same interaction channel.

### Interpretability

Because the behavior is encoded symbolically, users can inspect structure rather than infer everything from opaque outputs. Interpretability is especially valuable when synthesis is used for scientific or technical discovery, as in automated quantum algorithm design or microscopy workflow generation, where understanding the discovered structure can reveal why the solution works.

### Correction-oriented learning

The emphasis is not only on producing an initial program, but on enabling iterative improvement when the first hypothesis is incomplete or wrong.

### Abstraction-aware refinement

A strong interactive synthesis system does not just accept corrections at the surface level; it also learns the abstractions that make those corrections generalize. TheoryCoder-2 shows how reusable abstractions can emerge from experience and support more efficient hierarchical planning. SimStep extends this idea by using explicit intermediate graphs as checkpoints, showing that abstractions can be designed into the interaction loop itself rather than learned only implicitly.

### Static-context-aware completion

Typed-hole and language-server integration show that the interaction loop can include compiler-derived structure. Instead of prompting only from local text, the system can expose type signatures, bindings, and missing-definitions context so completions are more precise and less hallucinated. This makes the language server a first-class collaborator in interactive synthesis.

### Verification-aware synthesis

Recent work on [[concepts/round-trip-verification]] shows a related strengthening pattern: generated programs can be checked by executing them, reconstructing outputs, and comparing results back to the source. This helps penalize degenerate code and improve self-consistency. In interactive settings, that kind of execution-based feedback can make corrections more grounded and reduce drift between user intent and synthesized behavior.

Execution-based validation is also relevant when synthesized programs are deployed to demanding scientific settings, such as quantum circuits or microscope control systems, where benchmark results on hardware or instrument behavior can act as an external check on whether the discovered program truly meets the intended specification.

### Question-driven decision synthesis

The BeNYfits/ProADA result broadens interactive synthesis from program editing into question selection. The system must identify which missing facts matter, ask for them efficiently, and stop when enough evidence has been gathered. That makes the synthesized artifact behave like an interactive policy rather than a static program, connecting interactive synthesis to [[concepts/dialog-agents]] and [[concepts/structured-decision-making]].

### Guided-environment synthesis

SGE generalizes interaction beyond direct editing by letting a synthesized system guide another agent’s actions. This is especially relevant when the environment has access to hidden inputs or local context that the system cannot see. In such settings, the synthesis target is not merely a program that reacts to input, but a controller that can delegate parts of the behavior to a guided environment.

### Chain-of-abstractions debugging

SimStep adds a particularly important refinement: instead of relying only on final-output correction, the system introduces intermediate, semantically meaningful representations that users can revise step by step. This gives interactive synthesis a stronger debugging model, because errors can be localized to the concept, scenario, goal, or interaction layers rather than being hidden in the final program.

### Symbolic sketches as policy edits

Logic-Q shows that editable synthesis can also be used to steer learning systems that are not themselves obvious programs. A market-trend sketch acts as a symbolic control layer that can tune a DRL policy without retraining the whole agent from scratch. This pattern is useful when learned systems need to stay adaptable to regime changes while preserving a compact, human-readable handle for intervention.

### Reverse-engineering as synthesis

DeQompile shows that synthesis can also run in reverse: rather than generating low-level code from high-level intent, the system infers higher-level intent from low-level artifacts. This broadens interactive synthesis into domains where experts need to recover structure, explain results, or convert opaque representations into editable ones. In that sense, reverse-engineering and interactive correction are two sides of the same abstraction-preserving workflow.

### Scientific workflow translation

The microscopy paper demonstrates that natural-language scientific intent can be converted into executable instrument workflows. This is an important interactive-synthesis pattern for laboratory settings: the user supplies goals and constraints, the LLM produces code against an API, and the resulting workflow can be inspected, revised, and reused.

## In the source document

The concept appears in a collaborative physical-activity setting:

- the task domain is multiplayer soccer tactics,
- users provide narrated demonstrations,
- the system learns editable programs from those demonstrations,
- and users can refine the learned programs when they do not match intent.

The study suggests that this interface can make complex collaborative behavior easier to correct, while also revealing challenges in representing teammate intent and dynamic coordination.

A newer related result extends the same basic philosophy to educational simulation authoring. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0451__simstep-chain-of-abstractions-for-incremental-specification-and-debugging-of-ai-]], SimStep shows that intermediate abstractions can make programming-by-prompting more controllable for teachers, especially when the system surfaces its assumptions and lets users revise them without code. That is a strong example of interactive synthesis as **incremental specification and debugging** rather than one-shot generation.

A newer related result extends the same philosophy to eligibility screening and social-benefits decision making. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0308__program-synthesis-dialog-agents-for-interactive-decision-making]], the BeNYfits benchmark and ProADA agent show that program-synthesis-style control can substantially outperform a ReAct-style baseline while asking nearly the same number of questions. This demonstrates that interactive synthesis is not limited to editing code or learning from demonstrations; it can also structure the logic of a dialog agent so that the interaction itself becomes more reliable and less hallucinatory.

In that sense, the source document reinforces a core theme of this concept: the best synthesized representation is one that can keep changing in response to user input, whether the input arrives as corrections, demonstrations, answers to targeted questions, symbolic control signals, static type context, or verification results. The dialog agent is effectively a synthesis system that synthesizes a decision path on the fly.

A newer related result extends the same philosophy to scientific discovery. In [[summaries/quantum-ground-state-discovery-3d11e4aa]], the Hive platform uses large language models and distributed evolutionary search to discover efficient quantum heuristic algorithms for molecular ground states. Although the system is not interactive in the same user-editing sense, it still exemplifies a synthesis loop where the discovered artifact remains legible enough for interpretability study, resource comparison, and hardware benchmarking.

TheoryCoder-2 adds a complementary lesson: interactive or semi-interactive synthesis becomes more powerful when the system can actively infer reusable abstractions from experience. That means the user is not the only source of structure; the system itself can propose a hierarchy of concepts that makes future corrections easier. This shifts interactive program synthesis from simple patching toward **abstraction-guided collaboration**.

The typed-hole paper strengthens the same lesson in a more software-engineering-oriented way: if the environment can expose typed holes and the relevant binding context, then the system can synthesize code that is structurally aligned with the surrounding program. This suggests that IDE and compiler tooling are not just conveniences, but core ingredients of interactive synthesis.

The Haskell paper reinforces the same design lesson: synthesized or documented programs become easier to understand when the hard part is separated from the easy part. That suggests that effective interactive synthesis systems should expose decompositions that users can inspect, edit, and reason about. When the program structure reflects a clear abstraction boundary, corrections become less brittle and the system is easier to recover after mistakes.

SGE contributes one more source of structure: a system can sometimes rely on a guided environment to fill in hidden-state-dependent details. This broadens the idea of interaction from human feedback to formal delegation. The result is a synthesis paradigm that remains symbolic and specification-driven, but is no longer limited to what the synthesizer can directly observe.

Logic-Q contributes a practical cross-domain example of editable structure: a market-trend sketch acts as a compact symbolic guide that can be inserted into a learned policy to correct its blind spots. This is not classic code editing, but it is still interactive synthesis because the learned system is being shaped by a human-understandable intermediate representation that can be adjusted post hoc.

DeQompile adds a final source of structure: in scientific domains, reverse-engineering can serve the same role as user correction by making discovered programs inspectable and transferable. That means a synthesis system can be interactive even when the interaction is indirect, because the key requirement is not live editing alone, but the ability to move between low-level artifacts and higher-level meaning.

The ROOP paper adds another practical source of structure: even when the system is translating sequential code into distributed code rather than learning from direct corrections, built-in testing and equivalence checking create a correction loop around the synthesized artifact. That makes the result closer to an interactive workflow than a one-shot transformation, because the translated program can be revised, re-run, and validated against the original behavior.

The microscopy paper extends the source pattern into scientific operation: a human expert can describe a desired experimental workflow, and the LLM can synthesize executable microscope-control code and assist with image analysis. That positions interactive synthesis as a bridge between scientific intention and instrument action, where the program is not just a text artifact but a laboratory procedure.

## Broader pattern

Across these examples, interactive program synthesis is best understood as a family of methods where the synthesized artifact remains a program that can be:

- inspected,
- edited,
- re-executed,
- explained,
- reverse-engineered,
- and corrected against a task specification or visual target.

This makes it especially relevant for [[concepts/scientific-graphics]] and other domains where structure matters as much as output quality. When combined with [[concepts/self-consistency]] and [[concepts/round-trip-verification]], the approach can support both human-in-the-loop refinement and machine-driven validation.

The automated quantum algorithm discovery paper reinforces an adjacent lesson: synthesis systems become more useful when their outputs are not only performant but also decomposable into understandable parts. The Haskell paper strengthens that point by showing how a simple formal decomposition can improve both analysis and synthesis in a functional setting. Together, these results suggest that editability depends not just on interface design, but on the internal structure of the synthesized program itself.

TheoryCoder-2 extends this pattern into planning agents: if abstractions can be learned, then the system can reorganize its own internal representation to support more efficient reasoning. That makes abstraction learning a natural companion to interactive synthesis, because both aim to preserve human intelligibility while improving machine competence.

The dialog-agent benchmark adds another dimension: interactive synthesis can also be used to learn when to ask, when to stop, and how to transform partial user-provided facts into a reliable decision. This makes the concept relevant not only to code editing, but also to [[concepts/llm-agents]] that must act under uncertainty while remaining corrigible.

SimStep shows a particularly important extension of this broader pattern: the interaction loop can be structured around explicit intermediate abstractions, not just final edits. That means the system can support progressive specification, interpretability, and debugging at a level that matches the user’s task model. In practical terms, this is a strong design principle for any synthesis interface aimed at non-programmers.

The typed-hole paper shows that the same logic applies directly to developer tools. A language server can provide the structured context necessary for filling holes in a way that is closer to the programmer’s intent than a purely token-based model would be. That suggests interactive synthesis should increasingly be understood as a collaboration between the model, the IDE, and the type system.

Logic-Q shows that the same principle can apply to learned decision systems: when an opaque policy is augmented with a symbolic sketch, users gain a meaningful way to steer behavior without rebuilding the whole model. That expands interactive synthesis beyond classical code and into structured policy correction.

SGE expands the broader pattern even further by showing that interaction can happen through a guided environment rather than direct human correction. That perspective connects interactive synthesis to distributed systems, partial visibility, and cooperative control, while preserving the central goal of generating structured behavior that satisfies a specification.

DeQompile extends the same pattern into scientific reverse engineering: when outputs are hard to interpret, synthesis must be coupled to decompilation so that the resulting artifact can be audited, generalized, and improved. That suggests a useful general rule: interaction is not only about input from users, but also about making the synthesized object legible enough for expert review.

ROOP contributes the practical code-migration version of the same rule: if the output is translated code, then testing and equivalence checking provide the verification channel that keeps the translation editable and trustworthy. In other words, interaction can include automated validation as well as human feedback.

The microscopy paper adds a lab automation version of the same rule: when the target output is an experimental workflow, the synthesis system should generate code that can be inspected, executed, and adapted by scientific users. That broadens interactive synthesis into real-world scientific operations where correctness and flexibility both matter.

## Related concepts

- [[concepts/program-synthesis]]
- [[concepts/interpretable-models]]
- [[concepts/human-in-the-loop-learning]]
- [[concepts/collaborative-activity-modeling]]
- [[concepts/symbolic-reasoning]]
- [[concepts/narrated-demonstrations]]
- [[concepts/self-consistency]]
- [[concepts/round-trip-verification]]
- [[concepts/scientific-graphics]]
- [[concepts/tikz]]
- [[concepts/compositional-reasoning]]
- [[concepts/easy-hard-split]]
- [[concepts/abstraction-learning]]
- [[concepts/hierarchical-planning]]
- [[concepts/theory-based-rl]]
- [[concepts/llm-agents]]
- [[concepts/dialog-agents]]
- [[concepts/structured-decision-making]]
- [[concepts/partial-visibility]]
- [[concepts/distributed-systems]]
- [[concepts/guided-environments]]
- [[concepts/quantum-architecture-search]]
- [[concepts/explainable-ai]]
- [[concepts/reinforcement-learning]]
- [[concepts/hybrid-symbolic-neural-systems]]
- [[concepts/human-in-the-loop-ai]]
- [[concepts/quantitative-trading]]
- [[concepts/program-sketching]]
- [[concepts/logic-guided-learning]]
- [[concepts/code-translation]]
- [[concepts/static-context]]
- [[concepts/language-servers]]
- [[concepts/typed-holes]]
- [[concepts/llm-code-completion]]
- [[concepts/ide-integration]]
- [[concepts/scientific-workflow-automation]]
- [[concepts/human-ai-collaboration]]

## Summary

Interactive program synthesis is a style of learning where synthesis continues through user inspection, correction, verification, static context, and sometimes reverse engineering. Its strength is not just in finding a program, but in helping people shape that program into something they can understand, trust, and adapt.

See also: [[summaries/game-based-chw-training-e08b8a5a]], [[summaries/quantum-ground-state-discovery-3d11e4aa]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0121__tensor-network-structure-search-with-program-synthesis]]

See also: [[summaries/invariant-guided-verification-fdebcf60]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0165__bridge-building-representations-in-domain-guided-program-synthesis]]

See also: [[summaries/haskell-evariste-5e2a475f]]

See also: [[summaries/optiml-kernel-synthesis-740fd9aa]]

See also: [[summaries/hierarchical-planning-abstractions-0dbe7990]]

See also: [[summaries/gradient-descent-circuit-synthesis-714e9c41]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0264__multicalibration-for-llm-based-code-generation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0275__the-homological-brain-parity-principle-and-amortized-inference]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0286__searching-latent-program-spaces]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0297__part-x-mllm-part-aware-3d-multimodal-large-language-model]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0308__program-synthesis-dialog-agents-for-interactive-decision-making]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0330__proof2silicon-prompt-repair-for-verified-code-and-hardware-generation-via-reinfo]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0363__v-gamegym-visual-game-generation-for-code-large-language-models]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0407__synthesiz3-this-an-smt-based-approach-for-synthesis-with-uncomputable-symbols]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0418__channel-wise-mlps-improve-the-generalization-of-recurrent-convolutional-networks]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0429__synthesis-with-guided-environments]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0451__simstep-chain-of-abstractions-for-incremental-specification-and-debugging-of-ai-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0462__rlsf-fine-tuning-llms-via-symbolic-feedback]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0473__classinvgen-class-invariant-synthesis-using-large-language-models]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0528__deqompile-quantum-circuit-decompilation-using-genetic-programming-for-explainabl]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0550__benchmarking-generative-models-on-computational-thinking-tests-in-elementary-vis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0561__machine-learning-meets-algebraic-combinatorics-a-suite-of-datasets-capturing-res]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0572__gpiot-tailoring-small-language-models-for-iot-program-synthesis-and-development]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0605__logic-q-improving-deep-reinforcement-learning-based-quantitative-trading-via-pro]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0638__combining-induction-and-transduction-for-abstract-reasoning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0649__show-don-t-tell-learning-reward-machines-from-demonstrations-for-reinforcement-l]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0671__nlp-guided-synthesis-transitioning-from-sequential-programs-to-distributed-progr]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0704__statically-contextualizing-large-language-models-with-typed-holes]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0737__amortizing-pragmatic-program-synthesis-with-rankings]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0770__verified-code-transpilation-with-llms]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0803__large-language-models-for-in-context-student-modeling-synthesizing-student-s-beh]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0847__critic-large-language-models-can-self-correct-with-tool-interactive-critiquing]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0869__synergizing-human-expertise-and-ai-efficiency-with-language-model-for-microscopy]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0913__programming-by-demonstration-for-long-horizon-robot-tasks]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__1001__imageeye-batch-image-processing-using-program-synthesis]]