---
sources: [summaries/recursive-sketch-synthesis-ac2b3cc2.md, summaries/clarify-first-cad-agents-cfd6b87d.md, summaries/ens-cgp-geometry-447a6b49.md, summaries/tree-automata-repair-9408b6d8.md, summaries/tablenet-autonomous-tables-47d88d5e.md, summaries/value-driven-drafting-memory-1f2ce03b.md]
brief: Reusable structures learned from experience that shrink search and improve generalization.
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

# Learned Abstractions

## Overview
Learned abstractions are reusable higher-level structures that a system discovers from experience to make difficult problems easier to solve. Rather than operating only on low-level primitives, the model learns compact building blocks, patterns, intermediate representations, memory organization schemes, search policies, operator families, proof scaffolds, synthetic task generators, structured world models, or domain-specific decision rules that shrink the search space and improve generalization.

This concept appears whenever raw action spaces are too large, too brittle, or too constrained for efficient reasoning. By learning abstractions, a system can move from exhaustive search over tiny steps to composition over meaningful chunks of structure.

In some domains, the abstraction is an explicit operator or macro, such as a gadget or composite gate. In others, it is a learned retrieval policy, memory organization strategy, grammar transformation, data-generation pattern, representational reframing, proof template, planning scaffold, verification contract, or structured world model that makes better examples easier to produce, retrieve, infer, or certify at the right time. Both are forms of structure learned from experience that simplify future search.

A related but slightly different form of abstraction comes from inference theory itself: the system may not learn a new operator, but instead learn a better representation of the posterior or latent structure. For example, [[summaries/ens-cgp-geometry-447a6b49]] presents Ensemble-Conditional Gaussian Processes (Ens-CGP) as a way to separate representation from computation. There, the key abstraction is the conditional Gaussian law: Kalman filters, EnKF variants, MAP estimation, and RKHS-regularized regression are treated as different computational realizations of the same underlying object. This is another instance of learned abstraction in a broad sense, because the method organizes inference around a higher-level geometric representation rather than a single procedural algorithm.

The same pattern appears in systems-code synthesis. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0194__tritonrl-training-llms-to-think-and-code-triton-without-cheating]] describes TritonRL, which learns an abstraction over kernel writing by separating high-level reasoning about the kernel from low-level Triton implementation through Hierarchical Reward Decomposition. Instead of treating code generation as one flat sequence, the system learns a staged structure for thinking and coding. That makes the synthesis process more robust to reward hacking and easier to optimize for correctness and performance. In this sense, the abstraction is not just the final program, but the internal decomposition that guides how the program is formed.

A more recent example extends this pattern to formal synthesis under logic constraints. [[summaries/recursive-sketch-synthesis-ac2b3cc2]] synthesizes recursive programs from mixed-quantifier first-order properties by using Skolemization to reduce the problem to \forall^*-synthesis and then solving it with sketching, enumerative search, and counterexample-guided pruning. Here, the abstraction is the **sketch**: a constrained program shape that stands in for a huge family of candidate programs. The method also learns syntactic constraints from counterexamples and uses prophylactic pruning to avoid invalid candidates altogether. This is a strong example of learned abstraction in symbolic synthesis because the system does not merely search over programs; it learns how to restrict the search space into a smaller, more structured space of valid recursive programs and witness-generating functions. The abstraction is thus both representational and procedural: it shapes what can be generated and how the solver explores it.

Another important example comes from high-level synthesis. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0260__dapo-design-structure-aware-pass-ordering-in-high-level-synthesis-with-graph-con]] describes DAPO, which learns a **design-structure-aware** abstraction for pass ordering in HLS. Instead of relying on a fixed compiler policy, it extracts semantics from control-flow and data-flow graphs, learns graph embeddings with contrastive learning, estimates hardware metrics with an analytical model, and then uses reinforcement learning to choose pass orderings. Here, the learned abstraction is the graph-based representation of the design and the policy over optimization sequences it enables. DAPO shows that abstractions are not only about representing solutions; they can also represent the *search process* itself, letting the compiler reason about which transformations are most promising for a specific hardware design. This is a strong example of [[concepts/graph-representation-learning]] and [[concepts/reinforcement-learning]] working together to create a reusable decision structure for [[concepts/high-level-synthesis]] and [[hardware-aware learning]].

PoE-World adds another important dimension: learned abstractions can be composed into a **world model**. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0293__poe-world-compositional-world-modeling-with-products-of-programmatic-experts]] proposes representing environment dynamics as an exponentially weighted product of programmatic experts synthesized by LLMs. Instead of learning one monolithic predictor, the system combines multiple structured experts into a compositional model that can be updated from sparse observations. This extends the learned-abstraction idea from macros, sketches, and policies to **source-code world models**: reusable program fragments become the building blocks of a model-based planner. The result is a more interpretable and sample-efficient abstraction for complex stochastic environments, including Atari Pong and Montezuma’s Revenge.

A useful control-theoretic counterpart appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0315__technical-report-for-dissipativity-learning-in-reproducing-kernel-hilbert-space]]. That report learns dissipativity certificates in a reproducing kernel Hilbert space by representing storage and supply-rate functions as Hilbert-Schmidt operators on kernel features. The abstraction here is not a macro or a sketch, but a **kernelized operator representation** of a system property that unifies stability, passivity, and finite \(L_2\) gain. By turning dissipativity learning into a convex problem via the representer theorem, the method learns a reusable mathematical structure that supports certification, generalization bounds, and model-free control analysis. This broadens the concept of learned abstractions beyond synthesis and planning into certified system identification and [[operator-learning]], where the learned object is a function-space representation that makes verification tractable.

PolyVer adds a complementary systems-verification angle. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0337__polyver-a-compositional-approach-for-polyglot-system-modeling-and-verification]] shows that abstractions can also mediate **verification across languages**. Instead of translating a polyglot system into one common formalism, PolyVer models the system as a transition system and then uses synthesized pre/post-condition contracts to abstract language-specific update functions implemented in languages such as C or Rust. Those contracts are generated by synthesis oracles, validated by language-specific verifiers such as CBMC and Kani, and then used by a model checker such as UCLID5 to verify the system-level property. This is a particularly important instance of learned abstraction because the abstraction is not only a compressed representation of behavior; it is also a verification interface between heterogeneous program fragments. The contracts are learned or synthesized, but they function as reusable proof objects that let local verifiers and global model checking work together. PolyVer also combines [[cegar]] and [[cegis]], showing that learned abstractions can be refined in tandem with synthesized witnesses until either the property is proven or a true counterexample is found.

