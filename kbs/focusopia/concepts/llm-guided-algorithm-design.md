---
sources: [summaries/llm-tool-compliance-1151b741.md, summaries/sempipes-semantic-operators-dcf34ec2.md, summaries/bioinspired123d-modeling-d8307605.md, summaries/arc-abstraction-atlas-a0cfa409.md, summaries/ising-decomposition-algorithm-070cff7b.md, summaries/free-market-algorithm-4ef6527f.md]
brief: LLMs that design or optimize the structure of algorithms and solvers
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
  - focusopia/cluster/unification-1975
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# LLM-Guided Algorithm Design

LLM-guided algorithm design is the practice of using [[concepts/large-language-models|LLMs]] to propose, synthesize, adapt, optimize, repair, or discover algorithmic components rather than using them only for explanation or code completion. The model becomes part of the design loop: it generates candidate heuristics, search operators, transfer rules, program fragments, control policies, semantic operators, property-query systems, trajectory priors, tool APIs, or even solver architectures, which are then evaluated and iterated on.

## Core idea

Instead of hand-authoring every algorithmic choice, a system asks an LLM to produce candidate designs from task context, constraints, prior examples, data characteristics, domain structure, or performance feedback. Those generated artifacts are then tested against objective criteria, and the results are fed back into the loop for refinement. This shifts algorithm creation toward a more automated, data-driven workflow that blends human intent with machine-generated variation.

The key property is not just that the LLM writes code, but that it contributes to the **structure of the algorithm itself**.

## Why it matters

Many optimization, search, planning, reasoning, compiler, and discovery systems depend on expert-crafted components that are expensive to design and tune. LLM-guided algorithm design aims to:

- reduce reliance on domain expertise
- make solver construction faster and more adaptive
- support transfer across heterogeneous tasks
- discover strategies that humans may not manually invent
- improve reuse of abstractions across problem families
- optimize executable artifacts such as pipeline operators, heuristics, repair routines, query languages, and action programs
- inject domain knowledge through retrieval when raw model priors are insufficient

This is especially useful when the right algorithmic structure changes across scenarios, making fixed hand-designed methods brittle.

## Common forms

LLM-guided design can target many kinds of computational components, including:

- heuristics
- search operators
- transfer strategies
- control rules
- program fragments
- DSLs and DSL extensions
- semantic operators
- property-query mechanisms
- trajectory priors
- full solver variants
- repair and validation routines
- modular action programs for agents
- runtime adaptation logic for dynamic environments
- physical synthesis languages and embodied controllers
- visual reasoning APIs for spatial tasks
- compiler optimization workflows and synthesis directives
- retrieval-augmented design assistants for specialized code domains

This makes the concept broader than [[concepts/program-synthesis]] while still overlapping heavily with it. It also connects to [[concepts/algorithm-synthesis]], [[concepts/symbolic-reasoning]], [[concepts/compositional-reasoning]], [[concepts/llm-hybrid-systems]], and [[concepts/programmatic-agents]]. Recent work also shows that it can extend beyond abstract solvers into the synthesis of physical systems from high-level descriptions, as in mechanical description languages for mass-spring networks, and into dynamic visual APIs for 3D spatial reasoning. It also reaches compiler and hardware-design settings, where retrieval-augmented prompting can help optimize high-level synthesis (HLS) programs without heavy fine-tuning.

## Typical workflow

A general LLM-guided algorithm design loop often looks like this:

1. Define the target problem and algorithmic interface.
2. Provide the LLM with task descriptions, constraints, examples, data summaries, prior solutions, or retrieved domain knowledge.
3. Generate candidate components or full algorithm variants.
4. Evaluate candidates on benchmarks, simulations, held-out tasks, compilation checks, or downstream metrics.
5. Feed results back into the design loop for refinement.
6. Repeat until performance, robustness, or interpretability goals are met.

In some systems, the LLM designs a single reusable component. In others, it operates as a runtime moderator that synthesizes new programs on demand for each high-level action.

