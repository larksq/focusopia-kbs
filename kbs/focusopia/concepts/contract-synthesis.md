---
sources: [summaries/seed-scaled-proof-synthesis-280846b6.md, summaries/temporal-spec-mining-d37c8602.md, summaries/lmi-net-projection-layers-e33a0ffb.md, summaries/counting-ltl-synthesis-67655544.md, summaries/koopman-bilinear-control-030ddaf9.md, summaries/solution-nanoparticle-synthesis-c03c6a13.md, summaries/linear-algebraic-hypervisor-837f8c4a.md, summaries/novel-neural-architectures-64a96e99.md, summaries/tested-library-contracts-4fa5c64f.md]
brief: Automatic inference of specifications strong enough for verification or synthesis.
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

# Contract Synthesis

## Concept
Contract synthesis is the automatic generation of method, API, system-level, or trace-level specifications that are strong enough to support verification or synthesis while remaining consistent with an implementation, model, or observed behavior. Instead of hand-writing contracts, a system infers them from program structure, proof obligations, testing evidence, execution traces, or formal dynamics.

This concept sits at the intersection of [[concepts/symbolic-reasoning]], [[concepts/compositional-reasoning]], [[concepts/abstraction-learning]], and [[concepts/llm-hybrid-reasoning]]. It is especially useful when verifying client code that depends on complex libraries, compressing large structured reasoning problems into tractable forms, or using LLMs to generate specifications for difficult programs.

## Why it matters
In traditional verification, contracts are assumed to be given. Contract synthesis removes that burden by learning or deriving specifications that are:

- **sound enough for proof** of the client program or synthesized controller,
- **realistic enough to survive testing** against an implementation,
- **structured enough to scale** to large state spaces or many interacting components,
- and sometimes **context-specific**, meaning they only need to hold in a particular usage context.

This makes verification and synthesis more scalable for real software and control systems that interact with large, partially opaque, or combinatorially complex components.

## Key forms of synthesized contracts
### Modular contracts
These are library or component specifications intended to hold broadly across usages. In verification settings, modular contracts are strong enough to support reasoning about client code without reanalyzing the implementation.

### Contextual contracts
A contextual contract is a weaker, client-relative specification that only needs to hold in the context of a particular client program. These are often simpler to infer than fully general modular contracts.

### System-level temporal contracts
In control, reactive systems, and multi-agent synthesis, contracts may appear as temporal-logic specifications over system behavior. These specifications can sometimes be discovered, mined, or compressed into forms that make synthesis tractable at scale.

### Data-aware temporal contracts
A newer direction extends contract synthesis beyond Boolean event abstractions to richer datatypes. Rather than only tracking whether an event happened, the synthesizer learns how values change and how those updates interact temporally. This supports contracts that describe both **data transformations** and **temporal ordering**.

### LLM-generated specifications
LLM-based contract synthesis treats specification generation itself as a reasoning problem. Instead of manually encoding contracts, the system uses an LLM to draft candidate specifications and then filters them using verification, static analysis, or logical reasoning. The challenge is that complex control flow can make it hard for an LLM to capture complete substructure-level behavior, and verification pipelines may reject correct candidates too aggressively.

## How contract synthesis works in the source documents
The paper [[summaries/tested-library-contracts-4fa5c64f]] presents a counterexample-guided framework in which:

1. a synthesizer proposes candidate contracts,
2. a constraint solver checks whether they are sufficient for verification,
3. a testing engine checks whether the implementation is consistent with those contracts,
4. counterexamples refine both the contracts and the client invariants.

The method also infers **inductive invariants** for the client program, since contract synthesis alone is not enough to prove correctness.

The paper [[summaries/counting-ltl-synthesis-67655544]] extends the same general idea of discovering useful specification structure, but in a stochastic control setting. There, the specification is a counting temporal logic formula over homogeneous multi-agent systems, and the key result is that satisfaction probabilities admit a **structured tensor decomposition** via a deterministic finite automaton (DFA). That structure enables a **dual-tree-based value iteration** scheme that reduces redundant dynamic-programming work.