Parameterized synthesis adds a different but closely related flavor of abstraction. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0425__parameterized-infinite-state-reactive-synthesis]] proposes synthesizing **parameterized infinite-state systems** from parameterized temporal logic specifications. The key abstraction is a **parameterized program** that generalizes several concrete synthesized instances into a single reusable system. The method uses a counterexample-guided loop: synthesize concrete systems for small parameter values, generalize them into a parameterized program, form a proof candidate with an invariant and ranking function, and check consistency. If the proof fails, the counterexample identifies a new parameter value and the loop continues.

This is a particularly clear example of learned abstraction because the system does not only learn a program; it learns a **family of programs**. Anti-unification captures common structure across instances, while syntax-guided synthesis expresses the differences as functions of the parameters. In that sense, the abstraction is both structural and semantic: it compresses multiple behaviors into one symbolic template while preserving enough detail to prove correctness. This makes parameterized synthesis a natural extension of abstraction learning in symbolic reasoning, since the learned object is explicitly designed to support both reuse and formal proof.

A newer example sharpens the same theme for advanced math. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0436__executable-functional-abstractions-inferring-generative-programs-for-advanced-ma]] introduces **Executable Functional Abstractions (EFAs)**: parameterized programs that encode the structure of a math problem class and can generate new related instances. The paper treats EFA inference as a program-synthesis problem and proposes **EFAGen**, which searches over LLM-sampled candidate programs and uses executable unit tests as validity checks and reward signals. This is especially relevant to learned abstractions because the abstraction is not just a hidden representation or a reusable macro; it is a **generative program** that captures a problem family. EFAGen shows that these abstractions can be inferred automatically for advanced math, produce faithful and learnable problem variations, and support harder/easier variant generation as well as data generation. In this setting, the abstraction is simultaneously a solver aid, a stress-test generator, and a training signal for improving the model that writes abstractions in the first place.

A new ARC-focused example makes the representational side of learned abstractions especially concrete. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0447__tackling-the-abstraction-and-reasoning-corpus-with-vision-transformers-the-impor]] shows that a standard Vision Transformer fails dramatically on ARC-style visual reasoning tasks even with very large supervised datasets. The failure is not mainly about data scarcity; it points to a missing abstraction over **2D structure**, **objectness**, and **positional relations**. The proposed ViTARC architecture repairs this by using pixel-level inputs, spatially aware tokenization, and object-based positional encodings derived from automatic segmentation. In this case, the learned abstraction is a better internal representation of the grid world itself: the model must discover how to encode objects and positions so that the mapping from input grid to output grid becomes learnable. This is a strong example of learned abstraction because the key improvement comes from changing the representation so that the right structured transformation becomes visible to the model. It also connects learned abstractions to [[visual-reasoning]], [[abstract-reasoning]], and [[concepts/program-synthesis]] in ARC-like settings.

ArcPro extends this idea from 2D grid reasoning into sparse 3D perception. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0568__arcpro-architectural-programs-for-structured-3d-abstraction-of-sparse-points]] introduces **architectural programs** as a DSL for hierarchically representing buildings and converting them into meshes. The model learns to map sparse and low-quality point clouds to structured programs through an encoder-decoder architecture: a 3D convolutional encoder extracts point features, and a transformer decoder autoregressively predicts tokenized programs. The training data are synthesized through a feedforward procedural pipeline so the network can learn the inverse mapping at inference time. ArcPro shows that learned abstraction can be a **structured geometric program** rather than only a symbolic sketch or a latent concept. Here, the abstraction organizes 3D shape into hierarchical building parts, enabling efficient reconstruction, plausible abstractions, and potential extension to multi-view images and natural language. This makes ArcPro a strong bridge between [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[3d-abstraction]] for sparse perception.

The same abstraction pattern appears even more explicitly in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0678__learning-to-solve-abstract-reasoning-problems-with-neurosymbolic-program-synthes]]. That paper presents **TransCoder**, a neurosymbolic program synthesis system for abstract reasoning problems. Its key abstraction is a **typed DSL** used to represent solutions transparently and to support feature engineering for reasoning. The system also learns from its own failures: programs that do not solve tasks are reused to generate new synthetic tasks with known solutions, which are then added to a supervised training set. This is an especially strong instance of learned abstraction because the abstraction is not only a reusable program form; it is also a **task generator** that expands the training distribution. In ARC-style settings, that means the model can progressively train on tens of thousands of synthetic problems while keeping the solution programs inspectable and verifiable. TransCoder thus shows that abstractions can be used both to solve and to create the problems needed for future learning.

A fresh SLAM example broadens learned abstraction beyond synthesis and reasoning tasks into robotics perception. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0711__a-neurosymbolic-approach-to-adaptive-feature-extraction-in-slam]] proposes **nFEX**, a neurosymbolic program synthesis approach for adaptive feature extraction in SLAM. The method combines a domain-specific language with symbolic reasoning to choose the most suitable feature extractor, while learning tunes the extractor parameters. Rather than synthesizing a full SLAM stack, it focuses on the feature extraction module, using encoded domain knowledge about feature attributes and performance tradeoffs. This is an especially clear case of learned abstraction because the system learns a **decision structure** over perception choices: it abstracts over raw image features and selects a feature-extraction strategy that is better suited to the environment. The reported gains are substantial, with pose-error reductions of up to 90% versus ORB and 66% versus SIFT, suggesting that the learned abstraction is not just more elegant, but materially improves adaptability in novel environments. This connects learned abstractions to [[neurosymbolic-systems]], [[concepts/adaptive-systems]], and [[domain-specific-languages]] in safety-critical perception pipelines.

