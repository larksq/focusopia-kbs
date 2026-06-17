---
sources: [summaries/llm-tool-compliance-1151b741.md]
brief: Generating only values that satisfy hard constraints or queries.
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

# Constrained Random Generation

Constrained random generation is the problem of sampling values from the subset of values that satisfy a given predicate, structure, or query, and from no others. It is a core challenge in [[concepts/property-based-testing]] because test inputs often need to satisfy preconditions, type-like invariants, structural constraints, or other validity rules before they are useful cases.

## Why it matters

In property-based testing, the usefulness of a generated input depends on whether the input is valid. When valid values are sparse, naive random sampling wastes many attempts on invalid candidates. Constrained random generation addresses this by producing generators that already respect the constraint, rather than filtering after the fact.

The same pattern appears outside testing as a general search problem: whenever a domain is constrained but the goal is to explore it efficiently, the challenge is to generate only admissible candidates while still covering the space well.

This idea also appears in benchmark and task synthesis. The SCoGen paper shows that when the target is not just a value space but a space of realistic coding problems, the generator must be constrained by scenario structure, domain knowledge, and skill composition. In that setting, constrained generation is used to produce authentic-looking problems rather than arbitrary ones, linking this concept to [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]].

The newer SMC-based controlled generation paper extends the same intuition into language modeling: instead of sampling unconstrained text and filtering afterward, the model can be guided during decoding to satisfy syntactic or semantic constraints. That makes constrained random generation relevant not only to structured data and tasks, but also to [[concepts/constrained-generation]] for text, code, SQL, goals, and molecules.

## Core characteristics

- **Input is a predicate, grammar, query, or structured constraint** over values.
- **Output is a generator, sampler, or decoder** restricted to satisfying values.
- The valid space may be **sparse**, making brute-force rejection inefficient.
- Constraints may be **recursive** or compositional, which requires structure-aware synthesis methods.
- In some domains, the generator must also support **queryable objectives**, not just hard validity constraints.
- Constraints may be enforced either **before sampling** by generator synthesis or **during decoding** by constraint-guided search.
- In real-world synthesis settings, the constraint may include **scenario, domain, and skill relationships**, not just logical predicates.
- For LM generation, constraints can be treated as **probabilistic conditioning**, with inference methods approximating the constrained posterior.

## Synthesis-oriented approach

The source document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0069__the-search-for-constrained-random-generators]] describes a synthesis-based solution rather than a manual generator-writing workflow. It frames constrained random generation as a problem in [[concepts/deductive-program-synthesis]] and uses rules grounded in a denotational semantics of generators to automatically construct correct generators.

A notable feature is the handling of recursive predicates by rewriting them as **catamorphisms** and matching them with suitable **anamorphisms**. This makes the synthesis method expressive while remaining theoretically simpler than some alternatives for recursive function synthesis.

## Learned and programmable exploration

The newer document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0277__efficient-and-programmable-exploration-of-synthesizable-chemical-space]] broadens the same idea of constrained generation into molecular discovery. Its model, **PrexSyn**, learns a mapping from synthesizable pathways to molecular properties and then uses that mapping to generate molecules that satisfy single-property constraints or composite logical queries.

This is relevant because it shows a different route to constrained generation:

- instead of constructing generators by proof or symbolic synthesis, the system **learns a generator-like interface** from large-scale data;
- instead of a single predicate, it supports **composable property queries** joined by logical operators;
- instead of static validity checks, it can be used in **iterative refinement** loops against black-box oracles.

In that sense, PrexSyn is a domain-specific example of constrained random generation where the constraint language is embedded in learned property-pathway structure rather than an explicit program logic. It connects the concept to [[concepts/compositional-reasoning]], [[concepts/symbolic-reasoning]], [[concepts/program-synthesis]], and [[concepts/black-box-optimization]].

## Decoder-guided constraint satisfaction

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0310__abs-enforcing-constraint-satisfaction-on-generated-sequences-via-automata-guided]] adds an important complementary perspective: constraints can also be enforced at inference time during sequence generation.

Its method, ABS, compiles a constraint into a **deterministic finite automaton (DFA)** and uses that automaton to guide beam search. At each decoding step, invalid transitions are masked and surviving candidates are reranked according to model probabilities and automaton structure. This yields a general, model-agnostic way to guarantee that generated sequences satisfy formal constraints without retraining.

This matters for the concept because it expands constrained random generation beyond explicit generator synthesis:

- the object being generated can be a **sequence**, not just a structured data value;
- the constraint can be represented as a **finite-state acceptance condition**;
- validity can be ensured by **constrained decoding**, rather than by rejection sampling or post-hoc filtering;
- the guarantee is formal: the output is proven to satisfy the constraint.

ABS therefore sits alongside synthesis-based generator construction as another route to the same goal: producing only admissible outputs while preserving efficiency and quality. It is especially relevant to [[concepts/symbolic-reasoning]] because it uses a symbolic automaton to control a neural generation process.