## Example from the source document

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0099__towards-automated-knowledge-transfer-in-evolutionary-multitasking-via-large-lang]] describes **Self-guided Knowledge Transfer Design (SKTD)** for evolutionary multi-task optimization (EMTO). In that work, an LLM is used to autonomously generate **knowledge transfer methods (KTMs)** as algorithmic components inside an optimizer.

Key takeaways from that example:

- EMTO relies on transferring knowledge across multiple tasks solved in parallel.
- Traditional transfer methods are often manually designed and scenario-specific.
- SKTD uses an LLM to automate the design of transfer mechanisms.
- The resulting system is reported to perform competitively with or better than both program-search baselines and manually designed methods.

That example shows the classic form of this concept: the LLM helps invent the algorithmic mechanism, while evaluation determines whether the mechanism is useful.

## Example from Bioinspired123D

The document [[summaries/bioinspired123d-modeling-d8307605]] extends the idea into scientific design and code-as-geometry generation.

In Bioinspired123D, the LLM is not merely drafting text-to-code; it is embedded in a broader algorithmic system that:

- translates natural language into Blender Python scripts
- uses a domain-specific dataset of 4,000+ parametric design programs
- validates and expands training data with an automated LLM-driven Blender pipeline
- applies multimodal retrieval-augmented generation
- uses a vision-language critic to evaluate, critique, and repair generated scripts

This is an important instance of LLM-guided algorithm design because the model helps construct and repair the computational artifact that defines the geometry. The result is a more controllable and interpretable generative pipeline, closer to [[concepts/program-synthesis]] than to ordinary image or shape generation.

## Example from SemPipes

The document [[summaries/sempipes-semantic-operators-dcf34ec2]] shows the same design pattern in tabular machine learning pipelines.

SemPipes introduces **semantic data operators**: pipeline steps described in natural language and executed by a runtime that synthesizes implementations based on the data, operator instructions, and surrounding pipeline context. During training, the system uses LLM-based code synthesis guided by evolutionary search to optimize operator implementations.

This is a strong example of LLM-guided algorithm design because the LLM is not simply generating pipeline code once; it is helping define and optimize the behavior of reusable algorithmic operators inside a larger data workflow. The result is:

- better end-to-end predictive performance
- simpler pipelines
- improved performance for both expert-designed and agent-generated workflows

SemPipes broadens the concept beyond explicit solver design to include **learned executable pipeline operators** as algorithmic units.

## Example from successor-generator planning

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0244__successor-generator-planning-with-llm-generated-heuristics]] adds a planning-centric example of the same pattern.

In that work, LLMs generate **problem-specific heuristic functions** for deterministic planning tasks described via successor generators, goal tests, and initial states written in a general-purpose programming language. The generated heuristics are compiled into standard search algorithms such as greedy best-first search.

Why this matters for the concept:

- the LLM is designing the **heuristic component** of the solver, not just emitting a final answer
- the method works in a domain-independent way, reducing reliance on handcrafted heuristic knowledge
- it handles planning settings that are difficult to express in traditional formal systems, including numeric constraints and custom transition dynamics
- the resulting heuristic-guided search achieves competitive and often state-of-the-art performance across benchmarks

This is a particularly clear case of LLM-guided algorithm design because the model contributes directly to the structure of a planning algorithm: it generates the scoring function that shapes search behavior.

## Example from synthesized chemical space exploration

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0277__efficient-and-programmable-exploration-of-synthesizable-chemical-space]] extends this design pattern into molecular discovery.

In that work, **PrexSyn** is a decoder-only transformer trained on a billion-scale stream of synthesizable pathways paired with molecular properties. The system uses a real-time C++ data generation engine to support high-throughput training and learns a mapping between **property conditions** and **synthesizable molecular pathways**.

This matters for LLM-guided algorithm design because the model supports a form of **programmable generation**:

- users can specify single-property targets
- users can combine conditions with logical operators
- iterative query refinement can optimize molecules against black-box oracles
- the system turns a learned property-pathway association into a controllable search mechanism

In other words, the algorithmic contribution is not just molecule prediction. The model learns a queryable interface over chemical space, enabling the search process itself to be shaped by structured constraints. This connects the concept to [[concepts/chemical-space-exploration]], [[concepts/black-box-optimization]], and broader [[concepts/symbolic-reasoning]]-style control of generation.