The newest relevant addition is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0777__bayesian-program-learning-by-decompiling-amortized-knowledge]]. It extends DreamCoder by **decompiling amortized knowledge** from the neural search policy back into the library-learning process. DreamCoder already learns abstractions by using a neural policy to reduce search breadth and a program library to reduce search depth. This paper closes the loop: the same learned policy that guides search is used as evidence for which program components should be added to the library. In other words, the system learns abstractions not only from successful programs, but also from the structure implicit in the search policy itself.

This is a particularly important example of learned abstraction because it makes abstraction discovery more directly tied to inference. The neural policy’s amortized knowledge is no longer only a search accelerator; it becomes a source of reusable program parts. That means the model can improve both how it searches and what it searches with. The result is stronger amortized inference, faster domain proficiency, and better generalization, especially when only a few example solutions are available. This paper is a strong bridge between [[concepts/amortized-inference]], [[concepts/program-synthesis]], and [[concepts/symbolic-reasoning]] because it turns search heuristics into learned symbolic structure.

## Why They Matter
Learned abstractions are useful when:
- the task has a huge combinatorial search space
- low-level actions are too weak or inefficient
- the environment has recurring structure that can be reused
- generalization depends on discovering stable intermediate concepts
- the system must balance flexibility with constraints
- the solver needs to improve from cold start without full retraining
- data itself must be generated or organized in a structured way to support learning
- ambiguous or underspecified symbolic systems need user-guided repair rather than ad-hoc fixes
- inference methods need a representation that unifies several computational procedures under one mathematical object
- long-horizon synthesis needs a split between reasoning and implementation so credit assignment becomes tractable
- formal program synthesis benefits from sketches, counterexamples, and pruning to keep recursive search tractable
- compiler-style optimization benefits from structure-aware search over transformations rather than fixed heuristics
- hardware compilation needs design-specific decisions that depend on program semantics and metric prediction
- world models need compositional structure so they can be learned from few observations and reused for planning
- control and verification problems need a representation that supports convex certification and generalization guarantees
- heterogeneous software systems need a reusable abstraction layer that connects local verifiers to global model checking
- parameterized families of systems need a symbolic template that can generalize concrete solutions across environment settings while remaining provable
- advanced math problem families need executable generators that can be inferred automatically rather than hand-engineered
- model-written abstractions need to be faithful enough to create useful harder or easier variants for training and evaluation
- visual reasoning systems need 2D, object-centric, and positional structure rather than flat image tokenization
- sparse 3D reconstruction needs a hierarchical program representation that can recover structure from incomplete geometry
- abstract reasoning systems need a typed solution language that can also generate new training tasks from failures
- robotics perception systems need a structured decision layer that selects among classical operators while still adapting to new environments
- amortized search policies can themselves be mined for reusable symbolic structure, as in DreamCoder-style library learning

They often serve as a bridge between brute-force search and symbolic structure. In that sense, they are closely related to [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], [[concepts/compositional-reasoning]], and [[memory-based-reasoning]]. They also matter for structured data problems such as [[table-structure-recognition]], where the right abstraction may be a reusable layout pattern rather than a single solved instance. They also show up in formal language tooling, where abstractions can encode precedence, associativity, or syntax repair patterns in a way that is both learnable and sound. And in probabilistic inference, abstractions can unify several estimators or solvers as different computations over the same conditional law, as in [[summaries/ens-cgp-geometry-447a6b49]].

In RL-based code synthesis, learned abstractions can also be the difference between brittle token-level optimization and reliable domain adaptation. TritonRL shows that a model can learn an abstraction over kernel construction that includes verification, reasoning, and implementation stages. That is a useful pattern for [[hardware-aware learning]] and specialized [[code generation]] tasks where correctness constraints are strict and reward signals are easy to game.

In recursive synthesis from sketches, learned abstraction serves a slightly different but related role: it constrains the program space so the solver can reason compositionally about recursive structure while preserving logical obligations. Instead of discovering a macro after the fact, the solver starts with a sketch and incrementally refines it, treating syntactic structure and logical witnesses as coupled abstractions. This makes the search more scalable for specifications with mixed quantifiers, where direct enumeration would otherwise explode.

In HLS pass ordering, abstraction is even more directly tied to search strategy. DAPO’s graph-aware representation allows the system to distinguish designs with different control/data dependencies and to choose optimization passes accordingly. This is a learned abstraction over compiler transformations: not just a better feature vector, but a decision-making scaffold that maps program structure to transformation sequences. It demonstrates that abstraction can be learned for *optimization control* as well as for final artifact generation.

PoE-World broadens the picture further by showing that abstractions can be **compositional world-model components**. A product of programmatic experts can encode different aspects of dynamics, then combine them into a stochastic model that supports planning. This is a useful contrast with monolithic neural world models: instead of compressing all structure into one latent network, PoE-World preserves a code-like decomposition that can generalize from a few observations and remain usable inside a planner. That makes learned abstraction relevant not only to synthesis and inference, but also to environment modeling and agent control.

The dissipativity-learning report adds another major use case: abstractions can also be **certification objects**. When a system learns a storage function and supply rate in RKHS form, it is not merely compressing behavior; it is discovering a structured certificate that can be checked, optimized, and bounded. This matters for control because the learned abstraction must remain mathematically meaningful even when the underlying dynamics are unknown. Here, abstraction supports both interpretability and guarantees.

PolyVer adds a verification angle: learned abstractions can serve as synthesized contracts that connect local reasoning about language-specific update functions to global reasoning about a heterogeneous system. This is especially important for real software, where the abstraction must survive across tool boundaries and still support end-to-end proof.

Parameterized synthesis adds a family-level use case. Here the abstraction is not a single reusable operator but a program schema that can be instantiated for many parameter values. That makes the useful abstraction one that supports counterexample-guided refinement, generalization, and proof obligations at the same time.

The EFA work adds a generative perspective. Instead of only compressing a solution, the abstraction can generate new instances, support stress testing, and create training data that preserves the structure of the original problem family. This is a particularly strong form of abstraction because it closes the loop between solving, generalizing, and teaching the model through its own generated examples.

