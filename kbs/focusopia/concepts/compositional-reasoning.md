---
sources: [summaries/asp-formula-synthesis-9d7fb6bf.md, summaries/stl-penalty-planning-ca91613b.md, summaries/temporal-spec-mining-d37c8602.md, summaries/visual-set-synthesizer-198b0576.md]
brief: Reasoning by composing simpler operations into structured solutions.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# Compositional Reasoning

Compositional reasoning is the ability to solve a problem by breaking it into smaller parts and combining simpler operations into a structured whole. Rather than making a single monolithic judgment, a system carries forward intermediate state through a sequence of steps such as selecting, filtering, comparing, counting, transforming, aggregating, enumerating candidates under constraints, or assembling logical proof obligations.

This concept is central to tasks where the answer depends on multiple relations or operations rather than direct pattern recognition. It is especially important in [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], [[concepts/arc-style-reasoning]], and [[concepts/arc-agi]], where the system must build and execute an internal structure that reflects the logic of the task.

A recurring theme in recent work is that compositional ability is not only about decomposing a task into subgoals; it is also about discovering reusable abstractions that make the structure of the task more explicit. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0867__learning-logic-programs-by-discovering-higher-order-abstractions]] introduces the higher-order refactoring problem, where a logic program is compressed by discovering abstractions such as map, filter, and fold. Its system, Stevie, frames this as a constraint optimisation problem and shows that learned abstractions can improve predictive accuracy and reduce learning time. This adds an important dimension to compositional reasoning: the system may not just execute a known composition, but also discover the composition itself.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0900__transduce-learning-transduction-grammars-for-string-transformation]] reinforces this point from a string-synthesis angle. Transduce learns abstract transduction grammars for string transformation and shows that positional transformations can be inferred from one or two positive examples without a strong hand-crafted inductive bias. In other words, compositional reasoning can emerge from grammar discovery: instead of choosing from a fixed operator set, the system learns a structured representation that makes useful transformations expressible and generalizable.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0922__a-neurodiversity-inspired-solver-for-the-abstraction-reasoning-corpus-arc-using-]] adds an ARC-specific example of the same idea. It proposes a solver that combines visual imagery-inspired representations of core knowledge with tree-search-based program synthesis. The system is framed as neurodiversity-inspired because it treats mental imagery-style representations as a computational resource for flexible reasoning about objects, transformations, and interactions. This strengthens the case that compositional reasoning is not only symbolic in a narrow sense: it can also operate over visually grounded representations that are then composed by search into novel strategies. The reported 4th-place finish on the 2022 global ARCathon private test set underscores that this hybrid approach can be competitive on hard abstraction tasks.

## Why it matters

Many difficult reasoning problems are compositional by nature. A question or task may require:

- identifying a set of objects,
- restricting attention to a subset,
- comparing attributes across elements,
- applying a transformation in the right order,
- proving or checking a property,
- and producing an aggregate or verified result.

Neural models often struggle when these operations must be applied sequentially, because the solution depends on preserving intermediate structure. Compositional reasoning addresses this by making the reasoning path explicit, reusable, and easier to verify.

This is especially visible in domains where the model must not only produce the next step, but also maintain a latent program, proof, or abstraction that can be reused across examples. In those settings, success depends less on surface pattern matching and more on constructing a coherent chain of operations.

A related theme in recent program-synthesis work is that explicit decomposition is helpful, but not always the whole story. The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0548__shedding-light-in-task-decomposition-in-program-synthesis-the-driving-force-of-t]] compares ExeDec, which uses an explicit subgoal-based decomposition strategy, with REGISM, which removes decomposition guidance and instead relies on iterative execution-driven synthesis. ExeDec shows clear gains on length generalization and concept-composition tasks, suggesting that decomposition can materially improve compositional performance. At the same time, REGISM often matches or exceeds ExeDec and its solutions are sometimes closer to ground-truth decompositions, which suggests that repeated execution-guided refinement can itself drive strong compositional behavior even without explicit subgoals. This sharpens the concept: compositional reasoning may arise either from explicit task decomposition or from iterative synthesis loops that recover the right structure through feedback.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0856__program-machine-policy-addressing-long-horizon-tasks-by-integrating-program-synt]] extends this idea into long-horizon control. Its Program Machine Policy (POMP) first retrieves a set of effective, diverse, and compatible programs, then uses them as modes in a state machine and learns transitions among those modes. This is a direct compositional strategy: instead of one monolithic policy, the system assembles behavior from reusable program units and a learned control layer that switches between them. The result is a policy that can capture repetitive behavior, generalize inductively to longer horizons, and remain interpretable in a way that deep RL alone often cannot.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0713__e-code-mastering-efficient-code-generation-through-pretrained-models-and-expert-]] extends this idea into performance-oriented code generation. E-code is a program-synthesis language model for competitive code efficiency optimization, and its Expert Encoder Group uses multiple specialized encoders to extract features from different input types. That design reflects a compositional view of the problem: instead of treating efficiency optimization as a single undifferentiated mapping, the model separates input handling into specialized parts and then combines their representations. In that sense, the paper shows how architectural composition can support harder reasoning about code performance, not just about functional correctness.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0757__modular-synthesis-of-efficient-quantum-uncomputation]] adds an important quantum-programming example. It shows that compositional reasoning is not limited to search over visible subgoals or logical rules: it can also appear as modular synthesis over richer intermediate representations. In quantum programming, uncomputation must be synthesized correctly and efficiently, but primitive circuit-level methods are too limited for expressive languages that describe recursive families of circuits and use adjoints. The paper's IR and modular algorithms demonstrate that when the problem is expressed at the right level of abstraction, composition can be automated over structures like uncomputation and adjoints rather than only over flat circuit fragments. This makes the connection between compositional reasoning and [[concepts/program-abstraction]] especially clear: the better the intermediate structure, the more powerful the synthesis loop.

The proceedings volume [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0812__proceedings-18th-international-workshop-on-logical-and-semantic-frameworks-with-]] reinforces the same perspective from the logic and formal-methods side. Its LSFA and HCVS workshops emphasize proof theory, type theory, rewriting, formal semantics, Horn clauses, verification, and synthesis. Those areas matter because they provide the symbolic scaffolding that makes composition tractable: proof steps can be chained, specifications can be decomposed into deductions, and Horn-clause reasoning can break synthesis and verification into reusable logical fragments. This connects compositional reasoning not only to program synthesis in the narrow sense, but also to the broader ecosystem of [[concepts/formal-methods]], [[concepts/horn-clauses]], [[concepts/proof-theory]], and [[concepts/type-theory]].

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0702__proceedings-of-the-2024-minikanren-and-relational-programming-workshop]] adds a direct relational-programming perspective. miniKanren and related systems treat computation as relations, which can be run forward or backward. This makes compositional reasoning especially natural: interpreters, type inferencers, theorem provers, abstract interpreters, and CAD tools can all be expressed as relational compositions that support search and synthesis. The workshop's emphasis on writing programs as relations highlights a different route to compositional power: rather than only decomposing a task into explicit subgoals, one can encode the structure of the task so that backward execution and constraint solving recover valid compositions automatically.

The ARC paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0922__a-neurodiversity-inspired-solver-for-the-abstraction-reasoning-corpus-arc-using-]] provides an especially vivid illustration of how compositional reasoning can blend symbolic search with perceptual grounding. Instead of treating core knowledge as only a set of abstract rules, it uses imagery-inspired representations to support reasoning about object permanence, spatial transformation, and interaction. The tree-search synthesis component then composes those primitives into novel solution strategies. This is important because it suggests that the space of usable building blocks for composition may include both explicit symbolic operators and perceptual representations that are themselves structured enough to be searched over.

## How it shows up in different systems

Compositional reasoning appears in several related settings:

- **Program synthesis**: a system searches over structured programs or DSL expressions that compose primitive operations.
- **Symbolic reasoning**: inference is performed by chaining logical operations, constraints, or deductions.
- **ARC-style problem solving**: solutions often require discovering reusable abstractions and applying them in the correct sequence.
- **Formal verification and invariant inference**: candidate properties are assembled from logical components and checked against examples or system transitions.
- **Test-time adaptation**: systems may try to recover missing structure by nudging a pretrained model toward the right intermediate steps.
- **Conversational code generation for robots**: a model must translate natural-language instructions into executable sequences, and ideally into reusable abstractions.
- **Realizability-based program extraction**: propositions are treated as specifications, and a proof-oriented translation produces computational realizers that witness them.
- **Epistemic model checking and protocol synthesis**: knowledge-based specifications are checked and synthesized to exploit what agents know in distributed protocols.
- **Relational programming**: systems such as miniKanren treat programs as relations that can often be run backward, enabling synthesis, search, and bidirectional reasoning.
- **Code-efficiency optimization**: systems like E-code use specialized encoders and synthesis-oriented architectures to compose features that matter for performance-aware generation.
- **Quantum programming**: modular intermediate representations can support synthesis of uncomputation and adjoints at a higher level than primitive circuits.
- **Proof and deduction systems**: logical frameworks and Horn-clause methods compose inference steps into larger verification and synthesis workflows.
- **Long-horizon reinforcement learning**: policies can be built from reusable program modes and learned switching behavior, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0856__program-machine-policy-addressing-long-horizon-tasks-by-integrating-program-synt]].
- **Abstraction discovery in logic learning**: higher-order refactoring can compress a logic program by discovering reusable operators such as map, filter, and fold, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0867__learning-logic-programs-by-discovering-higher-order-abstractions]].
- **String transformation synthesis**: systems such as Transduce learn abstract transduction grammars that capture positional edits from few examples, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0900__transduce-learning-transduction-grammars-for-string-transformation]].
- **Visually grounded ARC solving**: imagery-style representations can be composed by tree search to produce flexible new reasoning strategies, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0922__a-neurodiversity-inspired-solver-for-the-abstraction-reasoning-corpus-arc-using-]].

The document [[summaries/visual-set-synthesizer-198b0576]] is a direct example of this idea in visual question answering. It argues that questions like “Which soda has the least sugar?” require set-based operations that are better handled by generating and executing a symbolic program than by direct end-to-end prediction.

The document [[summaries/asp-formula-synthesis-9d7fb6bf]] extends the same principle into invariant inference. It shows how first-order formula synthesis can be organized as an ASP search problem, where the search space is partitioned into smaller chunks using orthogonal slices. This is a compositional strategy at the level of search itself: instead of trying to solve the whole synthesis problem at once, the system decomposes the candidate space and enables incremental pruning. That makes the overall inference pipeline more scalable and easier to combine with other frameworks.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0372__out-of-distribution-generalization-in-the-arc-agi-domain-comparing-execution-gui]] adds an important ARC-AGI perspective: in a controlled compositional generalization experiment, execution-guided neural program synthesis outperforms reference algorithms in its ability to compose novel solutions. The same paper suggests that test-time fine-tuning mainly helps by eliciting in-distribution knowledge that the model already has but fails to use directly. This sharpens the distinction between systems that merely recover familiar patterns and systems that truly compose new solutions.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0383__towards-no-code-programming-of-cobots-experiments-with-code-synthesis-by-large-c]] shows the same pattern in a robotics setting. In that work, large language models are asked to synthesize cobot programs from natural-language instructions for a simulated assembly task. The models handle first-order code well, meaning direct instruction sequences, but struggle with higher-order code such as functions or loops. This is a useful reminder that compositional reasoning is not only about chaining steps; it also involves learning reusable abstractions that can compress and generalize those steps across repeated structure.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0471__syntactic-effectful-realizability-in-higher-order-logic]] broadens the concept further by showing how compositional reasoning can live inside logic itself. That paper introduces [[concepts/effhol]], a framework that extends syntactic realizability to higher-order logic while supporting effects through monads. It translates intuitionistic HOL into an effectful target logic so that computable realizers can still be extracted constructively. This matters conceptually because it shows that compositional reasoning is not limited to search over programs or symbolic rules: it also includes the structured composition of proofs, specifications, and realizers. In that setting, higher-kinded polymorphism and monadic structure become the mechanisms for composing effectful reasoning steps.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0504__model-checking-and-synthesis-for-optimal-use-of-knowledge-in-consensus-protocols]] shows compositional reasoning in a distributed-systems setting. It applies epistemic model checking to consensus protocols, using knowledge-based abstractions to automatically analyze when protocols are optimal and to synthesize improved ones. This is another example of structured reasoning where the system must compose local knowledge, communication assumptions, and failure models into a verified protocol design. The key point is that compositional reasoning is not only about programs and puzzles; it also applies to protocol synthesis, where the structure of knowledge itself becomes the object being composed.

The new workshop proceedings [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0702__proceedings-of-the-2024-minikanren-and-relational-programming-workshop]] add a direct relational-programming perspective. miniKanren and related systems treat computation as relations, which can be run forward or backward. This makes compositional reasoning especially natural: interpreters, type inferencers, theorem provers, abstract interpreters, and CAD tools can all be expressed as relational compositions that support search and synthesis. The workshop's emphasis on writing programs as relations highlights a different route to compositional power: rather than only decomposing a task into explicit subgoals, one can encode the structure of the task so that backward execution and constraint solving recover valid compositions automatically.

## Relation to symbolic and learned systems

Compositional reasoning often sits at the interface of symbolic and learned methods. Purely neural systems may infer patterns well, but struggle to maintain explicit intermediate state. Symbolic systems can represent structure cleanly, but may need better search control, abstraction discovery, or guidance from learned components.

This is why compositional reasoning is closely related to:

- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/dsl-growth]]
- [[concepts/abstraction-learning]]
- [[concepts/visual-reasoning]]
- [[concepts/arc-style-reasoning]]
- [[concepts/search-space-partitioning]]
- [[concepts/invariant-inference]]
- [[concepts/formal-verification]]
- [[concepts/test-time-fine-tuning]]
- [[concepts/execution-guidance]]
- [[concepts/llm-reasoning]]
- [[concepts/robot-programming]]
- [[concepts/conversational-programming]]
- [[concepts/realizability]]
- [[concepts/higher-order-logic]]
- [[concepts/monads]]
- [[concepts/effectful-programming]]
- [[concepts/epistemic-reasoning]]
- [[concepts/model-checking]]
- [[concepts/consensus-protocols]]
- [[concepts/byzantine-agreement]]
- [[concepts/relational-programming]]
- [[concepts/minikanren]]
- [[concepts/backward-chaining]]
- [[concepts/program-synthesis-for-code-efficiency]]
- [[concepts/expert-encoders]]
- [[concepts/program-abstraction]]
- [[concepts/quantum-programming]]
- [[concepts/uncomputation]]
- [[concepts/formal-methods]]
- [[concepts/horn-clauses]]
- [[concepts/proof-theory]]
- [[concepts/type-theory]]
- [[concepts/rewriting-theory]]
- [[concepts/long-horizon-reinforcement-learning]]
- [[concepts/interpretable-policies]]
- [[concepts/grammar-induction]]
- [[concepts/transduction-grammars]]
- [[concepts/visual-imagery]]
- [[concepts/core-knowledge]]

## Key characteristics

Compositional reasoning typically involves:

- **Decomposition** — splitting a task into subproblems.
- **Structured intermediate state** — preserving partial results.
- **Operator composition** — combining steps like filter, compare, transform, and aggregate.
- **Proof composition** — assembling logical steps into a constructive argument.
- **Search control** — narrowing the space of possibilities through pruning or partitioning.
- **Generalization** — reusing known operations in novel combinations.
- **Interpretability** — exposing the reasoning path more clearly than black-box inference.
- **Abstraction formation** — compressing repeated patterns into functions, loops, proof terms, or reusable rules.
- **Effect handling** — representing stateful or control-flow-dependent computation in a structured way, often via monads.
- **Knowledge composition** — combining what different agents know, under communication and failure assumptions, into a protocol that can be checked or synthesized.
- **Execution-guided refinement** — using repeated evaluation to steer synthesis toward a correct compositional structure, even when no explicit decomposition is supplied.
- **Bidirectional execution** — encoding relationships so they can be queried forward or backward, as in relational programming.
- **Specialized feature composition** — using expert encoders or modular submodels to represent different input types before combining them into a task solution.
- **Representation lifting** — moving from primitive circuits to richer IRs so synthesis can operate on more expressive structure.
- **Logic composition** — chaining proofs, deductions, and Horn-clause derivations into larger verification and synthesis workflows.
- **Mode composition in control** — representing behavior as a set of reusable programs or skills and learning transitions among them, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0856__program-machine-policy-addressing-long-horizon-tasks-by-integrating-program-synt]].
- **Higher-order abstraction discovery** — refactoring a learned or induced program into reusable operators such as map, filter, and fold, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0867__learning-logic-programs-by-discovering-higher-order-abstractions]].
- **Grammar discovery for transformation** — learning a compact transduction grammar that makes repeated string edits expressible and reusable, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0900__transduce-learning-transduction-grammars-for-string-transformation]].
- **Imagery-grounded composition** — using visual representations as the substrate for flexible tree-search synthesis, as in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0922__a-neurodiversity-inspired-solver-for-the-abstraction-reasoning-corpus-arc-using-]].