## Example from TAPA

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0288__tapas-are-free-training-free-adaptation-of-programmatic-agents-via-llm-guided-pr]] adds a dynamic-agent example that strengthens the runtime-adaptation side of this concept.

TAPA (Training-free Adaptation of Programmatic Agents) uses an LLM as an intelligent moderator of the symbolic action space in safety-critical autonomous systems. Rather than generating one monolithic policy or relying on a fixed symbolic action set, TAPA synthesizes and adapts **modular programs for individual high-level actions**, called logical primitives.

Key implications for LLM-guided algorithm design:

- the LLM does not merely choose actions; it **constructs the action implementation**
- strategic intent is decoupled from execution, improving interpretability
- the system can dynamically generate, compose, and refine symbolic programs at runtime
- the approach supports adaptation in unknown, changing environments without retraining

The reported experiments show strong results in two dynamic domains:

- **autonomous DDoS defense**, where TAPA achieves **77.7% network uptime** while maintaining near-perfect detection accuracy
- **swarm intelligence formation control**, where it preserves consensus under environmental and adversarial disturbances when baselines fail

TAPA shows that LLM-guided algorithm design is not limited to offline synthesis of static components. It can also operate as **training-free runtime adaptation**, where the algorithmic structure itself is regenerated or re-specialized in response to changing conditions.

## Example from mass-spring network synthesis

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0299__synthesis-of-mass-spring-networks-from-high-level-code-descriptions]] pushes the concept into embodied physical design.

In that paper, a **mechanical description language** specifies the system boundary, sensor and actuator locations, and desired behavior. A synthesizer then automatically generates a mass-spring network that implements the requested function. The paper demonstrates the approach on a maze-navigating robot and a programmable lock, and notes that natural-language task descriptions can be translated into functional devices by combining mechanical description languages with large language models.

Why this is an important instance of LLM-guided algorithm design:

- the LLM helps turn a natural-language goal into a structured, executable specification
- the specification is not only code, but a design for an embodied dynamical system
- the synthesis target is a physical architecture whose structure determines behavior
- the algorithmic output is a network that realizes control and computation through mechanics

This broadens the concept beyond digital algorithms into **physical program synthesis** and embodied intelligence. It shows that LLM-guided design can produce not only software artifacts but also structured mechanical systems when paired with a suitable domain language.

## Example from per-instance program synthesis

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0321__once-upon-an-input-reasoning-via-per-instance-program-synthesis]] shows a complementary way to use LLMs in algorithm design: rather than designing a solver component once, the model synthesizes a program **for each individual instance**.

The paper introduces **Per-Instance Program Synthesis (PIPS)**, which generates and refines programs at the instance level using structural feedback without relying on task-specific guidance or explicit test cases. It also adds a confidence metric that decides whether direct inference or program synthesis should be used on a per-example basis.

Why this matters for this concept:

- the LLM is not only producing code, but choosing **when** algorithmic structure is needed
- synthesis becomes a conditional strategy rather than a universal default
- structural feedback replaces explicit test cases as a refinement signal
- the approach improves reasoning quality on benchmark suites that mix algorithmic, relational, visual, and mathematical tasks

The reported results show that PIPS improves harmonic mean accuracy over CoT and PoT while also reducing undesirable program generations on algorithmic tasks. This makes PIPS an important example of **runtime algorithm selection plus per-instance synthesis**, which sits squarely inside LLM-guided algorithm design.

## Example from visual spatial reasoning with a dynamic API

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0541__visual-agentic-ai-for-spatial-reasoning-with-a-dynamic-api]] extends the concept into 3D visual reasoning.

That work proposes an **agentic program synthesis** framework in which collaborating LLM agents generate a **dynamic Pythonic API** with new functions for recurring spatial subproblems. This addresses a limitation of prior visual reasoning systems that depend on a static, human-defined API. By inventing tools during inference, the system can support a wider variety of grounding and inference chains in 3D scenes.

Key takeaways for LLM-guided algorithm design:

- the LLM does not only answer questions about images; it helps invent the **tooling** used to answer them
- the generated API becomes part of the reasoning algorithm itself
- the method targets multi-step grounding and spatial inference in embodied 3D settings
- the approach outperforms prior zero-shot models on a new 3D visual reasoning benchmark

This is a particularly clear case of the concept because the algorithmic artifact is not just a program or heuristic, but a **dynamic interface of reusable functions** that expands the solver’s capability during reasoning. It connects LLM-guided design to [[concepts/visual-reasoning]], [[concepts/embodied-agents]], and [[concepts/program-synthesis]].

## Example from AlgoPilot

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0618__algopilot-fully-autonomous-program-synthesis-without-human-written-programs]] pushes the concept toward fully autonomous algorithm discovery.

AlgoPilot aims to synthesize algorithms **without human-written programs or trajectories**. Instead of relying on expert demonstrations, the method uses reinforcement learning guided by a **Trajectory Language Model (TLM)**. The TLM is trained on trajectories generated by random Python functions and then used as a soft constraint during RL to encourage sequences that are likely to correspond to valid algorithms.

Key takeaways:

- the system discovers algorithmic structure from scratch rather than imitating known solutions
- the TLM provides a learned prior over program-like trajectories
- sorting is used as a test case, and the system can generate trajectories interpretable as classical algorithms such as Bubble Sort
- the work suggests that algorithmic regularities can emerge from optimization even without prior algorithm knowledge

AlgoPilot strengthens the concept in an important way: instead of only using LLMs or language models to design parts of algorithms, it uses a language-model-like prior to support **autonomous program synthesis**. This makes the line between LLM-guided design and fully learned algorithm discovery especially thin.

## Example from retrieval-augmented HLS optimization

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0673__optimizing-high-level-synthesis-designs-with-retrieval-augmented-large-language-]] shows how LLM-guided algorithm design extends into compiler and hardware-design workflows.

The paper proposes **RALAD** (Retrieve Augmented Large Language Model Aided Design), a retrieval-augmented LLM framework for optimizing **high-level synthesis (HLS)** programs. HLS converts high-level code such as C/C++/OpenCL into hardware implementations, but traditional HLS optimization requires deep domain expertise, manual code transformations, and directive tuning.

RALAD combines:

- **few-shot prompting** for domain adaptation
- **embedding-based retrieval** to locate relevant prior knowledge
- **top-k search** over a knowledge database
- **smaller language models** that are guided by retrieved context rather than expensive fine-tuning

This is an important example of the concept because the LLM is not merely writing code; it is actively helping construct the **optimization strategy** for a specialized synthesis pipeline. The retrieval layer injects domain expertise at inference time, making the design loop more context-sensitive and less dependent on manual expert intervention.

The paper reports that RALAD achieves an **80% compilation success rate** on the evaluated specialized domains and improves latency by **3.7–19×** compared with general LLMs. That result shows a practical benefit of LLM-guided algorithm design in a compiler setting: the algorithmic artifact being shaped is the optimization workflow for synthesis itself.

## Typical design pattern

LLM-guided algorithm design often includes one or more of these patterns:

- **proposal**: generate candidate algorithms or components
- **selection**: rank candidates by benchmark performance
- **repair**: fix invalid or inefficient outputs
- **augmentation**: expand training or search spaces with generated variants
- **optimization**: tune generated components for data or task context
- **iteration**: improve designs through feedback loops
- **grounding**: use retrieval, critics, validators, or executable tests to reduce hallucination
- **programmability**: expose natural-language or logical constraints as a control surface for generation
- **runtime adaptation**: synthesize or refine modules while the agent is operating
- **instance-level synthesis**: generate a different algorithmic artifact for each input when needed
- **embodiment**: compile high-level goals into physical or mechanical structures
- **dynamic tool synthesis**: create APIs or helper functions on the fly to cover missing capabilities
- **autonomous discovery**: learn algorithmic structure from scratch with minimal human prior knowledge
- **retrieval-augmented specialization**: supply domain knowledge to small or general-purpose LLMs during synthesis or optimization
- **compiler-aware synthesis**: adapt code for compilation, latency, and downstream hardware constraints