The ARC/ViTARC result adds a representational perspective for vision. Even a powerful transformer can fail when it does not encode the right kind of structure. In ARC, success depends on preserving 2D layout, object boundaries, and positional relations. That makes learned abstraction central to visual reasoning: the model must form the right intermediate representation before it can discover the mapping.

ArcPro adds a geometric perspective: learned abstraction can also be a hierarchical architectural program that organizes sparse 3D observations into a structured, mesh-convertible representation. This shows that abstraction is not limited to action sequences, syntax trees, or grid transformations; it can also capture the compositional structure of physical form.

TransCoder adds a synthesis-and-data perspective specific to ARC-like reasoning. It shows that learned abstractions can be used not only to compress a solution space but also to create a synthetic curriculum. By generating new tasks from failed programs, the system turns abstraction into a mechanism for bootstrapping more data, more supervision, and more progress on hard reasoning tasks.

The SLAM paper adds an applied robotics perspective: learned abstractions can select between classical perception operators while adapting to the current domain. That makes abstractions useful not only for search, code, and reasoning, but also for perception pipelines where the right choice of module matters as much as the module’s parameters.

## Key Properties
A learned abstraction typically has several of these traits:
- **Reusable**: can be applied across multiple instances
- **Compact**: summarizes many low-level steps in a small form
- **Search-guiding**: reduces the complexity of exploration
- **Constraint-aware**: still respects the rules of the domain
- **Emergent**: discovered from data, optimization, or interaction rather than hand-coded
- **Value-aligned**: selected because it helps the current objective, not just because it is similar
- **Transferable**: knowledge from simpler cases can help with harder ones
- **Structuring**: organizes either the solution space or the training data itself
- **Repair-oriented**: can reshape an invalid or ambiguous representation into a more usable form
- **Representational**: captures the underlying geometry or law that multiple algorithms compute over
- **Hierarchical**: separates planning or reasoning from execution or realization
- **Verification-grounded**: uses external checks to keep the abstraction tied to reality
- **Sketch-compatible**: provides an incomplete but structured template that can be refined by search
- **Pruning-friendly**: enables elimination of invalid candidates before full enumeration
- **Graph-aware**: encodes structural relations in a form suitable for downstream decision-making
- **Metric-informed**: couples representation with predictive estimates of cost, latency, or quality
- **Compositional**: combines multiple partial experts or modules into one usable model
- **World-model-ready**: supports prediction and planning under sparse data
- **Certificate-like**: can serve as a provable or optimizable witness to a system property
- **Kernelized**: expressed in a feature space that makes nonlinear structure tractable
- **Convexifiable**: can be reformulated into a problem with efficient optimization guarantees
- **Generalizable**: admits statistical bounds or confidence statements
- **Contract-like**: can summarize component behavior in a form usable by external verifiers
- **Cross-language**: can connect heterogeneous implementations under a common system model
- **Parameterized**: can represent a family of instances through variables that control environment or behavior changes
- **Invariant-preserving**: carries proof-relevant structure that remains stable across instances
- **Generative**: can produce new valid examples rather than only summarize old ones
- **Faithful**: preserves the generalized class underlying the seed instance
- **Executable**: can be validated by running code or tests, not just by inspection
- **Object-centric**: explicitly encodes entities and their relations instead of flattening them away
- **Spatially aware**: preserves 2D layout and positional structure in vision tasks
- **Hierarchical-geometric**: encodes parts and compositions that can be converted back into structured shape
- **Sparse-input tolerant**: can recover structure even when raw observations are incomplete or low quality
- **Task-generating**: can produce new supervised examples from failed attempts or inferred structure
- **Curriculum-building**: can expand the training set in a structured way as the model improves
- **Typed**: restricts the space of candidate programs to keep reasoning and synthesis well-formed
- **Module-selecting**: can choose among classical operators or subroutines based on domain context
- **Adaptation-aware**: can update its choice of abstraction when conditions shift
- **Policy-mined**: can extract reusable structure from an amortized search policy
- **Amortization-sharing**: uses the same learned knowledge to improve both search guidance and library growth

## Forms of Learned Abstractions
Learned abstractions can take different shapes depending on the system:
- **macros or gadgets**: reusable action sequences or composite operations
- **DSL primitives**: newly useful building blocks inside a learned or expanded language
- **typed DSLs**: constrained solution languages that support transparent reasoning and synthesis
- **latent concepts**: hidden intermediate representations that organize reasoning
- **retrieval policies**: memory selection rules that surface the most useful past experience
- **stage-specific heuristics**: different abstractions used for drafting versus refinement
- **synthetic data templates**: controllable generation patterns that create diverse training examples
- **active-learning selection rules**: policies that decide which examples are most informative to label or train on
- **grammar repair rules**: learned or example-guided transformations that resolve ambiguity while preserving intended syntax
- **representation-level laws**: mathematical objects such as the conditional Gaussian law that unify several algorithms as equivalent computations
- **hierarchical reward structures**: decompositions that reward reasoning separately from implementation, as in TritonRL
- **verification layers**: external checks that prevent reward hacking and ground the abstraction in correctness
- **program sketches**: partial structural templates that guide synthesis toward valid recursive programs
- **witness-generating functions**: auxiliary abstractions synthesized alongside the main program to satisfy logical properties
- **counterexample-learned constraints**: syntactic rules derived from failures to prune future search
- **graph embeddings**: design representations learned from control/data-flow structure
- **pass-ordering policies**: learned controllers for selecting compiler transformations in HLS
- **analytical metric models**: structure-aware estimators that connect design choices to hardware outcomes
- **programmatic experts**: composable source-code modules that together form a world model
- **exponentially weighted expert products**: composition rules that combine partial models into a stochastic predictor
- **kernel feature operators**: RKHS-based operators that represent nonlinear certificates and control properties
- **storage and supply-rate functions**: learned objects used to certify dissipativity, passivity, and performance
- **pre/post-condition contracts**: abstractions that summarize update functions for verification
- **polyglot transition abstractions**: system models that preserve heterogeneous implementations while enabling global checking
- **parameterized program templates**: symbolic programs that generalize concrete instances across parameter values
- **invariants and ranking functions**: proof abstractions that certify correctness and termination-like progress
- **executable functional abstractions**: parameterized math-program generators that can be validated and used to create new problem instances
- **object and position encodings**: spatial representations that expose structure needed for ARC-style visual reasoning
- **spatial tokenization schemes**: token layouts that preserve 2D relationships for transformer models
- **architectural programs**: hierarchical shape programs that reconstruct buildings or other structured 3D forms from sparse observations
- **synthetic problem generators**: abstractions that create new tasks from failed programs or inferred structure
- **feature-selection policies**: symbolic or learned rules that choose among classical perception operators
- **adaptive perception modules**: structured choices that tune feature extraction to novel environments
- **policy-derived libraries**: components extracted from amortized search heuristics and folded back into program libraries
- **search-to-library feedback loops**: systems where search policy and library learning reinforce each other