In synthesis settings, compositional reasoning may also include enumerating candidates in structured slices, which makes it possible to prune incrementally and accelerate downstream inference. In robot-programming settings, it includes learning when a sequence of instructions should be turned into a higher-order program rather than a one-off script. In logic-based settings, it includes translating propositions into realizers while preserving constructive soundness. In protocol analysis, it includes reasoning about which information must be available, when it becomes available, and how that knowledge can be exploited to achieve optimal coordination. In code-efficiency optimization, it can mean using specialized encoders to separate concerns across input modalities so that the final generation model can reason more effectively about performance. In quantum programming, it can mean using modular IRs and synthesis routines to represent and automate operations like uncomputation that are awkward or impossible to manage at the raw circuit level. In long-horizon RL, it can mean assembling a policy from reusable program modes plus a transition structure that supports repetition and extension across time. In abstraction-learning settings, it can mean compressing a logic program by inferring higher-order operators that transfer across domains. In string-transformation learning, it can mean inferring a grammar that captures positional edits from very few examples and then reusing that grammar on new instances. In ARC-style visual reasoning, it can mean grounding the reasoning search in perceptual representations rather than pure symbols.

## Takeaway

Compositional reasoning is a foundation for solving hard tasks that require ordered, multi-step logic. The visual set program synthesizer paper shows how this principle can be applied to visual tasks by turning perception problems into executable symbolic programs. The invariant-inference paper shows the same principle at the search level: partitioning the synthesis space into manageable pieces can make first-order formula generation and verification substantially more effective. The ARC-AGI comparison adds a newer lesson: when tasks truly require novel compositions, execution-guided synthesis can outperform test-time fine-tuning, which may mostly recover latent in-distribution knowledge rather than build new abstractions. The cobot-programming paper extends this theme into robotics, showing that LLMs can produce procedural instruction sequences but still struggle when the task demands higher-order reusable structure such as loops and functions. Finally, EffHOL shows that compositional reasoning can be lifted into proof theory itself, where monadic effects and higher-order logic jointly support the extraction of computable realizers from specifications. The consensus-protocol paper adds a distributed-systems example: epistemic model checking can compose knowledge, failure assumptions, and protocol structure to automatically find and synthesize optimal communication strategies. The miniKanren workshop proceedings further reinforce this view from the relational-programming side, showing that composition can also be encoded declaratively so that backward execution and constraint solving discover valid solutions. The ExeDec/REGISM comparison suggests that explicit decomposition is powerful, but that iterative execution-driven synthesis can also serve as a strong compositional engine, sometimes recovering the right structure even without hand-supplied subgoals. POMP adds a complementary control perspective: long-horizon policies can be built from synthesized program modes and learned transitions, showing that composition is not just a reasoning strategy but also a policy-organization strategy for sequential decision making. E-code adds another complementary lesson from code efficiency optimization: compositional structure can also live in model architecture itself, where expert encoders separate and recombine input-specific signals to improve synthesis performance. The quantum uncomputation paper extends the theme into quantum programming, showing that choosing a modular IR can make it possible to synthesize operations over expressive program structure rather than only over primitive circuits. The LSFA/HCVS proceedings reinforce the same overall lesson from the formal-methods tradition: proof theory, type theory, rewriting, and Horn-clause reasoning supply the abstractions that make compositional verification and synthesis possible. The higher-order refactoring paper adds a particularly important refinement: compositional reasoning can also be learned as abstraction discovery, where a system compresses logic programs by inferring reusable higher-order operators that transfer across tasks and speed up learning. Transduce shows the same lesson in string synthesis: grammar induction can replace a fixed inductive bias with a learned compositional basis that supports efficient generalization from only a few examples. The ARC imagery-and-synthesis paper broadens the picture further by showing that compositional reasoning can be grounded in visual imagery-like representations, with tree search composing those representations into new strategies for hard abstraction tasks.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0141__synthesizing-interpretable-control-policies-through-large-language-model-guided-]]

See also: [[summaries/temporal-spec-mining-d37c8602]]

See also: [[summaries/stl-penalty-planning-ca91613b]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0251__bridging-psychometric-and-content-development-practices-with-ai-a-community-base]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0262__no-labels-no-problem-training-visual-reasoners-with-multimodal-verifiers]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0273__declarative-synthesis-and-multi-objective-optimization-of-stripboard-circuit-lay]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0295__cement2-temporal-hardware-transactions-for-high-level-and-efficient-fpga-program]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0328__hyperqb-a-bounded-model-checker-for-hyperproperties]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0372__out-of-distribution-generalization-in-the-arc-agi-domain-comparing-execution-gui]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0383__towards-no-code-programming-of-cobots-experiments-with-code-synthesis-by-large-c]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0416__implementation-of-a-quantum-linear-solver-for-the-vlasov-ampere-equation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0460__zero-disparity-distribution-synthesis-fast-exact-calculation-of-chi-squared-stat]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0471__syntactic-effectful-realizability-in-higher-order-logic]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0504__model-checking-and-synthesis-for-optimal-use-of-knowledge-in-consensus-protocols]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0548__shedding-light-in-task-decomposition-in-program-synthesis-the-driving-force-of-t]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0592__ma-rlhf-reinforcement-learning-from-human-feedback-with-macro-actions]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0625__mmfactory-a-universal-solution-search-engine-for-vision-language-tasks]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0636__guaranteed-bounds-on-posterior-distributions-of-discrete-probabilistic-programs-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0647__un-solvable-loop-analysis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0658__neuro-symbolic-learning-yielding-logical-constraints]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0702__proceedings-of-the-2024-minikanren-and-relational-programming-workshop]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0757__modular-synthesis-of-efficient-quantum-uncomputation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0790__bring-your-own-kg-self-supervised-program-synthesis-for-zero-shot-kgqa]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0801__from-batch-to-stream-automatic-generation-of-online-algorithms]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0812__proceedings-18th-international-workshop-on-logical-and-semantic-frameworks-with-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0867__learning-logic-programs-by-discovering-higher-order-abstractions]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0900__transduce-learning-transduction-grammars-for-string-transformation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0922__a-neurodiversity-inspired-solver-for-the-abstraction-reasoning-corpus-arc-using-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0999__knowledge-driven-robot-program-synthesis-from-human-vr-demonstrations]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-11:compositional-reasoning.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-11)

# Compositional Reasoning

Compositional reasoning is the practice of solving complex problems by assembling smaller parts, rules, representations, or sub-solutions into a larger coherent whole. It emphasizes decomposition, reuse, intermediate structure, and the coordination of local operations into global behavior.

## Core Idea

Instead of searching for a monolithic answer, compositional reasoning builds solutions from smaller units:

- **Decompose** a hard task into manageable parts
- **Represent** each part with an explicit structure, rule, or latent component
- **Compose** parts so their interactions produce the final result
- **Refine** the composed solution using feedback or constraints
- **Generalize** the structure to new but similar problems

This style of reasoning is central to [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and many ARC-style tasks, where the challenge is not only to recognize patterns but to assemble them into correct procedures. It is also closely related to [[concepts/recursive-program-synthesis]], where recursive structure must be recovered and expressed explicitly.

A recent systematic review of programming paradigms adds a useful theoretical lens here. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0426__towards-a-unified-framework-for-programming-paradigms-a-systematic-review-of-cla]], the literature survey argues that traditional classification schemes are too coarse for multi-paradigm languages and that the field is moving toward a **compositional reconstruction** of paradigms from minimal atomic primitives. That shift mirrors compositional reasoning itself: rather than labeling systems after the fact, it tries to derive them from smaller formal building blocks with guaranteed compositional properties.