The paper [[summaries/temporal-spec-mining-d37c8602]] broadens contract synthesis in a different direction: it mines specifications directly from execution traces using richer data abstractions. It uses [[concepts/sygus|Syntax Guided Synthesis (SyGuS)]] to establish candidate functions over traces, then formalizes **TSL$_f$**, a finite-prefix interpretation of [[concepts/temporal-stream-logic|Temporal Stream Logic (TSL)]]. This extends [[concepts/ltlf|LTL$_f$]] with first-order predicates and functional updates, allowing the mined contract to express both how data changes and when those changes occur. The result is a unified procedure for learning **data transformations** and **temporal specifications**, with strong empirical gains in sample efficiency on generalized reactive-program synthesis tasks.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0207__enhancing-llm-based-specification-generation-via-program-slicing-and-logical-del]] adds an LLM-centric formulation of contract synthesis. Its method, **SLD-Spec**, combines **program slicing** with **logical deletion** to improve specification generation on complex programs. Slicing decomposes a target function into smaller code fragments so the LLM can infer more localized and complete specifications. Logical deletion then uses LLM reasoning to filter candidate specifications, preserving those that are logically correct instead of discarding them too early through brittle verification. The paper reports that slicing primarily improves **relevance** and **completeness**, while logical deletion boosts **verification success**. This is a useful pattern for contract synthesis because it separates the problem of generating good candidates from the problem of validating them.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0405__preguss-it-analyzes-it-specifies-it-verifies]] extends contract synthesis toward scalable formal verification of large software and hardware systems. **Preguss** is a modular framework for automating the generation and refinement of formal specifications by combining static analysis with deductive verification. It uses **potential runtime error (RTE)-guided** construction and prioritization of verification units to break large problems into manageable pieces, then applies **LLM-aided synthesis of interprocedural specifications** within each unit. This makes the specification problem more fine-grained and reduces the burden of inferring complex cross-procedural behavior. Preguss is therefore a strong example of contract synthesis as a decomposition-and-refinement pipeline for real-world verification workloads.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0823__enchanting-program-specification-synthesis-by-large-language-models-using-static]] adds another important LLM-based design point: **AutoSpec**. AutoSpec synthesizes specifications for full program verification by combining **static analysis**, **program verification**, and **LLMs** in an iterative loop. It targets programs that are beyond the reach of narrower invariant synthesis methods, including those with arrays, pointers, nested loops, and function calls. Its pipeline uses decomposition to focus the model on smaller pieces of code, then validates each candidate specification after every round to prevent error accumulation. This makes AutoSpec a concrete example of how contract synthesis can be made more reliable by interleaving generation with formal checking.

## Core techniques
Different instantiations of contract synthesis rely on different technical engines, including:

- **generalizing CHC solvers**,
- **ICE learning algorithms**,
- **counterexample-guided refinement loops**,
- **DFA-based specification compilation**,
- **tensor decomposition** of structured probabilities,
- **tree-structured dynamic programming** or value iteration,
- **SyGuS-driven function discovery**,
- **finite-trace temporal logics with data updates**,
- **program slicing** for decomposition,
- **RTE-guided verification-unit prioritization**,
- **static analysis-guided decomposition**,
- **round-by-round validation** of candidate contracts,
- and **LLM-based logical filtering** of candidate specifications.

These techniques allow systems to generalize from failures and gradually converge on useful specifications or compressed representations.

## Practical significance
Contract synthesis is valuable when:

- library implementations are too complex to model manually,
- APIs lack reliable specifications,
- verification must work with large codebases,
- a client only depends on a narrow behavioral slice of a component,
- a system benefits from structured temporal abstractions,
- or one wants to combine symbolic reasoning with empirical testing or LLM-based specification drafting.

The newer trace-mining result shows that the same philosophy also applies when specifications are not written in advance at all: if a system exhibits stable data-aware behavior, mining that structure can produce contracts that are both expressive and efficient enough to drive synthesis. The LLM-based results show complementary paths: if the challenge is generating specifications from complex code, decomposition plus logical filtering or validation can make the inference process more reliable. Preguss adds a third pattern: when the verification target is large and interprocedural, automatically prioritizing verification units and synthesizing unit-level specifications can make contract synthesis scalable enough for practical formal verification.