This broader view matters because abstraction is not only about representing outputs; it can also be about representing what to remember, what to retrieve, what to generate, how to repair, what probabilistic object to compute, how to allocate reward during learning, how to compose partial models into a planner-ready world model, how to encode system properties as certificates, how to summarize heterogeneous program fragments for verification, how to generalize a concrete solution into a proof-bearing family, how to infer a generative program that produces a whole problem class, how to restructure a vision model so it sees the right spatial object structure, how to recover hierarchical 3D form from sparse geometry, how to turn failed reasoning into new supervised tasks, how to select a domain-appropriate module in a robotics pipeline, or how to distill a neural search policy into symbolic library growth.

## Example from the Source Documents
The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0128__reinforcement-learning-with-learned-gadgets-to-tackle-hard-quantum-problems-on-r]] describes **gadget reinforcement learning (GRL)** for quantum circuit design. In that setting, the learned abstractions are **composite gates** or “gadgets” that:
- expand the action space beyond native hardware gates
- remain compatible with device constraints
- make reinforcement learning more effective for circuit construction
- improve accuracy and scalability on quantum chemistry and transverse-field Ising problems

This is a strong example of learned abstractions because the system does not merely search over primitive operations. It discovers higher-level reusable units that encode useful structure for the task.

The document [[summaries/value-driven-drafting-memory-1f2ce03b]] adds a different but related example: **EvoKernel**, a memory-based reinforcement learning framework for NPU kernel synthesis. Here, the learned abstraction is not a gate or macro, but a **value-driven memory structure** that learns stage-specific Q-values to prioritize which past experiences matter most.

In EvoKernel, abstraction shows up as:
- **cold-start drafting support**: retrieve memories that help produce a feasible first draft
- **continual refining support**: retrieve memories that help improve correctness and latency
- **cross-task memory sharing**: reuse insights from simpler operators on more complex ones
- **value-guided retrieval**: abstract over raw experience by ranking it according to expected utility

This shows that learned abstractions can also be **procedural and memory-based**: the system learns how to organize experience so that future search is easier.

A third example comes from [[summaries/tablenet-autonomous-tables-47d88d5e]]. TableNet treats abstraction at the level of **structured data generation and selection**. Its LLM-powered multi-agent system generates table images by controlling visual, structural, and semantic parameters, creating semantically coherent tables with annotations. On the recognition side, it uses **diversity-based active learning** to select the most informative tables from multiple sources.

In TableNet, learned abstraction appears as:
- **controllable synthesis patterns** for producing many valid table variants
- **annotation taxonomies** that capture table structure in a reusable way
- **diversity-aware sampling policies** that focus learning on informative structural cases
- **domain-agnostic generation rules** that support scalable dataset construction

This is important because abstraction here is not only a solution representation; it is also a way to organize the training distribution so that the model can learn more general table-structure concepts. The system effectively learns which structural patterns are worth emphasizing, which makes it easier to generalize to new layouts and real-world tables.

A fourth example comes from [[summaries/tree-automata-repair-9408b6d8]]. That work learns abstractions for **grammar repair** by interpreting both the original CFG and user examples as **tree automata**, then synthesizing a repaired grammar that preserves intended precedence and associativity while removing ambiguity.

In that setting, the learned abstraction is not a macro or a retrieval policy, but a **formal structural representation** of the syntax space:
- the grammar is reinterpreted as a tree automaton
- examples encode preferred parse-tree behavior
- intersection and learning algorithms produce a repaired, idiomatic CFG
- ambiguity resolution becomes a sound, example-guided transformation rather than an ad-hoc parser trick

This is a particularly useful example of learned abstraction because it shows how a system can discover a more manageable representation of a symbolic problem. The abstraction compresses many concrete parse-tree cases into a formal structure that can be learned, intersected, and repaired efficiently. It also connects learned abstraction to [[concepts/grammar-repair]], [[concepts/tree-automata]], and [[concepts/programming-by-example]]: the system learns a higher-level model of syntax that makes future parsing behavior easier to control.

A fifth example comes from [[summaries/ens-cgp-geometry-447a6b49]]. Ens-CGP is not a learned abstraction in the macroscopic sense of a new macro or grammar rule, but it is a strong example of **representation-level abstraction**. The paper argues that conditional Gaussian processes are the common representational object behind Kalman filtering, MAP estimation, RKHS-regularized regression, and classical regularization. Ens-CGP then uses empirical ensemble moments as a low-rank Gaussian prior and performs exact conditioning.

In this setting, abstraction appears as:
- **representation-before-computation**: define the object first, then choose the algorithm
- **equivalent formulations**: probabilistic, variational, and ensemble views all map to the same posterior law
- **geometric unification**: the conditional Gaussian law serves as the underlying structure for multiple inference procedures
- **ensemble-derived priors**: finite samples are turned into a reusable prior representation

This example broadens the concept of learned abstraction by showing that a system can discover not only reusable operators, but also reusable mathematical viewpoints that organize inference more cleanly. The abstraction is the conditional law itself; the algorithms are implementations of it.