A related comparative review, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0437__from-provable-correctness-to-probabilistic-generation-a-comparative-review-of-pr]], reinforces this view from the perspective of program synthesis. It contrasts logic-based, inductive, sketch-based, LLM-based, and neuro-symbolic synthesis, showing that the field is increasingly organized around how small components, constraints, and learned proposals are composed into complete programs. That transition from provable correctness to probabilistic generation mirrors compositional reasoning itself: strong systems do not rely on one monolithic inference step, but on layered assembly and verification.

Compositional reasoning also appears in hardware design and RTL synthesis. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0415__archxbench-a-complex-digital-systems-benchmark-suite-for-llm-driven-rtl-synthesi]], ArchXBench stresses that realistic digital systems are not simple arithmetic circuits but multi-level, hierarchical designs that may be combinational, multi-cycle, or pipelined. That benchmark is a clear example of composition in hardware: modules must be assembled correctly, and correctness depends on how those parts interact across levels of abstraction.

The same principle appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0481__scenemotifcoder-example-driven-visual-program-learning-for-generating-3d-object-]], where SceneMotifCoder learns compact visual meta-programs from example 3D arrangements. Instead of generating a scene directly, the system infers reusable structure, then composes that structure with object retrieval and geometry-aware optimization to produce physically plausible layouts. This is a strong example of compositional reasoning in spatial generation: the arrangement is not one opaque output, but the result of assembling learned motifs, object choices, and spatial constraints into a coherent whole.

A newer and especially direct synthesis example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0624__a-divide-align-conquer-strategy-for-program-synthesis]], which proposes a **divide-align-conquer** method for program synthesis. The paper shows that large synthesis problems can be split into smaller subproblems by decomposing each example into partial programs, then using structural alignment to match corresponding parts of the input and output. The alignment step is based on Structure-Mapping Theory (SMT), a formal model of analogical reasoning from cognitive science. This is compositional reasoning in its most explicit form: decomposition creates manageable pieces, analogical alignment links them, and the final program is recovered from the composed partial solutions. The approach is notable because it improves search efficiency, outperforms ILP baselines on string tasks, and extends to ARC-style visual reasoning where prior ILP methods were infeasible.

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0679__watchat-explaining-perplexing-programs-by-debugging-mental-models]] extends the idea of composition beyond solving tasks into **explanation**. WatChat argues that surprising program behavior is often best explained by a bug in the user’s mental model rather than a bug in the code itself. The system represents misconceptions as counterfactual semantics for a language or API, then uses synthesis to infer which mistaken beliefs would make the observed behavior surprising. This is compositional reasoning applied to human understanding: the explanation is assembled from a model of the code, a model of the user’s expectations, and a counterfactual semantics that bridges the two. The resulting view of reasoning is not just about constructing correct artifacts, but about composing representations that help users understand why an artifact behaves the way it does.

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0712__cortexcompile-harnessing-cortical-inspired-architectures-for-enhanced-multi-agen]] adds a more systems-oriented view: compositional reasoning can be implemented as a **multi-agent architecture** with specialized roles. CortexCompile frames code synthesis as a coordination problem rather than a single-model generation task, mapping different functions to cortical-inspired modules such as planning, structural integration, memory, and execution. A dedicated Task Orchestration Agent manages delegation and parallel processing. This is another clear form of compositional reasoning: instead of one monolithic inference step, the system composes specialized sub-agents whose interactions produce a more scalable and adaptable synthesis pipeline.

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0723__synthesizing-abstract-transformers-for-reduced-product-domains]] adds an important abstract-interpretation perspective. It shows that compositional reasoning can also be used to **synthesize cooperating abstractions**. The paper extends program-synthesis methods for abstract transformers to **reduced-product domains**, where multiple abstract domains exchange information to improve precision. Instead of synthesizing all component transformers jointly and suffering a search-space explosion, the proposed algorithm synthesizes a tuple of reduced transformers using multiple DSLs that correspond to the component domains. The key challenge is that each transformer must reason over a larger feature set while also cooperating with the others so that the reduced product remains maximally precise. The implementation, Amurth2, synthesizes abstract transformers for SAFE and JSAI inside SAFEstr and outperforms handwritten transformers on four of six operations. This makes reduced-product synthesis a concrete case of compositional reasoning: each component is built separately, but the overall correctness and precision depend on how the pieces interact.

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0756__dynamic-programming-for-symbolic-boolean-realizability-and-synthesis]] adds a more algorithmic and symbolic angle. It shows that compositional reasoning can be implemented through **dynamic programming over structure** rather than only through neural or search-based decomposition. The paper studies Boolean realizability and synthesis for CNF formulas over input and output variables, and uses **graded project-join trees** from tree decomposition to compute a **BDD** for the realizability set in a bottom-up pass. The same intermediate BDDs are then reused in a top-down pass to synthesize witness functions for the outputs. This is an especially clean compositional pipeline: local subformula information is combined into a global symbolic representation, and that representation is then reused to construct the final solution. The solver, **DPSynth**, reports better time and space performance than a heuristics-based approach using the same symbolic representations, highlighting how decomposition plus reuse can improve scalability for symbolic synthesis.

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0954__learning-of-generalizable-and-interpretable-knowledge-in-grid-based-reinforcemen]] adds a reinforcement-learning perspective. The paper uses program synthesis to imitate deep RL policies from trajectories in grid-based environments, with the goal of recovering interpretable, verifiable programs that explain behavior. By adapting DreamCoder to a navigation task and miniature versions of Space Invaders and Asterix, it shows how learned libraries can expose the concepts an agent has acquired. This is compositional reasoning in a policy-explanation setting: the agent’s behavior is decomposed into action traces, abstracted into reusable concepts, and recomposed into human-readable code. The paper also compares search-only synthesis, neural-guided search, and a language-model-based synthesizer, underscoring that compositional reasoning can emerge from several search-and-learning hybrids.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0965__learning-logic-programs-by-combining-programs]] makes this compositional view especially explicit for inductive logic programming. Instead of inducing a large logic program directly, it learns **small non-separable programs** and then combines them into a larger solution. The authors show that this constraint-driven ILP strategy can learn **optimal and recursive programs**, support **predicate invention**, and dramatically improve both predictive accuracy and learning time. This result is important because it turns composition into a search strategy: the system does not merely use composition after solving the task, but uses it to make solving possible in the first place. The paper strongly reinforces the idea that structure-first symbolic learning is often more scalable than monolithic rule induction.

## Why It Matters

Composing structured solutions helps systems handle problems that are:

- too complex to solve in one step
- dependent on hierarchical structure
- best expressed through reusable abstractions
- sensitive to interactions between local parts and global outcomes
- amenable to constraint-driven iteration and repair

It is often paired with [[concepts/abstraction-learning]], [[concepts/emergent-behavior]], [[concepts/system-level-control]], and [[concepts/iterative-refinement]].

In practice, compositional approaches are also a major enabler for [[concepts/formal-verification]] and [[concepts/verified-program-synthesis]], where correctness depends on how small verified components fit together into a complete program.

The paradigm-review paper strengthens this perspective by showing that the field is converging on formal frameworks such as [[concepts/type-theory]], [[concepts/category-theory]], and [[concepts/unifying-theories-of-programming]]. These frameworks aim to guarantee compositional properties mathematically, suggesting that composition is not just a heuristic for problem solving but a foundation for building and classifying complex systems.

ArchXBench shows the same logic in a different setting: the benchmark suite is designed to expose whether LLMs can synthesize and verify larger RTL systems, not just isolated blocks. The reported gap from Levels 4 and above suggests that current models can compose simpler digital components, but struggle once hierarchical depth, pipelining, and domain-specific structure become essential.

SceneMotifCoder extends this pattern to 3D scene generation. Its few-shot visual program learning pipeline shows that composition can recover not just syntax, but editable scene structure. That makes the resulting arrangements more controllable and more physically grounded than direct generation approaches.

SIMCOPILOT adds an especially practical coding example. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0492__simcopilot-evaluating-large-language-models-for-copilot-style-code-generation]], the benchmark evaluates LLMs as interactive coding assistants on completion and infill tasks. Success depends on composing local code fragments with surrounding context, variable scope, and dependency structure. The paper highlights a familiar compositional failure mode: models may produce syntactically plausible code while still breaking logical consistency across the broader program. That makes code generation a particularly clear test of whether a system can assemble correct behavior from nearby parts rather than hallucinating an isolated fragment.