## Related concept families
- [[concepts/symbolic-reasoning]]
- [[concepts/compositional-reasoning]]
- [[concepts/abstraction-learning]]
- [[concepts/specification-inference]]
- [[concepts/test-guided-verification]]
- [[concepts/invariant-synthesis]]
- [[concepts/program-synthesis]]
- [[concepts/correct-by-design-synthesis]]
- [[concepts/counting-temporal-logic]]
- [[concepts/multi-agent-systems]]
- [[concepts/deterministic-finite-automata]]
- [[concepts/tensor-decomposition]]
- [[concepts/sygus]]
- [[concepts/temporal-stream-logic]]
- [[concepts/ltlf]]
- [[concepts/temporal-logic]]
- [[concepts/reactive-program-synthesis]]
- [[concepts/program-slicing]]
- [[concepts/llm-hybrid-reasoning]]
- [[concepts/logical-reasoning]]
- [[concepts/static-analysis]]
- [[concepts/deductive_verification]]
- [[concepts/interprocedural-analysis]]
- [[concepts/runtime-error-detection]]
- [[concepts/scalable-program-verification]]
- [[concepts/program-verification]]
- [[concepts/large-language-models]]

## Source anchors
Primary example: [[summaries/tested-library-contracts-4fa5c64f]]

Related synthesis-compression example: [[summaries/counting-ltl-synthesis-67655544]]

Data-aware mining example: [[summaries/temporal-spec-mining-d37c8602]]

LLM-based specification generation example: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0207__enhancing-llm-based-specification-generation-via-program-slicing-and-logical-del]]

Scalable verification example: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0405__preguss-it-analyzes-it-specifies-it-verifies]]

Static-analysis-guided LLM synthesis example: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0823__enchanting-program-specification-synthesis-by-large-language-models-using-static]]

## Summary
Contract synthesis automates the discovery of specifications that make verification or synthesis possible, often by combining symbolic solvers, testing, execution-trace mining, static analysis, and counterexample-guided refinement. In verification settings, this means inferring modular or contextual library contracts that are strong enough to prove a client program correct. In control and reactive-system settings, the same broader idea appears as extracting structured temporal specifications that can be compressed into efficient algorithms for correct-by-design synthesis. More recently, contract synthesis has expanded to mine data-aware temporal contracts from traces, unify function discovery and temporal specification learning, support LLM-based specification generation through program slicing and logical deletion, scale formal verification through Preguss-style unit prioritization plus interprocedural specification synthesis, and synthesize specifications for complex programs by interleaving static analysis, decomposition, LLM generation, and validation in AutoSpec.

See also: [[summaries/novel-neural-architectures-64a96e99]]

See also: [[summaries/linear-algebraic-hypervisor-837f8c4a]]

See also: [[summaries/solution-nanoparticle-synthesis-c03c6a13]]

See also: [[summaries/koopman-bilinear-control-030ddaf9]]

See also: [[summaries/lmi-net-projection-layers-e33a0ffb]]

See also: [[summaries/seed-scaled-proof-synthesis-280846b6]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0328__hyperqb-a-bounded-model-checker-for-hyperproperties]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0471__syntactic-effectful-realizability-in-higher-order-logic]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0636__guaranteed-bounds-on-posterior-distributions-of-discrete-probabilistic-programs-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0746__sound-and-complete-witnesses-for-template-based-verification-of-ltl-properties-o]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-02:contract-synthesis.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-02)

# Contract Synthesis

Contract synthesis is the process of turning informal requirements, analysis results, examples, or domain descriptions into precise formal contracts that can be used for verification, reasoning, reuse, and safe control.

## What it is

A contract specifies what a system component assumes and guarantees. In a contract-synthesis workflow, a system helps produce these specifications automatically or semi-automatically from text, examples, prior artefacts, analysis outputs, or control objectives. The goal is to reduce the manual burden of writing formal specifications while improving consistency, scalability, and downstream verifiability.

Contract synthesis can operate at different granularities:

- **Whole-system synthesis**, where an LLM or symbolic system tries to infer a complete specification from a broad requirement.
- **Unit-level synthesis**, where the problem is decomposed into smaller verification units and contracts are generated locally.
- **Interprocedural synthesis**, where contracts must capture behavior that spans multiple functions or modules.
- **Safety-policy synthesis**, where informal safety requirements are translated into machine-checkable constraints for control, planning, or runtime supervision.
- **Scientific-system synthesis**, where natural-language instructions are converted into formal specifications for applied mathematical or physical systems such as PDE controllers.
- **Data-driven control synthesis**, where contracts over reachable behavior, stability, or contraction are derived from measurements and then used to synthesize controllers under uncertainty.
- **Reactive synthesis for program control flow**, where a temporal specification is compiled into an executable state machine, as in smart contract synthesis.

The recent Preguss framework in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0142__a-tale-of-1001-loc-potential-runtime-error-guided-specification-synthesis-for-ve]] highlights a particularly scalable pattern: use analysis to identify likely error-prone units, then synthesize and refine contracts at the unit level with LLM assistance.

The PDE-Controller paper in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0472__pde-controller-llms-for-autoformalization-and-reasoning-of-pdes]] extends the same idea into applied mathematics and control. There, LLMs transform informal natural-language instructions into formal specifications for PDE-governed systems, then use reasoning and planning to improve control utility. This shows that contract synthesis is not limited to software verification: it can also produce formal control specifications that bridge language, symbolic reasoning, and physical system behavior.

The sum-of-squares controller synthesis paper in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0560__sum-of-squares-data-driven-robustly-stabilizing-and-contracting-controller-synth]] adds another important control-theoretic angle. It uses data from a high-quality sensing regime to identify uncertainty and then synthesizes a robustly contracting controller online during low-quality sensing periods. Here the "contract" is not a software assume-guarantee statement, but a formal guarantee about trajectory contraction and bounded deviation under data scarcity. This expands contract synthesis toward [[concepts/data-driven-control]], [[concepts/robust-control]], and [[concepts/contractive-systems]], where synthesized specifications directly support safe operation in uncertain environments.

The soft-robotics paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0340__safe-autonomous-environmental-contact-for-soft-robots-using-control-barrier-func]] extends the idea beyond software specs into embodied systems. It maps a force-limit requirement into a safe set of robot tip positions and then uses a quadratic program with **[[concepts/control-barrier-functions]]** to enforce that safety contract during contact. In this setting, the synthesized or derived contract is not an assume-guarantee relation over program behavior alone, but a formally verifiable constraint over motion, force, and environment interaction. That makes contact safety a concrete example of how contract synthesis can support **[[concepts/safe-control]]** and **[[concepts/formal-verification]]** in robotics.

The smart-contract synthesis paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0978__reactive-synthesis-of-smart-contract-control-flows]] adds a complementary software angle. It uses reactive synthesis over an extension of temporal stream logic (TSL) with universally quantified parameters to specify both the temporal control flow and the data flow of a contract. The method first synthesizes a finite representation of an infinite-state system and then splits it into a compact hierarchical architecture that can be implemented in Solidity. This is a clear example of contract synthesis as **reactive synthesis**: the formal specification is not only a description of behavior, but also a blueprint for generating executable control logic.

Taken together, these works place contract synthesis at the boundary between [[concepts/formal-methods]] and [[concepts/machine-learning]], with a strong emphasis on structured reasoning, scalable decomposition, autoformalization, uncertainty-aware control, temporal specification, and safety-aware specification generation.

## Why it matters

Formal verification is powerful, but creating specifications by hand is often slow, expert-driven, and difficult to maintain. Contract synthesis addresses this bottleneck by:

- converting informal requirements into machine-checkable form,
- lowering the cost of adopting formal methods,
- making verification workflows more scalable,
- improving the handling of large codebases where long-context reasoning is brittle,
- enabling later reuse of synthesized contracts across related systems,
- extending formal specification into safety-critical control settings,
- supporting data-driven robust control when sensing quality changes over time,
- and generating executable control flow for systems such as smart contracts.