A sixth example comes from [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0194__tritonrl-training-llms-to-think-and-code-triton-without-cheating]]. TritonRL adds a modern systems-code perspective: the abstraction is a **hierarchical code synthesis process** that decomposes kernel generation into reasoning and implementation, verified by a multi-layer reward system. This matters because kernel synthesis is sensitive to both correctness and performance, and flat token-level rewards are easy to exploit.

In TritonRL, abstraction appears as:
- **hierarchical reasoning**: separate the plan for a kernel from the code that realizes it
- **verification-backed learning**: syntactic and functional checks produce trustworthy rewards
- **reward decomposition**: separate the credit assigned to high-level reasoning from low-level implementation details
- **domain-specialized adaptation**: learn a reusable way to think about Triton kernels rather than memorizing examples

This is a valuable extension of the learned abstraction idea because it shows that abstractions can be learned inside the training objective itself. The system is not only discovering a better representation of code; it is discovering a better representation of how to learn code.

A seventh example comes from [[summaries/recursive-sketch-synthesis-ac2b3cc2]]. There, learned abstraction appears in a more logic-driven form: the system uses **sketches** as constrained program abstractions and synthesizes **witness-generating functions** for Skolem symbols. Counterexamples are generalized into syntactic constraints, and prophylactic pruning prevents invalid candidates from ever being enumerated. This demonstrates that abstraction can live not only in the final program, but in the search process itself: a better representation of the space of solutions can be the difference between tractable and intractable synthesis.

An eighth example comes from [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0260__dapo-design-structure-aware-pass-ordering-in-high-level-synthesis-with-graph-con]]. DAPO shows that learned abstractions can also govern compiler optimization for hardware. Its graph-aware design representation and reinforcement-learned pass-ordering policy compress many possible optimization trajectories into a structure-sensitive decision process. Rather than applying a fixed pipeline, the system learns which transformation sequence best matches the design’s structure and target metrics. This is a particularly clear case of abstraction as *control policy*: the model learns to act over a higher-level state space that is already organized by graph semantics and hardware estimation.

A ninth example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0293__poe-world-compositional-world-modeling-with-products-of-programmatic-experts]], where the abstraction is literally a **compositional programmatic world model**. The learned structure is not just a reusable operator or policy, but a source-code model of how the environment evolves. By composing programmatic experts, the system forms an abstraction that can support planning, generalize from sparse observations, and stay interpretable enough to inspect as code.

A tenth example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0315__technical-report-for-dissipativity-learning-in-reproducing-kernel-hilbert-space]]. It shows that learned abstraction can be a **certificate-bearing operator model**: the learned RKHS representation becomes a compact object for analysis, optimization, and generalization. Instead of merely approximating a function, the abstraction encodes a stability-related property that can be reasoned about mathematically.

An eleventh example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0337__polyver-a-compositional-approach-for-polyglot-system-modeling-and-verification]]. PolyVer demonstrates that learned abstractions can be **verification contracts for polyglot software**. Rather than flattening the system into a single language, it abstracts each update function with a synthesized contract that is checked locally and composed globally. This makes the abstraction not only reusable but also compositional across languages and tool boundaries.

A twelfth example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0425__parameterized-infinite-state-reactive-synthesis]], where learned abstraction becomes a **parameterized program family**. Concrete systems are generalized into a single template whose structure is discovered through anti-unification and syntax-guided synthesis, then validated by proof candidates consisting of invariants and ranking functions. This is a compelling illustration of abstraction as family-level generalization: the system learns a reusable symbolic form that can be instantiated for different parameters while remaining provably correct.

A thirteenth example, from [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0436__executable-functional-abstractions-inferring-generative-programs-for-advanced-ma]], shows that abstractions can be **executably generative**. EFAGen learns problem-generating programs for advanced math by inferring a functional abstraction from a seed problem and solution, then validating it through executable tests. This is especially important because it makes learned abstraction itself a source of training data and benchmark variation: the abstraction is not just a summary of a task class, but a machine for producing new instances of that class.

A fourteenth example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0447__tackling-the-abstraction-and-reasoning-corpus-with-vision-transformers-the-impor]], where the learned abstraction is a **2D, object-aware, spatial representation** that makes ARC-style reasoning possible for a transformer. The model’s success depends on representing objects and positions explicitly rather than collapsing the grid into generic image tokens.

A fifteenth example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0568__arcpro-architectural-programs-for-structured-3d-abstraction-of-sparse-points]], where the learned abstraction is a **hierarchical architectural program** for 3D reconstruction. The system learns to infer building programs from sparse point clouds, then compiles those programs into meshes. This adds a geometric and procedural dimension to the concept of abstraction: the learned object is both symbolic and spatial, and it serves as the bridge from sparse perception to structured 3D form.

A sixteenth example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0678__learning-to-solve-abstract-reasoning-problems-with-neurosymbolic-program-synthes]], where TransCoder uses failed programs to synthesize new tasks. That makes abstraction directly responsible for dataset growth: the system learns a typed representation of solutions and turns partial failure into new supervised material. This is a particularly clear illustration of learned abstraction as curriculum construction.

A seventeenth example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0711__a-neurosymbolic-approach-to-adaptive-feature-extraction-in-slam]], where the abstraction is a **feature-selection and tuning policy** for SLAM. The system uses symbolic reasoning over a DSL to select extractors and learning to optimize their parameters, showing that abstraction can also be an adaptive module choice inside a perception pipeline.

An eighteenth and especially relevant example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0777__bayesian-program-learning-by-decompiling-amortized-knowledge]]. There, abstraction is learned by **decompiling amortized knowledge** from a neural search policy back into DreamCoder’s library. This closes the loop between search and abstraction discovery: the policy that reduces search breadth also helps identify program components that reduce search depth. The result is faster domain proficiency and better generalization, especially in low-data settings.