WatChat broadens the stakes further. Its key insight is that compositional reasoning is useful not only for building programs, but also for explaining them relative to a user’s incorrect expectations. By inferring counterfactual semantics for a language or API, the system composes code behavior with a model of likely misconceptions, producing explanations that resemble human-written answers more closely than those of a pure language model. This makes mental-model debugging a natural extension of compositional reasoning into explanation and pedagogy.

CortexCompile adds a complementary systems lesson: decomposition can be operationalized through agent specialization. Its reported gains in development time, accuracy, and user satisfaction suggest that compositional architectures may be especially effective when tasks are dynamic, interactive, and too broad for a single model to manage well.

The reduced-product synthesis paper adds another angle: composition is not only a way to build outputs, but also a way to control **abstraction precision**. By letting multiple domains cooperate during synthesis, the system improves over manually written abstract transformers. That makes compositional reasoning central to scalable static analysis, where local abstractions must be coordinated so that the whole analysis remains sound and precise.

The dynamic-programming paper strengthens this point for symbolic synthesis. It shows that composition can be used not only to search for solutions, but also to cache and reuse intermediate structure in a principled way. Bottom-up construction and top-down witness extraction form a reusable synthesis pipeline, making the connection between decomposition and scalability especially explicit.

The DreamCoder policy-imitation work adds a reinforcement-learning angle to the same logic. Instead of explaining behavior only through post hoc attribution, it synthesizes program libraries that summarize trajectories. That makes compositional reasoning useful for interpreting learned policies, not just generating new code.

The logic-program-combination paper sharpens the ILP case even further. Its success suggests that symbolic learners benefit from learning small, composable subprograms before attempting the full task. That lesson generalizes well beyond ILP: many reasoning systems become more tractable when they first discover reusable pieces and only then combine them into a complete solution.

## How It Appears in Practice

Compositional reasoning can show up in several forms:

- **Hierarchical decomposition**: solve subproblems first
- **Intermediate representations**: use a DSL, graph, network, or checker output to bridge local and global structure
- **Reusable primitives**: combine a small set of operations in many ways
- **Global constraints from local rules**: ensure the assembled parts satisfy the overall goal
- **Feedback-guided repair**: use external signals to iteratively improve a partial solution
- **Similarity-aware pruning**: avoid exploring semantically redundant candidate paths
- **Hybrid synthesis loops**: combine neural proposal with symbolic verification or constraint solving
- **Paradigm reconstruction**: derive larger systems from atomic primitives and composition laws
- **Example-driven scene assembly**: learn arrangement motifs from demonstrations, then recombine them into new layouts
- **Copilot-style code assembly**: complete or infill code by integrating surrounding context, scopes, and dependency constraints
- **Resource-aware partitioning**: split a large scene or workload into smaller units and plan them under compute and memory constraints
- **Optimization by composition**: solve a global resource allocation problem by composing local estimates and decisions
- **Analogical alignment**: map corresponding structures across representations before combining them into a final solution
- **Partial-program synthesis**: synthesize smaller latent programs for each example, then combine them into a complete task program
- **Counterfactual semantics**: explain behavior by composing observed execution with an alternative model of the user’s beliefs
- **Mental-model debugging**: infer which mistaken assumptions would make a program’s behavior surprising
- **Multi-agent orchestration**: assign specialized sub-tasks to coordinated agents and combine their outputs through a controller
- **Reduced-product synthesis**: synthesize cooperating abstractions for multiple domains so their interaction increases precision
- **Cross-domain abstraction sharing**: let one component transformer use information from other domains while preserving the product’s meaning
- **Dynamic-programming synthesis**: compute intermediate symbolic summaries bottom-up and reuse them top-down to construct witnesses
- **Tree-decomposition-based composition**: organize global reasoning through smaller graph-shaped subproblems
- **Symbolic caching and reuse**: retain intermediate BDDs or other summaries so checking and construction share work
- **Policy imitation by program synthesis**: recover interpretable libraries from action traces and use them to explain learned RL behavior
- **Non-separable subprogram learning**: learn small logic fragments independently, then merge them into a full program
- **Predicate invention by composition**: introduce new helper predicates as reusable abstractions for larger rule sets
- **Recursive program assembly**: discover and combine recursive components rather than searching for recursion directly

In many modern systems, composition is not purely symbolic or purely neural. Instead, a model may propose parts, an external checker or solver evaluates them, and the system revises the whole solution based on the resulting constraints. That makes compositional reasoning closely related to [[concepts/llm-hybrid-systems]] and [[concepts/neurosymbolic-reasoning]].

The paradigm-review paper suggests a broader formal version of this same pattern: rather than treating a language or paradigm as a flat label, reconstruct it from orthogonal primitives and formal rules of composition. That idea closely parallels how synthesis systems build solutions from components and then verify the resulting whole.

ArchXBench extends this pattern to RTL synthesis workflows: each benchmark includes a problem description, a design specification, and a testbench, so generation is naturally tied to verification. This makes composition not just a design principle but also an evaluation strategy.

SceneMotifCoder shows the same workflow in 3D layout generation. It learns from a few examples, generalizes them into a compact meta-program, and then uses that learned structure to generate new object arrangements with varying containment and arrangement structure. The result is a compositional pipeline for scene design, not just a single-pass generator.

SIMCOPILOT shows that even mundane software tasks depend on the same principle. Copilot-style code generation is successful only when the model can assemble a method or code block from surrounding context while respecting variable scope and cross-file dependencies. That makes code completion and infill a practical diagnostic for compositional reasoning in real programming workflows.

WatChat adds a complementary use case: explanation as structured inference over misconceptions. Instead of only composing code fragments into a program, the system composes observations, presumed user beliefs, and a counterfactual semantics into a diagnosis of why the output is surprising. This is a particularly clear example of how compositional reasoning can support [[concepts/human-centered-programming-tools]] and [[concepts/explanation-generation]].

CortexCompile shows that the same principle can be used to organize execution itself: task orchestration, parallel delegation, and role specialization form a composed workflow that can adapt more flexibly than a monolithic generator.

The reduced-product-domain paper shows that abstraction engineering follows the same pattern. By structuring synthesis around multiple cooperating DSLs and domains, the system can search more effectively than a single all-at-once synthesis pass. This is an important reminder that compositional reasoning is not only about producing programs, but also about producing the intermediate abstractions that make programs analyzable.

The dynamic-programming paper adds a complementary lesson: if the symbolic structure is right, intermediate summaries can support both decision and construction. This makes composition a resource-management strategy as much as a reasoning strategy.

The DreamCoder policy-imitation paper adds a final practical perspective: when a black-box RL policy is converted into a library of learned programs, composition becomes a way to inspect and name the concepts that were implicit in behavior. That makes compositional reasoning useful for interpretability in autonomous systems.

The ILP paper on combining programs highlights a particularly important practical pattern: learn small non-separable units first, then combine them into larger recursive programs. This fits naturally with many modern symbolic pipelines, including predicate invention, grammar expansion, and modular rule learning.

## Composing Structured Solutions in Neurosymbolic Systems

A recent example is [[summaries/neurosymbolic-smt-reasoning-fc67724a]], which introduces Logitext, a neurosymbolic language for documents with partial logical structure. Instead of requiring a problem to be fully formalized up front, the method represents documents as natural language text constraints and integrates LLM-based constraint evaluation with satisfiability modulo theory (SMT) solving.

This is compositional reasoning because the system:

- separates a document into **textual constraints** and logical relations
- evaluates pieces of structure individually
- composes those partial constraints through an SMT solver
- uses the combined result to support joint textual-logical reasoning

The important shift is that the parts are not necessarily clean symbolic facts. They can be natural-language constraints with only partial formal structure. That makes composition a bridge between linguistic understanding and exact constraint solving, extending [[concepts/symbolic-reasoning]] into messier real-world settings.

## Active Learning for Neurosymbolic Synthesis

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0393__active-learning-for-neurosymbolic-program-synthesis]] adds an important refinement to the composition story: when a synthesized program contains neural components, the composed solution can be wrong even if the symbolic structure looks valid.

