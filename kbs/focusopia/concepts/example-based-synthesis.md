---
sources: [summaries/occupation-measure-invariants-3820b311.md, summaries/trajectory-query-synthesis-6263de42.md]
brief: Synthesizing programs from examples, often with pragmatic or learned ranking support.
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

# Example-Based Synthesis

Example-based synthesis is a programming and reasoning approach where a system infers a desired program, query, or transformation from a set of input-output examples rather than requiring a full hand-written specification.

## What it is

In example-based synthesis, examples act as a proxy for intent. The synthesizer searches over a space of candidate programs and selects one that matches the observed examples. This is especially useful when the target behavior is hard to describe precisely, tedious to encode manually, or involves parameters that are difficult to tune.

The examples may be:

- **Positive demonstrations** of the intended behavior
- **Representative samples** that define a desired transformation
- **Ambiguous constraints** that under-specify the target, requiring the system to resolve intent

Because examples rarely determine a unique solution, example-based synthesis often depends on ranking, disambiguation, pragmatic reasoning, or domain constraints to choose the most plausible program.

## Why it matters

This approach lowers the barrier to expressing complex logic:

- Users can specify behavior by demonstration.
- Systems can recover structured programs from partial supervision.
- It is often easier to search over examples than to hand-author complete rules.
- It works well when the target domain includes noisy, ambiguous, or real-valued conditions.
- It can reduce the need for expensive human annotation by generating or reusing informative examples.
- It can make synthesis tooling more accessible to non-experts by reducing the need for bespoke DSL design.

## Core workflow

A typical example-based synthesis pipeline includes:

1. The user provides example inputs and desired outputs.
2. The system searches a program space for candidate solutions.
3. Candidate programs are filtered by consistency with the examples.
4. Additional ranking, pragmatic reasoning, or inference chooses the most likely intended solution.
5. In some systems, numeric parameters or thresholds are also synthesized.

This workflow appears in many domains, including queries, data transformations, regular expressions, and structured reasoning tasks.

## Pragmatic disambiguation

A key challenge in example-based synthesis is that examples are often **underspecified**. Many candidate programs can satisfy the same examples, so the system must infer which one the user actually intended.

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0522__generating-pragmatic-examples-to-train-neural-program-synthesizers]] shows one way to handle this challenge: instead of only synthesizing from examples, a system can also learn to **generate pragmatic examples** that are especially useful for disambiguation.

That paper introduces **PraX**, which amortizes pragmatic inference with neural networks. Rather than performing expensive counterfactual reasoning over all possible programs and examples, PraX uses self-play between a listener and a speaker model to sample program-example pairs and then selects informative examples for training. This shows that example-based synthesis can be strengthened by learning not just the target program space, but also the kinds of examples that best reveal intent.

This perspective is especially relevant to [[concepts/program-synthesis]] and [[concepts/pragmatic-inference]]:

- The **listener** synthesizes a program from examples.
- The **speaker** chooses examples that help identify the intended program.
- Pragmatic selection improves robustness when examples are ambiguous.
- Self-generated examples can substitute for human-crafted pragmatic annotations.

## Amortizing pragmatic synthesis with rankings

The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0775__amortizing-pragmatic-program-synthesis-with-rankings]] adds a complementary approach to pragmatic example-based synthesis. Instead of learning better examples, it learns a cheaper approximation to the **pragmatic ranking** itself.

That work uses the Rational Speech Acts (RSA) framework, where the synthesizer reasons about examples as communicative acts. Exact RSA synthesis is slow because it performs detailed pragmatic inference over candidate programs and example choices. The proposed method amortizes that cost by:

- querying the exact RSA synthesizer offline,
- compiling a communication dataset of example-dependent program rankings,
- distilling those rankings into a **single global ranking** over programs,
- and using that learned ranking to reorder candidates produced by a fast non-pragmatic synthesizer.

This is important because it shows that example-based synthesis can be made practical not only by better search, but also by **ranking-based inference** that captures pragmatic structure while avoiding repeated expensive reasoning.

The reported results are notable:

- **Orders-of-magnitude speedups** over exact RSA synthesis
- Better communication performance than a purely non-pragmatic synthesizer
- Exactness in the special case of synthesis from a single example

Together with PraX, this suggests two complementary strategies for scaling example-based synthesis:

1. Learn or generate **more informative examples**.
2. Learn or approximate **better program rankings** from those examples.

## Accessible PBE frameworks

A related direction is making example-based synthesis easier to build in practice. The document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0984__programming-by-example-made-easy]] introduces **Bee**, a framework for programming by example (PBE) that reduces the amount of synthesis expertise needed to create a tool.

Bee uses an **entity-action model** over **relational tables** so developers can map domain data and user actions into tables rather than designing a domain-specific language or custom synthesizer. This is a different axis of improvement from pragmatic example selection: instead of learning better examples or rankings, Bee simplifies the **tool-building process** itself.

Its synthesis algorithm combines:

- **Bidirectional searching**
- **Constraint solving**

This helps with the challenge of value computation nested inside table transformations. Bee was evaluated on **64 PBE tasks** across **three domains**, plus a human study with **12 participants**. The results suggest that Bee is easier to learn and use than a state-of-the-art PBE framework, while its bidirectional algorithm performs comparably to domain-specific optimized synthesizers.