## Related Ideas
Learned abstractions often overlap with:
- [[DSL growth]] — expanding the set of available primitives or building blocks
- [[concepts/abstraction-learning]] — explicitly learning intermediate representations
- [[concepts/program-synthesis]] — composing operations into structured solutions
- [[concepts/symbolic-reasoning]] — using discrete, interpretable structure
- [[hybrid neuro-symbolic systems]] — combining learning with explicit structure
- [[quantum circuit optimization]] — where abstractions can improve search over circuit designs
- [[memory-based-reasoning]] — using retrieved experience as a reusable scaffold
- [[arc-style-problem-solving]] — where robust abstraction is often required to generalize
- [[table-structure-recognition]] — where structured layout understanding benefits from reusable structural patterns
- [[concepts/active-learning]] — selecting the most informative examples to learn from
- [[data generation]] — creating controlled synthetic examples that expose useful structure
- [[concepts/grammar-repair]] — transforming ambiguous symbolic systems into usable ones
- [[concepts/tree-automata]] — a formal mechanism for representing learned structural constraints
- [[concepts/programming-by-example]] — using examples to guide synthesis and repair
- [[gaussian-processes]] — a probabilistic foundation for function-space reasoning
- [[kalman-filtering]] — a computational realization of conditional Gaussian inference
- [[ensemble-methods]] — sample-based approximations that can become structured priors
- [[bayesian-inference]] — the broader framework for conditioning under uncertainty
- [[code generation]] — producing executable code under verification and performance constraints
- [[reward decomposition]] — splitting learning signals into more tractable parts
- [[concepts/verification]] — grounding learned outputs in external checks
- [[sketching]] — constraining synthesis with partial structure
- [[concepts/counterexample-guided-synthesis]] — refining candidates from failures
- [[Skolemization]] — transforming quantified formulas into witness-driven forms
- [[concepts/high-level-synthesis]] — compiler optimization for FPGA-style hardware
- [[concepts/graph-representation-learning]] — learning structural embeddings from graphs
- [[concepts/reinforcement-learning]] — search over actions, transformations, or pass orderings
- [[wiki/concepts/world-models]] — structured predictors used for planning and control
- [[operator-learning]] — learning function-space mappings or certificate operators
- [[stability]] — a control-theoretic property often certified by learned abstractions
- [[passivity]] — an energy-based system property unified by dissipativity
- [[cegar]] — abstraction-refinement loops for verification
- [[cegis]] — synthesis loops driven by counterexamples
- [[polyglot systems]] — software systems that mix multiple implementation languages
- [[model checking]] — global property verification over abstract system models
- [[contract-based verification]] — component summaries used for compositional proof
- [[parameterized synthesis]] — family-level synthesis over symbolic parameters
- [[concepts/invariant-synthesis]] — discovering proof-relevant state properties
- [[ranking functions]] — progress measures used in termination and liveness reasoning
- [[concepts/anti-unification]] — generalizing multiple instances into a shared symbolic form
- [[concepts/syntax-guided-synthesis]] — searching within a constrained program space
- [[problem generation]] — producing new task instances from inferred structure
- [[visual-reasoning]] — reasoning over images or grids with explicit spatial structure
- [[abstract-reasoning]] — solving tasks that require discovering latent rules from examples
- [[concepts/object-centric-representation]] — representing scenes in terms of entities and relations
- [[3d-abstraction]] — recovering structured 3D form from sparse or incomplete observations
- [[neurosymbolic-systems]] — combining symbolic selection with learned adaptation
- [[concepts/adaptive-systems]] — updating behavior in response to changing conditions
- [[domain-specific-languages]] — structured representations that encode domain knowledge
- [[concepts/amortized-inference]] — using learned heuristics to reduce search cost

## When to Use This Concept
Use this concept when a source discusses:
- learned modules, gadgets, macros, or options
- reusable chunks of behavior
- emergent intermediate representations
- search-space reduction through higher-level structure
- systems that learn how to represent a problem more efficiently
- memory systems that learn which experiences are worth reusing
- stage-aware retrieval or drafting/refinement loops
- controllable synthetic data generation
- active learning or sampling policies that privilege informative structural diversity
- formal grammar repair or ambiguity resolution from examples
- mathematical or probabilistic objects that unify multiple algorithms under one representational law
- hierarchical reward schemes for long-horizon synthesis
- verification systems that keep learned behavior honest
- sketch-based recursive synthesis with counterexample pruning
- graph-aware optimization policies in compiler or hardware synthesis settings
- compositional world models synthesized from programmatic experts
- RKHS-based certificates or operator representations used for control and stability analysis
- learning a structured object that is useful for both optimization and generalization guarantees
- contracts or abstractions that allow verification of polyglot systems without translating everything into one language
- parameterized program families that generalize concrete solutions across environment settings
- generative abstractions that can produce new problem instances for training or stress testing
- visual reasoning systems that need 2D, object-centric, and positional structure rather than flat tokenization
- sparse 3D perception systems that require a hierarchical program to recover geometry from incomplete point clouds
- abstract reasoning systems that learn a typed solution language and generate synthetic tasks from failures
- robotics perception systems that need a structured decision layer for choosing classical feature extractors adaptively
- amortized search policies that can be mined for reusable symbolic structure

## Interpretation
The core insight behind learned abstractions is that intelligence often improves when a system learns not just answers, but better units of thought. These units can become reusable tools for later reasoning, planning, generation, retrieval, grammar repair, dataset construction, inference, control certification, environment modeling, or module selection, especially in domains where direct low-level search is too expensive.

In the source documents, the learned abstraction can be a domain-specific circuit gadget, a value-driven memory policy, a controllable table-generation and sampling scheme, a tree-automata-based grammar repair model, a conditional Gaussian representational law that unifies a family of estimators, a hierarchical reward decomposition for Triton kernel synthesis, a program sketch and pruning strategy for mixed-quantifier recursive synthesis, a graph-aware pass-ordering policy for high-level synthesis, a compositional world model built from programmatic experts, an RKHS operator certificate for dissipativity, a pre/post-condition contract that lets a model checker reason about a polyglot system, a parameterized program family with invariants and ranking functions, an executable functional abstraction that generates advanced math problems, a 2D object-aware representation that makes ARC-style reasoning possible, a hierarchical architectural program that recovers 3D buildings from sparse points, a typed program-synthesis system that turns failed attempts into new training tasks, a neurosymbolic feature-selection policy that adapts SLAM perception to new environments, or a DreamCoder-style policy-derived library that mines amortized search for reusable program components. The common principle is the same: learn structure that makes future solving easier, more robust, and more scalable.