That paper shows that active learning methods designed for purely symbolic synthesis are not enough in neurosymbolic settings, because neural mispredictions can cause the system to converge on an unintended program. Its proposed solution, **constrained conformal evaluation (CCE)**, is a structured way to compose uncertainty, feedback, and equivalence checking.

The workflow is compositional in a strong sense:

- the system asks targeted questions to reduce ambiguity
- it evaluates candidate programs under uncertainty-aware constraints
- it uses user feedback to tighten the candidate set
- it iteratively refines the evaluation until all remaining programs are observationally equivalent

The result is a synthesis loop that is not just building one candidate program, but composing a reliable decision process out of feedback, uncertainty handling, and symbolic guarantees. In the reported experiments, the SmartLabel tool identifies the ground truth program for 98% of benchmarks with fewer than 5 user rounds on average, substantially outperforming prior active-learning methods.

This example connects composing structured solutions to [[concepts/active-learning]], [[concepts/conformal-evaluation]], [[concepts/user-in-the-loop-synthesis]], and [[concepts/observational-equivalence]].

## Composing Structured Solutions in Visual-Mathematical Benchmarks

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0305__fractalbench-diagnosing-visual-mathematical-reasoning-through-recursive-program-]] adds an important diagnostic angle: compositional reasoning can be tested by asking models to infer a recursive generative rule from an image and turn it into executable code.

FractalBench evaluates whether multimodal models can recover the mathematical structure behind fractal images. The benchmark is especially revealing because fractals are built from small rule sets that expand into complex self-similar patterns. That makes them ideal for probing whether a model can compose:

- visual perception
- recursive structure
- mathematical abstraction
- code generation

The key result is a sharp gap between surface success and structural understanding:

- many models generate syntactically valid code
- very few reconstruct the correct recursive mathematics
- simple geometric transformations are handled better than branching recursion

This shows that composing structured solutions is not just about producing a plausible output. The model must preserve the relationship between parts and the whole, especially when the whole is defined recursively. FractalBench therefore connects compositional reasoning to [[concepts/visual-mathematical-reasoning]], [[concepts/recursive-program-synthesis]], and contamination-resistant evaluation.

## Composing Structured Solutions in Verified Code Synthesis

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0206__atlas-automated-toolkit-for-large-scale-verified-code-synthesis]] adds an important angle: compositional reasoning can be used not only to solve problems, but also to **manufacture training data for reasoning systems**.

ATLAS automatically synthesizes verified Dafny programs from programming problems in the TACO dataset. Its workflow depends on composition at multiple levels:

- a source problem is decomposed into smaller sub-tasks
- those sub-tasks become structured training examples
- specifications and proofs are composed with the code they justify
- the resulting examples support fine-tuning of code models for formal verification

This is a strong example of compositional reasoning because the system does not treat verification as a single end-to-end generation problem. Instead, it assembles a complete verified artifact from smaller, checkable pieces. The result is both a correct program and a reusable dataset built from its internal structure.

ATLAS also shows that compositional reasoning can improve learning itself:

- it generates **2.7K verified Dafny programs**
- it extracts **19K training examples** via decomposition
- fine-tuning on this data greatly improves results on **DafnyBench** and **DafnySynthesis**

This links compositional reasoning to [[concepts/synthetic-data-generation]], [[concepts/proof-carrying-code]], and [[concepts/llm-code-generation]], where structure is not just a property of the solution, but a source of scalable supervision.

## Composing Structured Solutions in Evolutionary Bijection Discovery

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0283__even-with-ai-bijection-discovery-is-still-hard-the-opportunities-and-challenges-]] shows that compositional reasoning also matters in frontier mathematical discovery.

That paper studies whether evolutionary synthesis systems such as OpenEvolve can discover combinatorial bijections for Dyck-path problems. The setup is deeply compositional:

- the target solution is an **explicit construction**, not just a score or bound
- the system proposes candidate code fragments representing a mapping
- evolution iteratively improves those candidates
- human mathematicians remain necessary to guide the search and validate the result

This makes bijection construction a strong test of compositional reasoning because a successful solution must align multiple parts at once: the source structure, the target structure, the mapping rules, and the correctness conditions. The paper’s main takeaway is that current frontier systems can assist exploration, but **novel research-level bijection discovery remains hard**.

That result reinforces a broader pattern in [[concepts/automatic-abstraction-discovery]] and [[concepts/llm-hybrid-reasoning]]: AI can generate and refine candidate components, but the invention of truly new mathematical structure still benefits from human insight and oversight.

## Composing Structured Solutions as Inheritance and Governance

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0261__recap-framework-v1-0-a-multi-layer-inheritance-architecture-for-evidence-synthes]] reframes compositional reasoning at the level of research methodology.

RECAP Framework v1.0 proposes a three-layer inheritance architecture for evidence synthesis:

- **Grandparent**: methodological laws
- **Parent**: domain-level abstractions
- **Child**: project-level implementations

This is compositional reasoning in an organizational form. Instead of rebuilding methodological foundations for every project, RECAP composes research practice from reusable layers with explicit inheritance rules. The framework emphasizes:

- **tiering**, so different kinds of decisions live at different levels
- **routing**, so each decision is handled at the proper layer
- **contamination control**, so project-specific choices do not distort higher-level abstractions

The result is a governance structure that preserves construct clarity, enforces inferential discipline, and supports reproducibility across multi-project evidence ecosystems. This extends the idea of composition beyond algorithms and models into [[concepts/methodology-governance]], [[concepts/abstraction]], and [[concepts/reproducibility]].

## Compositional Search Modulo Logical Similarity

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0404__close-is-good-enough-component-based-synthesis-modulo-logical-similarity]] introduces a more search-centric version of compositional reasoning for component-based synthesis.

The paper argues that exact constraints in [[concepts/component-based-synthesis]] can make the feasible search space too sparse, especially when library methods are annotated with expressive [[concepts/refinement-types]]. To address this, it equips search with the ability to reason about **logical similarity** among explored paths instead of treating each candidate as fully distinct.

The key mechanism is a tree-automata variant called **Qualified Tree Automata**, which:

- records enumerated terms during search
- uses refinement-type subtyping constraints
- detects when candidate solutions are semantically similar
- prunes redundant paths before they are explored deeply

This is compositional reasoning as search control: the solver assembles programs from library components, but also composes partial logical information to decide which future compositions are worth exploring. The result is a more scalable synthesis procedure that can handle harder CBS queries than prior methods.

This paper strengthens the link between composition and constraint management. It shows that composing structured solutions is not only about building larger artifacts from smaller ones, but also about organizing the search space so that semantically similar compositions can be treated as interchangeable enough to skip duplication.

## Compositional Reasoning in Hardware Synthesis

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0415__archxbench-a-complex-digital-systems-benchmark-suite-for-llm-driven-rtl-synthesi]] is a particularly direct hardware example of compositional reasoning. ArchXBench introduces a six-level benchmark suite for LLM-driven RTL synthesis covering complex arithmetic circuits and digital subsystems from cryptography, image processing, machine learning, and signal processing.

Its importance for compositional reasoning is threefold:

- **hierarchical design**: many tasks require composing multiple modules into a larger system
- **mixed temporal structure**: benchmarks include combinational, multi-cycle, and pipelined designs
- **verification-aligned evaluation**: each benchmark includes a problem description, design specification, and testbench

The evaluation results make the compositional difficulty explicit:

- o4-mini-high solves the most tasks, with **16 out of 30** solved under pass@5
- successful performance is concentrated in **Levels 1–3**
- from **Level 4 onward**, all tested models fail consistently

This suggests that current LLMs can handle smaller structured RTL compositions, but break down when deeper hierarchy, richer control flow, and domain-specific hardware structure are required. ArchXBench therefore functions as a benchmark for the limits of compositional reasoning in modern hardware synthesis.

## In the Source Documents

The paper [[summaries/programmable-metasurface-clusters-2269838f]] is a strong example of compositional reasoning outside traditional software or puzzle domains. It reframes electromagnetic space as a structured system that can be controlled by:

- mapping volumetric field interference into a **virtual nodal network**
- representing excitations and meta-atoms as interconnected nodes
- turning non-local interactions into tractable nodal states
- coordinating multiple metasurfaces as a cooperative cluster