This is especially important when requirements are distributed across many modules, when a system has interprocedural dependencies that are hard to express manually, when safe physical interaction must be guaranteed by construction, when controllers must remain stable and contracting despite intermittent sensing, or when the control logic of a program must be synthesized from a temporal specification rather than written by hand.

## In the source documents

The short VERIFAI2026 paper on [[summaries/infused-formal-reasoning-7298c1aa]] presents contract synthesis as one of three pillars of **Learning-Infused Formal Reasoning (LIFR)**. In that vision:

- learning methods are used to infer contracts from natural-language requirements,
- the resulting contracts support formal verification workflows,
- and synthesized specifications become part of a reusable knowledge base rather than isolated artifacts.

The Preguss paper adds a complementary scaling strategy. Rather than attempting to synthesize a full specification for a large system in one shot, it uses **potential runtime error (RTE)** guidance to construct and prioritize verification units, then applies LLM-aided specification synthesis locally. This shows how contract synthesis can become practical for real-world programs with over a thousand lines of code when paired with decomposition and static analysis.

The PDE-Controller paper shows a parallel pattern in scientific and engineering control. It builds a pipeline around datasets, math-reasoning models, and evaluation metrics so that LLMs can:

- map informal instructions to formal PDE specifications,
- reason about those specifications,
- and synthesize useful control actions.

In this setting, the synthesized contract is not just a software assumption-guarantee pair; it is a formal interface between language and a PDE-constrained control system. That makes PDE-Controller a strong example of contract synthesis for [[concepts/autoformalization]], [[concepts/program-synthesis]], and [[concepts/symbolic-reasoning]] in scientific applications.

The soft-robotics paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0340__safe-autonomous-environmental-contact-for-soft-robots-using-control-barrier-func]] extends the idea into embodied safety. It derives a safety envelope from a force requirement and then enforces it with control barrier functions. This demonstrates a contract synthesis pattern where informal physical safety requirements become executable constraints on robot behavior.

The sum-of-squares controller synthesis paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0560__sum-of-squares-data-driven-robustly-stabilizing-and-contracting-controller-synth]] adds a complementary pattern for uncertain control systems. It synthesizes a controller from data collected in a reliable sensing regime, then uses that information to preserve contraction and limit deviation when sensor quality drops. The result is a formal control contract over state evolution that can be enforced online, showing that contract synthesis can also serve [[concepts/data-driven-control]], [[concepts/robust-control]], [[concepts/contractive-systems]], and [[concepts/optimization-based-control]] in intermittently observed systems.

The smart-contract synthesis paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0978__reactive-synthesis-of-smart-contract-control-flows]] adds a software-logic counterpart to these control applications. It shows how a temporal specification can be compiled into a Solidity state machine via a finite hierarchical architecture. This is valuable because it demonstrates a contract synthesis pipeline where the synthesized artifact is not merely a specification for later checking, but an executable control-flow implementation generated from the contract itself. That makes the work especially relevant to [[concepts/reactive-synthesis]], [[concepts/temporal-logic]], [[concepts/formal-methods]], and [[concepts/solidity]].

Taken together, these works show contract synthesis as a reusable bridge between natural language, program structure, symbolic reasoning, temporal logic, measured data, and executable constraints.

## Key characteristics

- **Input:** natural-language requirements, informal design notes, examples, analysis results, sensor data, temporal specifications, or other human-written descriptions
- **Output:** formal contracts, safety constraints, contraction guarantees, state-machine implementations, or specification fragments
- **Role in workflow:** bridges human intent and machine-verifiable logic
- **Scaling strategy:** local synthesis, prioritization of verification units, interprocedural refinement, temporal decomposition, and data-guided control synthesis
- **Safety extension:** maps high-level safety goals into enforceable controller or runtime constraints
- **Scientific extension:** maps informal control objectives into formal PDE or dynamics specifications
- **Uncertainty-aware extension:** derives robust guarantees from measurements and uses them when sensors degrade
- **Reactive extension:** compiles temporal contracts into executable control-flow architectures
- **Quality goals:** correctness, interpretability, and usability in downstream verification or implementation

## Related ideas

Contract synthesis is closely related to:

- [[concepts/formal-methods]] — the broader verification ecosystem that uses contracts
- [[concepts/symbolic-reasoning]] — structured inference and logic-based specification
- [[concepts/program-synthesis]] — generating formal artifacts from higher-level intent
- [[concepts/autoformalization]] — translating informal statements into formal specifications
- [[concepts/artefact-reuse]] — reusing synthesized contracts and proofs across systems
- [[concepts/semantic-foundations]] — ensuring synthesis is grounded in rigorous semantics
- [[concepts/interprocedural-reasoning]] — contracts that summarize behavior across function boundaries
- [[concepts/static-analysis]] — analysis used to prioritize and decompose verification work
- [[concepts/task-decomposition]] — splitting large verification problems into manageable units
- [[concepts/llm-aided-formal-methods]] — LLM-supported specification generation and refinement
- [[concepts/control-barrier-functions]] — enforcing formal safety constraints in control systems
- [[concepts/safe-control]] — synthesizing controllers that satisfy safety specifications
- [[concepts/soft-robotics]] — physical systems where contact safety can be specified and enforced
- [[concepts/pde-control]] — control of systems governed by partial differential equations
- [[concepts/scientific-reasoning]] — formalizing and solving applied-math and engineering problems
- [[concepts/data-driven-control]] — controller synthesis from measured data
- [[concepts/robust-control]] — control under uncertainty and model mismatch
- [[concepts/contractive-systems]] — systems designed to contract trajectories and bound deviation
- [[concepts/optimization-based-control]] — control synthesized through optimization programs such as SOS or QP
- [[concepts/reactive-synthesis]] — generating executable systems from temporal specifications
- [[concepts/temporal-logic]] — logic for specifying behavior over time
- [[concepts/solidity]] — implementation target for smart contract synthesis

## Practical significance

If contract synthesis becomes reliable, it can help make formal verification more accessible to non-specialists and more effective for large-scale systems. It is especially valuable in safety-critical settings where requirements change frequently and manual re-specification becomes expensive.

The strongest emerging pattern is not just synthesizing a contract, but synthesizing the right contract at the right abstraction level. Analysis-guided decomposition, as in Preguss, suggests a path toward practical verification for large codebases without requiring the entire system to fit into a single model prompt or proof context. In PDE control, the same idea appears as transforming an informal instruction into a formal specification that can guide reasoning and planning, showing that contract synthesis can also serve scientific and engineering systems where correctness must interact with utility.

In robotics, the same idea appears as transforming a force bound into a safety envelope and then enforcing it with a controller, showing that contract synthesis can also serve embodied agents and contact-rich tasks. In data-driven control, the same pattern appears as learning a robust model from high-quality data and then synthesizing a contracting controller that preserves tight bounds when sensing degrades. In smart contracts, the pattern appears again as synthesizing control flow from temporal logic and compiling it into Solidity, showing that contract synthesis can directly generate executable program structure.

Across these domains, contract synthesis is becoming a general interface between natural language, formal reasoning, temporal logic, measured data, and executable constraints.

## See also

- [[summaries/infused-formal-reasoning-7298c1aa]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0142__a-tale-of-1001-loc-potential-runtime-error-guided-specification-synthesis-for-ve]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0340__safe-autonomous-environmental-contact-for-soft-robots-using-control-barrier-func]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0472__pde-controller-llms-for-autoformalization-and-reasoning-of-pdes]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0560__sum-of-squares-data-driven-robustly-stabilizing-and-contracting-controller-synth]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0978__reactive-synthesis-of-smart-contract-control-flows]]
- [[concepts/formal-methods]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/autoformalization]]
- [[concepts/control-barrier-functions]]
- [[concepts/safe-control]]
- [[concepts/reactive-synthesis]]
- [[concepts/temporal-logic]]
- [[concepts/solidity]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0615__safety-index-synthesis-with-state-dependent-control-space]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0681__synthesizing-tight-privacy-and-accuracy-bounds-via-weighted-model-counting]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0714__ctl-verification-and-synthesis-using-existential-horn-clauses]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0736__predictable-and-performant-reactive-synthesis-modulo-theories-via-functional-syn]]