The Bioinspired123D system is especially notable for combining proposal, grounding, and repair in a single agentic loop, while SemPipes highlights optimization of semantic operators inside a runtime system. The successor-generator planning paper highlights heuristic proposal as a direct way to shape search. PrexSyn adds a property-queryable generation interface that makes the design loop programmable over synthesizable chemistry. TAPA extends the pattern into dynamic symbolic action synthesis for autonomous agents. PIPS adds confidence-based switching between direct inference and synthesis at the instance level. The mass-spring network paper shows that the same loop can also target embodied physical systems described by a domain-specific language. The dynamic visual API paper shows that the loop can synthesize not only answers or programs, but also new callable functions that expand the reasoning interface itself. AlgoPilot goes further by using RL plus a learned trajectory prior to uncover algorithmic structure without human-authored programs. RALAD shows that retrieval can make this process effective in compiler optimization by injecting relevant HLS knowledge at inference time.

## Related concepts

- [[concepts/program-synthesis|Program synthesis]]
- [[concepts/algorithm-synthesis|Algorithm synthesis]]
- [[concepts/knowledge-transfer|Knowledge transfer]]
- [[concepts/evolutionary-multitasking|Evolutionary multitasking]]
- [[concepts/large-language-models|Large language models]]
- [[concepts/symbolic-reasoning|Symbolic reasoning]]
- [[concepts/compositional-reasoning|Compositional reasoning]]
- [[concepts/llm-hybrid-systems|LLM hybrid systems]]
- [[concepts/abstraction-learning|Abstraction learning]]
- [[concepts/hybrid-symbolic-ai]]
- [[concepts/llm-code-synthesis]]
- [[concepts/heuristic-search]]
- [[concepts/planning]]
- [[concepts/chemical-space-exploration]]
- [[concepts/black-box-optimization]]
- [[concepts/programmatic-agents]]
- [[concepts/runtime-adaptation]]
- [[concepts/dynamic-environments]]
- [[concepts/embodied-intelligence]]
- [[concepts/mechanical-description-language]]
- [[concepts/dynamical-systems]]
- [[concepts/per-instance-program-synthesis]]
- [[concepts/confidence-based-routing]]
- [[concepts/visual-reasoning]]
- [[concepts/embodied-agents]]
- [[concepts/dynamic-apis]]
- [[concepts/autonomous-program-synthesis]]
- [[concepts/algorithm-discovery]]
- [[concepts/trajectory-language-models]]
- [[concepts/retrieval-augmented-generation]]
- [[concepts/compiler-optimization]]
- [[concepts/high-level-synthesis]]

## Distinctions

LLM-guided algorithm design is broader than code generation. The target can be:

- a heuristic
- a search operator
- a transfer strategy
- a control policy
- a DSL fragment
- a semantic operator
- a property query language
- a repair loop
- a modular action primitive
- a per-instance synthesized program
- a full solver architecture
- a physical system specification
- a visual reasoning API
- a trajectory prior for autonomous synthesis
- a retrieval-augmented optimization workflow for compiler or HLS tasks

The important distinction is that the LLM contributes to the **algorithm’s structure and behavior**, not just its implementation text.

## Practical implications

This concept suggests a path toward systems that can:

- self-adapt to new benchmark families
- search over algorithm spaces more efficiently
- combine human priors with machine-generated variations
- improve generalization by learning reusable design patterns
- produce executable artifacts that are easier to verify and control
- optimize data, planning, chemistry, robotics, compiler, and reasoning pipelines from natural-language or formal specifications
- adapt modular action programs at runtime in dynamic environments
- compile abstract behavior into physical devices and embodied controllers
- switch between direct inference and synthesis on a per-instance basis when appropriate
- expand visual reasoning by inventing missing tools and APIs on demand
- discover algorithms from scratch with learned trajectory priors and RL
- accelerate domain-specific synthesis workflows with retrieval-augmented prompts and smaller models
- reduce the manual burden of HLS code optimization and directive tuning