This is compositional reasoning because the paper does not treat electromagnetic control as a single direct action. Instead, it introduces an intermediate structure that lets local elements compose into a global spatial effect.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0140__webaccessvl-violation-aware-vlm-for-web-accessibility]] shows another version of the same pattern in a multimodal code-repair setting. WebAccessVL frames accessibility fixing as supervised image-conditioned program synthesis: the model receives both website HTML and its visual rendering, then edits the code to correct WCAG2 violations while preserving the original design. It further uses checker-produced violation descriptions as an additional input, enabling an iterative checker-in-the-loop refinement strategy.

That workflow is compositional in a different sense:

- the model combines **code**, **visual appearance**, and **violation descriptions**
- it uses an explicit feedback signal to guide correction
- it treats repair as structured synthesis rather than unconstrained generation
- it preserves global webpage quality while fixing local accessibility issues

This example connects compositional reasoning to [[concepts/multimodal-program-synthesis]], [[concepts/web-accessibility]], and [[concepts/iterative-refinement]].

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0481__scenemotifcoder-example-driven-visual-program-learning-for-generating-3d-object-]] adds a newer spatial-generation example. SceneMotifCoder learns from example arrangements, generalizes them into compact meta-programs, and combines those abstractions with retrieval and geometry-aware optimization. It shows that compositional reasoning can produce editable, physically plausible 3D layouts from few demonstrations, not just symbolic code or benchmark solutions.

SIMCOPILOT shows that even mundane software tasks depend on the same principle. Copilot-style code generation is successful only when the model can assemble a method or code block from surrounding context while respecting variable scope and cross-file dependencies. That makes code completion and infill a practical diagnostic for compositional reasoning in real programming workflows.

WatChat is especially relevant here because it treats a programmer’s surprise as a structured mismatch between code and expectation. The system’s use of counterfactual semantics makes explanation itself a composed artifact: observed behavior, inferred misconception, and explanatory analysis are stitched together into a user-centered diagnosis. That shifts compositional reasoning from artifact construction to mental-model reconstruction.

CortexCompile contributes a newer system-level pattern: role-specialized agents can be composed into a pipeline that supports dynamic delegation and parallel processing. That makes compositional reasoning not only a way to represent solutions, but also a way to organize execution.

The reduced-product-domain synthesis paper adds a direct abstract-interpretation example: multiple domains cooperate to improve precision, and the synthesis algorithm must manage both feature explosion and inter-domain cooperation. It complements the more familiar examples from code generation and scene synthesis by showing that compositional reasoning also matters in static analysis infrastructure.

The dynamic-programming paper adds a complementary source-side example: symbolic realizability and witness construction can be split into bottom-up and top-down phases that share intermediate structure. This makes decomposition operational rather than merely conceptual.

The DreamCoder policy-imitation paper adds a reinforcement-learning angle to the same logic. Instead of explaining behavior only through post hoc attribution, it synthesizes program libraries that summarize trajectories. That makes compositional reasoning a tool for interpreting learned policies, not just generating new code.

The logic-program-combination paper sharpens the ILP case even further. Its success suggests that symbolic learners benefit from learning small, composable subprograms before attempting the full task. That lesson generalizes well beyond ILP: many reasoning systems become more tractable when they first discover reusable pieces and only then combine them into a complete solution.

## Common Patterns

- **Hierarchical decomposition**: solve subproblems first
- **Intermediate representations**: use a DSL, graph, or network to bridge local and global structure
- **Reusable primitives**: combine a small set of operations in many ways
- **Global constraints from local rules**: ensure the assembled parts satisfy the overall goal
- **Checker-guided repair**: let feedback identify which component needs adjustment
- **Constraint composition**: merge partial statements or rules into a globally consistent solution
- **Similarity-aware pruning**: avoid exploring semantically redundant candidate paths
- **Hybrid evaluation loops**: alternate between neural proposal and symbolic verification
- **Proof-and-program assembly**: compose specifications, implementations, and proofs into verified artifacts
- **Decomposition for data generation**: split one solved task into many training examples
- **Inheritance across layers**: separate laws, abstractions, and implementations so each can compose cleanly with the others
- **Construction search**: evolve explicit candidate mappings until the composed structure satisfies correctness conditions
- **Recursive rule recovery**: infer compact generative programs from visual examples, as in fractal synthesis
- **Uncertainty-aware synthesis**: use conformal-style evaluation and feedback to prevent neural mispredictions from corrupting the composed result
- **Hardware module composition**: assemble RTL subsystems into combinational, multi-cycle, or pipelined designs with testbench-backed verification
- **Formal reconstruction**: recover a larger system or paradigm from atomic primitives and compositional laws
- **Paradigm assembly**: build higher-level methods from a small set of guaranteed compositional primitives
- **Scene motif synthesis**: infer reusable spatial templates from examples and recombine them into new object arrangements
- **Copilot-style code assembly**: complete or infill code by integrating context, scope, and dependency structure
- **Resource-aware partitioning**: split a large scene or workload into smaller units and plan them under compute and memory constraints
- **Optimization by composition**: solve a global resource allocation problem by composing local estimates and decisions
- **Analogical alignment**: map corresponding structures across representations before combining them into a final solution
- **Divide-align-conquer synthesis**: use decomposition plus structural alignment to make search-based synthesis tractable
- **Counterfactual explanation**: infer alternative semantics that make a behavior understandable from the user’s perspective
- **Mental-model debugging**: explain a program by identifying likely misconceptions rather than only code defects
- **Multi-agent orchestration**: assign specialized sub-tasks to coordinated agents and combine their outputs through a controller
- **Reduced-product synthesis**: synthesize cooperating abstractions for multiple domains so their interaction increases precision
- **Cross-domain abstraction sharing**: let one component transformer use information from other domains while preserving the product’s meaning
- **Tree-decomposition dynamic programming**: organize global reasoning through smaller graph-shaped subproblems and reuse intermediate summaries
- **Bottom-up / top-down reuse**: build symbolic summaries first, then reuse them to construct witnesses or outputs
- **Policy imitation by synthesis**: recover interpretable libraries from action traces and use them to explain RL behavior
- **Non-separable subprogram learning**: learn small logic fragments independently, then merge them into a full program
- **Predicate invention by composition**: introduce new helper predicates as reusable abstractions for larger rule sets
- **Recursive program assembly**: discover and combine recursive components rather than searching for recursion directly

## Related Concepts

- [[concepts/active-learning]]
- [[concepts/abstraction-learning]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/system-level-control]]
- [[concepts/emergent-behavior]]
- [[concepts/scalable-representation]]
- [[concepts/iterative-refinement]]
- [[concepts/multimodal-program-synthesis]]
- [[concepts/web-accessibility]]
- [[concepts/neurosymbolic-reasoning]]
- [[concepts/neurosymbolic-program-synthesis]]
- [[concepts/conformal-evaluation]]
- [[concepts/user-in-the-loop-synthesis]]
- [[concepts/observational-equivalence]]
- [[concepts/satisfiability-modulo-theory]]
- [[concepts/llm-hybrid-systems]]
- [[concepts/formal-verification]]
- [[concepts/verified-program-synthesis]]
- [[concepts/synthetic-data-generation]]
- [[concepts/proof-carrying-code]]
- [[concepts/methodology-governance]]
- [[concepts/reproducibility]]
- [[concepts/abstraction]]
- [[concepts/automatic-abstraction-discovery]]
- [[concepts/llm-hybrid-reasoning]]
- [[concepts/recursive-program-synthesis]]
- [[concepts/visual-mathematical-reasoning]]
- [[concepts/fractal-reasoning]]
- [[concepts/component-based-synthesis]]
- [[concepts/refinement-types]]
- [[concepts/logical-similarity]]
- [[concepts/tree-automata]]
- [[concepts/rtl-synthesis]]
- [[concepts/digital-systems-benchmarking]]
- [[concepts/verification-driven-synthesis]]
- [[concepts/type-theory]]
- [[concepts/category-theory]]
- [[concepts/unifying-theories-of-programming]]
- [[concepts/multi-paradigm-languages]]
- [[concepts/program-synthesis-paradigms]]
- [[concepts/physical-plausibility]]
- [[concepts/scene-generation]]
- [[concepts/visual-program-learning]]
- [[concepts/spatial-reasoning]]
- [[concepts/code-completion]]
- [[concepts/code-infill]]
- [[concepts/context-understanding]]
- [[concepts/variable-scope]]
- [[concepts/llm-code-generation]]
- [[concepts/resource-aware-optimization]]
- [[concepts/modular-decomposition]]
- [[concepts/dynamic-programming]]
- [[concepts/mobile-neural-rendering]]
- [[concepts/neural-radiance-fields]]
- [[concepts/arc-style-problem-solving]]
- [[concepts/analogical-reasoning]]
- [[concepts/structure-mapping-theory]]
- [[concepts/search-based-program-synthesis]]
- [[concepts/explanation-generation]]
- [[concepts/mental-model-debugging]]
- [[concepts/counterfactual-reasoning]]
- [[concepts/human-centered-programming-tools]]
- [[concepts/multi-agent-systems]]
- [[concepts/task-orchestration]]
- [[concepts/reduced-product-domains]]
- [[concepts/abstract-interpretation]]
- [[concepts/static-analysis]]
- [[concepts/interpretable-ai]]
- [[concepts/reinforcement-learning]]
- [[concepts/policy-imitation]]