## Probabilistic control of language models

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0519__syntactic-and-semantic-control-of-large-language-models-via-sequential-monte-car]] shows a more general probabilistic route to constrained generation using [[concepts/sequential-monte-carlo]] (SMC). Instead of relying on rejection sampling or a fixed decoder-only constraint layer, the method treats syntactic and semantic constraints as conditioning on a target distribution, then uses SMC to approximate that distribution during generation.

This approach is important for constrained random generation because it introduces an inference-time mechanism that can:

- incorporate domain-specific constraints as generation proceeds,
- reallocate compute to promising partial outputs as new evidence arrives,
- improve approximation to the constrained posterior,
- and outperform much larger models on tasks such as Python code generation for data science, text-to-SQL, goal inference, and molecule synthesis.

From the perspective of this concept, SMC sits between symbolic synthesis and learned decoding:

- it is not generator synthesis in the theorem-proving sense;
- it is not only finite-automaton masking;
- it is a **probabilistic search-and-resample procedure** that steers random generation toward the admissible region of output space.

This makes the concept broader: constrained random generation can be realized by proof, by learned structure, by automata-guided decoding, or by posterior approximation with SMC.

## Graph-based scenario synthesis

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0376__scogen-scenario-centric-graph-based-synthesis-of-real-world-code-problems]] extends constrained generation into the synthesis of realistic coding problems. SCoGen mines **domain knowledge**, **domain skills**, **coding skills**, and **application scenarios** from sources such as Stack Overflow and Kaggle, then connects them in a **scenario-centric graph**.

The graph acts as a structured constraint on what can be generated. Rather than sampling arbitrary code tasks, the system samples from a representation that encodes how scenarios relate to the knowledge and skills needed to solve them. This lets the generator control:

- **problem complexity**,
- **problem diversity**,
- **scenario realism**,
- and the alignment between a task and its practical context.

Seen through the lens of constrained random generation, SCoGen is not about producing valid values in the narrow logical sense; it is about producing **valid real-world tasks** under a richer structural constraint. That makes it a useful bridge between [[concepts/program-synthesis]], benchmark construction, and scenario-grounded data generation.

## Practical implementation notes

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0069__the-search-for-constrained-random-generators]] describes **Palamedes**, an extensible library for the [[concepts/lean_theorem_prover]]. The synthesis engine is built on Lean proof-search tactics, which lowers implementation burden and allows the system to benefit from future improvements in proof automation.

By contrast, PrexSyn’s implementation relies on a **decoder-only transformer** trained on a billion-scale stream of synthesizable pathways paired with properties, enabled by a real-time high-throughput C++ data generation engine. ABS occupies a third point in the design space: it does not learn a generator and it does not prove a generator in a theorem prover, but instead applies a **finite automaton constraint layer** during decoding. The SMC-based approach adds a fourth pattern: it performs **probabilistic inference** over partial generations, dynamically focusing compute where the posterior mass appears to lie.

SCoGen adds another practical pattern: it first **extracts structured entities and scenario relationships** from real-world datasets, then uses a graph sampling strategy to synthesize tasks that obey those structural constraints. This shows that constrained random generation can be implemented in several ways:

- **symbolic synthesis** of a correct generator,
- **learned generation** over structured latent or pathway spaces,
- **constraint-guided decoding** with automata,
- **posterior-guided sampling** with SMC,
- **graph-guided scenario synthesis** from mined domain data.

Together these systems show that constrained random generation can be applied across both symbolic and statistical settings: one can prove a generator correct, learn a capable generator from massive structured data, guide decoding with formal constraints, approximate constrained distributions with SMC, or synthesize realistic tasks from a structured scenario graph.

## Related concepts

- [[concepts/property-based-testing]]
- [[concepts/deductive-program-synthesis]]
- [[concepts/recursive_predicates]]
- [[concepts/catamorphisms_and_anamorphisms]]
- [[concepts/lean_theorem_prover]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/compositional-reasoning]]
- [[concepts/black-box-optimization]]
- [[concepts/chemical-space-exploration]]
- [[concepts/constrained-generation]]
- [[concepts/sequential-monte-carlo]]
- [[concepts/automata]]
- [[concepts/beam-search]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0069__the-search-for-constrained-random-generators]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0277__efficient-and-programmable-exploration-of-synthesizable-chemical-space]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0310__abs-enforcing-constraint-satisfaction-on-generated-sequences-via-automata-guided]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0376__scogen-scenario-centric-graph-based-synthesis-of-real-world-code-problems]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0519__syntactic-and-semantic-control-of-large-language-models-via-sequential-monte-car]]

## In short

Constrained random generation is about turning logical, structural, semantic, or scenario constraints into generators or decoders that produce only valid values, enabling efficient search, testing, realistic synthesis, and constrained language generation.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0075__mr-scout-automated-synthesis-of-metamorphic-relations-from-existing-test-cases]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0222__resolve-ipd-high-fidelity-individual-patient-data-reconstruction-and-uncertainty]]

See also: [[summaries/llm-tool-compliance-1151b741]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0365__modeling-and-control-of-deep-sign-definite-dynamics-with-application-to-hybrid-p]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0453__modelling-program-spaces-in-program-synthesis-with-constraints]]