Bee is significant for example-based synthesis because it shows a practical way to deploy PBE systems without requiring every developer to become a synthesis expert. It also connects example-based synthesis to [[concepts/relational-tables]], [[concepts/bidirectional-search]], and [[concepts/constraint-solving]].

## How it appears in Quivr

The document [[summaries/trajectory-query-synthesis-6263de42]] describes **Quivr**, a framework that synthesizes **trajectory queries** from examples. The key challenge is not only finding the right symbolic structure, but also inferring **real-valued parameters** used in the query.

Quivr shows a typical example-based synthesis workflow:

- The user provides examples of desired trajectory-query behavior.
- The system searches for a query that matches those examples.
- The search is accelerated by **parameter-space pruning**.
- A **quantitative semantics** helps evaluate candidates more efficiently.

This makes the system practical for real-world data science workflows, where users often need to write queries over object detections and trajectories but do not want to manually tune thresholds and numeric settings.

## Relationship to symbolic reasoning

Example-based synthesis becomes especially powerful when paired with [[concepts/symbolic-reasoning]] and pragmatic reasoning.

There are several related directions:

- **Synthesis from examples**: infer a program that explains the data.
- **Synthesis of examples**: generate or choose examples that best explain the intended program.
- **Synthesis with rankings**: learn an ordering over candidate programs that approximates expensive pragmatic reasoning.
- **Synthesis over structured representations**: use tables, constraints, or other symbolic forms to reduce search complexity.

The PraX result shows that example selection can improve neural program synthesizers. The RSA-ranking result shows that ranking can approximate expensive communicative reasoning. Bee shows that table-based abstractions can make PBE development more accessible. Together, they suggest a broader view of example-based synthesis as a system of interacting inference, example design, candidate ranking, and domain representation.

## Key characteristics

- **Specification by example** rather than by formal rule-writing
- **Search over program space**
- **Constraint inference** from positive or representative examples
- **Parameter synthesis** for numeric thresholds and other tunables
- **Pragmatic disambiguation** when examples under-specify intent
- **Ranking-based approximation** for scalable pragmatic inference
- **Table-based PBE frameworks** that simplify development for restricted domains
- Often combined with [[concepts/symbolic-reasoning]] to recover structured logic
- Can be improved by [[concepts/self-play]], [[concepts/amortized-inference]], and learned rankings for scalable training and inference

## Related concepts

Example-based synthesis is closely related to:

- [[concepts/program-synthesis]] — the broader field of automatically constructing programs
- [[concepts/programming-by-example]] — synthesis from input-output demonstrations
- [[concepts/symbolic-reasoning]] — structured logic and rule-based inference
- [[concepts/compositional-reasoning]] — building solutions from reusable parts
- [[concepts/abstraction-learning]] — discovering reusable patterns from examples
- [[concepts/example-based-learning]] — broader learning paradigms driven by demonstrations or labeled instances
- [[concepts/pragmatic-inference]] — selecting interpretations or examples that best reveal intent
- [[concepts/neural-program-synthesis]] — learned approaches to synthesis from examples
- [[concepts/ranking-based-inference]] — approximating expensive reasoning with learned orderings
- [[concepts/amortized-inference]] — shifting expensive computation into an offline compilation stage
- [[concepts/relational-tables]] — structured representations used by table-based PBE systems
- [[concepts/bidirectional-search]] — search from both ends of the synthesis problem
- [[concepts/constraint-solving]] — pruning candidate programs with logical constraints

## Practical intuition

A useful way to think about example-based synthesis is: instead of telling the system *how* to solve the problem, you show it *what a good solution looks like*. The system then generalizes from the examples to produce a reusable program or query.

The pragmatic-example perspective adds a second idea: the system can also learn *which examples are most helpful* for revealing the intended solution. The ranking-based pragmatic perspective adds a third: the system can learn *how to order candidate programs* so that expensive communicative reasoning can be approximated efficiently. The Bee perspective adds a fourth: PBE can become more widely usable when the domain is represented in a way that reduces synthesis engineering overhead.

## Summary

Example-based synthesis is valuable when specifications are hard to write directly. In Quivr, this idea enables efficient synthesis of trajectory queries from examples, including both symbolic structure and numeric parameters. In PraX, the same general paradigm is extended with pragmatic example generation, showing how self-play and learned example selection can improve neural program synthesizers without human supervision. In the RSA-ranking work, pragmatic synthesis is further amortized by learning a global ranking that approximates exact communicative inference, making example-based synthesis more scalable while preserving much of its communicative benefit. In Bee, example-based synthesis becomes easier to adopt in practice by using a relational entity-action model and bidirectional constraint-based search to reduce the implementation burden of PBE systems.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0192__multimat-multimodal-program-synthesis-for-procedural-materials-using-large-multi]]

See also: [[summaries/occupation-measure-invariants-3820b311]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0291__correcthdl-agentic-hdl-design-with-llms-leveraging-high-level-synthesis-as-refer]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0313__typed-embedding-of-minikanren-for-functional-conversion]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0412__synthesizing-json-schema-transformers]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0500__llm-augmented-chemical-synthesis-and-design-decision-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0522__generating-pragmatic-examples-to-train-neural-program-synthesizers]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0654__code-repair-with-llms-gives-an-exploration-exploitation-tradeoff]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0775__amortizing-pragmatic-program-synthesis-with-rankings]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0841__origami-un-folding-the-abstraction-of-recursion-schemes-for-program-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0984__programming-by-example-made-easy]]