## Related Summary Pages

- [[summaries/programmable-metasurface-clusters-2269838f]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0140__webaccessvl-violation-aware-vlm-for-web-accessibility]]
- [[summaries/neurosymbolic-smt-reasoning-fc67724a]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0206__atlas-automated-toolkit-for-large-scale-verified-code-synthesis]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0261__recap-framework-v1-0-a-multi-layer-inheritance-architecture-for-evidence-synthes]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0283__even-with-ai-bijection-discovery-is-still-hard-the-opportunities-and-challenges-]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0305__fractalbench-diagnosing-visual-mathematical-reasoning-through-recursive-program-]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0393__active-learning-for-neurosymbolic-program-synthesis]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0404__close-is-good-enough-component-based-synthesis-modulo-logical-similarity]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0415__archxbench-a-complex-digital-systems-benchmark-suite-for-llm-driven-rtl-synthesi]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0426__towards-a-unified-framework-for-programming-paradigms-a-systematic-review-of-cla]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0437__from-provable-correctness-to-probabilistic-generation-a-comparative-review-of-pr]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0481__scenemotifcoder-example-driven-visual-program-learning-for-generating-3d-object-]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0492__simcopilot-evaluating-large-language-models-for-copilot-style-code-generation]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0536__nerflex-resource-aware-real-time-high-quality-rendering-of-complex-scenes-on-mob]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0624__a-divide-align-conquer-strategy-for-program-synthesis]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0679__watchat-explaining-perplexing-programs-by-debugging-mental-models]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0712__cortexcompile-harnessing-cortical-inspired-architectures-for-enhanced-multi-agen]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0723__synthesizing-abstract-transformers-for-reduced-product-domains]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0756__dynamic-programming-for-symbolic-boolean-realizability-and-synthesis]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0954__learning-of-generalizable-and-interpretable-knowledge-in-grid-based-reinforcemen]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0965__learning-logic-programs-by-combining-programs]]

## Takeaway

Composing structured solutions turns complex tasks into assemblies of smaller parts, making interpretation and control more scalable. In modern multimodal, neurosymbolic, verified-code, mathematical-discovery, governance, recursive visual reasoning, 3D scene generation, copilot-style code generation, mental-model debugging, multi-agent orchestration, static analysis, policy imitation, ILP, and RTL synthesis systems, it often appears as synthesis plus feedback: build a structured solution, inspect the result, and refine the parts until the whole works.

The programming-paradigm review extends this idea to theory itself: one promising path forward is to reconstruct complex categories from atomic primitives and formal composition laws rather than relying on coarse taxonomies. The newer comparative review of synthesis paradigms reinforces the same message from a different angle: the future of program synthesis is likely to be hybrid, layered, and composition-oriented, balancing correctness guarantees with probabilistic generation.

The divide-align-conquer paper adds a sharper algorithmic lesson: composition can also be a way to make search tractable. By decomposing problems, aligning structures analogically, and synthesizing partial programs under a latent task program, it shows how compositional reasoning can improve both scalability and accuracy in string transformation and ARC-style visual reasoning.

WatChat shows that composition also matters for explanation. When a user asks why a program behaves unexpectedly, the right answer may come from composing code semantics with a model of the user’s mistaken beliefs. That makes compositional reasoning useful not only for producing artifacts, but also for debugging understanding itself.

CortexCompile broadens the concept into system design: specialized agents can be composed through orchestration and parallel delegation to improve adaptability on difficult code synthesis tasks. This suggests that compositional reasoning is not only a property of outputs, but also of the architectures that produce them.

The reduced-product-domain synthesis paper adds a final lesson: composition can be used to coordinate multiple abstractions so that the combined analysis is more precise than any single component alone. That makes compositional reasoning important not just for generating programs, but for synthesizing the abstractions and transformers that enable scalable reasoning in static analysis.

The dynamic-programming Boolean realizability paper reinforces the same lesson in symbolic form: if structure is decomposed well, the resulting intermediate summaries can serve both recognition and construction. That makes composition not only a conceptual strategy, but also a concrete computational optimization.

The DreamCoder policy-imitation paper adds a reinforcement-learning perspective: learned policies can be compressed into interpretable libraries, making compositional structure visible in behavior and enabling explanations of black-box agents.

The ILP paper on combining programs sharpens the symbolic-learning case: learn small, non-separable programs first, then combine them into larger recursive programs. That makes composition a first-class search strategy rather than a post-processing step.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0129__data-driven-model-order-reduction-of-nonlinear-systems-with-noisy-data]]

See also: [[summaries/stl-reachability-synthesis-bbff42cf]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0184__reconfigurable-quantum-instruction-set-computers-for-high-performance-attainable]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0195__kugelblitz-executable-cost-aware-design-space-exploration-for-programmable-packe]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0206__atlas-automated-toolkit-for-large-scale-verified-code-synthesis]]

See also: [[summaries/program-verified-tabularmath-76e40c59]]

See also: [[summaries/chirality-memory-nanotubes-5bc28c4e]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0250__improving-cardiac-risk-prediction-using-data-generation-techniques]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0294__skyegg-joint-implementation-selection-and-scheduling-for-hardware-synthesis-usin]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0316__towards-a-measure-of-algorithm-similarity]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0360__a-benchmark-for-vericoding-formally-verified-program-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0382__specification-guided-repair-of-arithmetic-errors-in-dafny-programs-using-llms]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0393__active-learning-for-neurosymbolic-program-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0415__archxbench-a-complex-digital-systems-benchmark-suite-for-llm-driven-rtl-synthesi]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0448__from-code-to-play-benchmarking-program-search-for-games-using-large-language-mod]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0481__scenemotifcoder-example-driven-visual-program-learning-for-generating-3d-object-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0514__why-you-shouldn-t-fully-trust-chatgpt-a-synthesis-of-this-ai-tool-s-error-rates-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0525__tinyversegp-towards-a-modular-cross-domain-benchmarking-framework-for-genetic-pr]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0547__physically-feasible-reactive-synthesis-for-terrain-adaptive-locomotion-via-traje]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0558__an-empirical-comparison-of-cost-functions-in-inductive-logic-programming]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0591__unitcoder-scalable-iterative-code-synthesis-with-unit-test-guidance]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0690__adaptive-language-guided-abstraction-from-contrastive-explanations]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0701__rtlrewriter-methodologies-for-large-models-aided-rtl-code-optimization]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0734__higher-order-specifications-for-deductive-synthesis-of-programs-with-pointers-ex]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0745__compiling-quantum-circuits-for-dynamically-field-programmable-neutral-atoms-arra]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0778__diffusion-on-syntax-trees-for-program-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0789__analogical-proportions-ii]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0800__correct-and-optimal-the-regular-expression-inference-challenge]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0833__lilo-learning-interpretable-libraries-by-compressing-and-documenting-code]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0855__a-functional-analysis-approach-to-symbolic-regression]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0866__fpga-technology-mapping-using-sketch-guided-program-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0899__quantum-fourier-transformation-circuits-compilation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0910__anpl-towards-natural-programming-with-interactive-decomposition]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0921__chatgpt-for-gtfs-benchmarking-llms-on-gtfs-understanding-and-retrieval]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0987__tackling-universal-properties-of-minimal-trap-spaces-of-boolean-networks]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0349__program-synthesis-benchmark-for-visual-programming-in-xlogoonline-environment]]