DAPO is especially useful for broadening the concept because it shows that learned abstractions can organize compiler decision-making itself. The abstraction is not only a better representation of the design; it is a better way to *choose transformations* over that design. PoE-World extends this idea further by showing that abstractions can be combined into a planner-ready world model. In that setting, the learned structure is not just a reusable chunk of computation; it is a compositional model of dynamics that can guide action under uncertainty.

The dissipativity-learning report adds a complementary control-theoretic perspective. It shows that abstractions need not always be about accelerating search; they can also be about discovering a certifiable representation of a latent system property. When a learned abstraction can be expressed as a convex RKHS program with statistical bounds, it becomes not only reusable but also analyzable. That makes learned abstractions relevant to both symbolic reasoning and system identification, because the abstraction can serve as a bridge between data, optimization, and formal guarantees.

PolyVer adds a verification perspective: learned abstractions can serve as synthesized contracts that connect local reasoning about language-specific update functions to global reasoning about a heterogeneous system. This is especially important for real software, where the abstraction must survive across tool boundaries and still support end-to-end proof.

Parameterized synthesis adds a family-level perspective. Here the abstraction is not a single reusable operator but a program schema that can be instantiated for many parameter values. That makes the concept especially relevant for infinite-state reactive systems, where the useful abstraction is one that supports counterexample-guided refinement, generalization, and proof obligations at the same time.

The EFA work adds a generative perspective. Instead of only compressing a solution, the abstraction can generate new instances, support stress testing, and create training data that preserves the structure of the original problem family. This is a particularly strong form of abstraction because it closes the loop between solving, generalizing, and teaching the model through its own generated examples.

The ARC/ViTARC result adds a representational perspective for vision. Even a powerful transformer can fail when it does not encode the right kind of structure. In ARC, success depends on preserving 2D layout, object boundaries, and positional relations. That makes learned abstraction central to visual reasoning: the model must form the right intermediate representation before it can discover the mapping.

ArcPro adds a geometric perspective: learned abstraction can also be a hierarchical architectural program that organizes sparse 3D observations into a structured, mesh-convertible representation. This shows that abstraction is not limited to action sequences, syntax trees, or grid transformations; it can also capture the compositional structure of physical form.

TransCoder adds a synthesis-and-data perspective specific to ARC-like reasoning. It shows that learned abstractions can be used not only to compress a solution space but also to create a synthetic curriculum. By generating new tasks from failed programs, the system turns abstraction into a mechanism for bootstrapping more data, more supervision, and more progress on hard reasoning tasks.

The SLAM paper adds an applied robotics perspective: learned abstractions can select between classical perception operators while adapting to the current domain. That makes abstractions useful not only for search, code, and reasoning, but also for perception pipelines where the right choice of module matters as much as the module’s parameters.

## See Also
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/compositional-reasoning]]
- [[quantum circuit optimization]]
- [[hardware-aware learning]]
- [[memory-based-reasoning]]
- [[concepts/abstraction-learning]]
- [[table-structure-recognition]]
- [[concepts/active-learning]]
- [[data generation]]
- [[concepts/grammar-repair]]
- [[concepts/tree-automata]]
- [[concepts/programming-by-example]]
- [[gaussian-processes]]
- [[kalman-filtering]]
- [[ensemble-methods]]
- [[bayesian-inference]]
- [[code generation]]
- [[reward decomposition]]
- [[concepts/verification]]
- [[sketching]]
- [[concepts/counterexample-guided-synthesis]]
- [[Skolemization]]
- [[concepts/high-level-synthesis]]
- [[concepts/graph-representation-learning]]
- [[concepts/reinforcement-learning]]
- [[wiki/concepts/world-models]]
- [[operator-learning]]
- [[stability]]
- [[passivity]]
- [[cegar]]
- [[cegis]]
- [[polyglot systems]]
- [[model checking]]
- [[contract-based verification]]
- [[parameterized synthesis]]
- [[concepts/invariant-synthesis]]
- [[ranking functions]]
- [[concepts/anti-unification]]
- [[concepts/syntax-guided-synthesis]]
- [[problem generation]]
- [[visual-reasoning]]
- [[abstract-reasoning]]
- [[concepts/object-centric-representation]]
- [[3d-abstraction]]
- [[neurosymbolic-systems]]
- [[concepts/adaptive-systems]]
- [[domain-specific-languages]]
- [[concepts/amortized-inference]]

See also: [[summaries/clarify-first-cad-agents-cfd6b87d]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0216__llm-generated-explanations-do-not-suffice-for-ultra-strong-machine-learning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0227__challenges-opportunities-with-llm-assisted-visualization-retargeting]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0282__r3a-reliable-rtl-repair-framework-with-multi-agent-fault-localization-and-stocha]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0304__toward-a-deterministic-nucleation-theory-for-chirality-controlled-nanotube-synth]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0315__technical-report-for-dissipativity-learning-in-reproducing-kernel-hilbert-space]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0337__polyver-a-compositional-approach-for-polyglot-system-modeling-and-verification]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0359__physically-feasible-reactive-synthesis-for-terrain-adaptive-locomotion]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0425__parameterized-infinite-state-reactive-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0436__executable-functional-abstractions-inferring-generative-programs-for-advanced-ma]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0447__tackling-the-abstraction-and-reasoning-corpus-with-vision-transformers-the-impor]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0458__beyond-interval-mdps-tight-and-efficient-abstractions-of-stochastic-systems]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0568__arcpro-architectural-programs-for-structured-3d-abstraction-of-sparse-points]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0612__design-and-synthesis-of-scalable-quantum-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0667__instructive-code-retriever-learn-from-large-language-model-s-feedback-for-code-i]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0678__learning-to-solve-abstract-reasoning-problems-with-neurosymbolic-program-synthes]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0711__a-neurosymbolic-approach-to-adaptive-feature-extraction-in-slam]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0777__bayesian-program-learning-by-decompiling-amortized-knowledge]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0799__program-synthesis-using-inductive-logic-programming-for-the-abstraction-and-reas]]