The Bioinspired123D, SemPipes, SKTD, successor-generator planning, PrexSyn, TAPA, PIPS, mass-spring synthesis, dynamic visual API, AlgoPilot, and RALAD results are strong examples of how this can matter in scientific, engineering, planning, autonomous-agent, compiler, and machine learning settings, where executable representations offer better controllability than dense latent or visual outputs.

## Open questions

- How can generated components be constrained to remain valid and efficient?
- When do LLM-generated strategies outperform expert-designed ones?
- How should feedback be encoded for iterative refinement?
- Can these methods scale from optimization and planning to broader compositional reasoning tasks?
- What kinds of domains benefit most from code-as-geometry, semantic operators, heuristic generation, property-conditioned generation, modular action synthesis, per-instance synthesis, dynamic visual APIs, mechanical description languages, or retrieval-augmented HLS optimization?
- How can synthesis systems balance flexibility with guarantees about correctness and robustness?
- How can runtime adaptation be made safe enough for high-stakes autonomous systems?
- How should synthesis systems handle the gap between software-level descriptions and physical embodiment?
- When should a system prefer direct inference over synthesis, and how should confidence be calibrated?
- How can agents decide when to invent a new function versus reuse an existing one during reasoning?
- Can autonomous algorithm discovery reliably scale beyond toy domains like sorting to richer program synthesis settings?
- How should retrieval be structured so that it improves algorithm design without overfitting to irrelevant examples?
- What is the best way to combine retrieval, prompting, and compilation feedback in hardware synthesis workflows?

## See also

- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0099__towards-automated-knowledge-transfer-in-evolutionary-multitasking-via-large-lang]]
- [[summaries/bioinspired123d-modeling-d8307605]]
- [[summaries/sempipes-semantic-operators-dcf34ec2]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0244__successor-generator-planning-with-llm-generated-heuristics]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0277__efficient-and-programmable-exploration-of-synthesizable-chemical-space]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0288__tapas-are-free-training-free-adaptation-of-programmatic-agents-via-llm-guided-pr]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0299__synthesis-of-mass-spring-networks-from-high-level-code-descriptions]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0321__once-upon-an-input-reasoning-via-per-instance-program-synthesis]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0541__visual-agentic-ai-for-spatial-reasoning-with-a-dynamic-api]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0618__algopilot-fully-autonomous-program-synthesis-without-human-written-programs]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0673__optimizing-high-level-synthesis-designs-with-retrieval-augmented-large-language-]]
- [[concepts/program-synthesis]]
- [[concepts/algorithm-synthesis]]
- [[concepts/knowledge-transfer]]
- [[concepts/evolutionary-multitasking]]
- [[concepts/compositional-reasoning]]
- [[concepts/visual-reasoning]]
- [[concepts/embodied-agents]]
- [[concepts/autonomous-program-synthesis]]
- [[concepts/algorithm-discovery]]
- [[concepts/trajectory-language-models]]
- [[concepts/retrieval-augmented-generation]]
- [[concepts/high-level-synthesis]]
- [[concepts/compiler-optimization]]

See also: [[summaries/free-market-algorithm-4ef6527f]]

See also: [[summaries/ising-decomposition-algorithm-070cff7b]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0134__self-improving-language-models-for-evolutionary-program-synthesis-a-case-study-o]]

See also: [[summaries/arc-abstraction-atlas-a0cfa409]]

See also: [[summaries/llm-tool-compliance-1151b741]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0332__architect-in-the-loop-agentic-hardware-design-and-verification]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0354__automated-repair-of-openid-connect-programs-extended-version]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0376__scogen-scenario-centric-graph-based-synthesis-of-real-world-code-problems]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0387__logicpro-improving-complex-logical-reasoning-via-program-guided-learning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0398__automisty-a-multi-agent-llm-framework-for-automated-code-generation-in-the-misty]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0519__syntactic-and-semantic-control-of-large-language-models-via-sequential-monte-car]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0574__podagent-a-comprehensive-framework-for-podcast-generation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0629__game-development-as-human-llm-interaction]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0761__mkidgen3-energy-resolving-single-photon-counting-mkid-readout-on-an-rfsoc]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0860__opening-the-ai-black-box-program-synthesis-via-mechanistic-interpretability]]