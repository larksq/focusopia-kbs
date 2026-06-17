---
sources: [summaries/type-based-non-interference-fb5107b7.md, summaries/dependent-type-unification-753b1bd6.md]
brief: A process for finding substitutions that make terms or types equal.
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

# Unification

Unification is the task of finding substitutions that make two expressions match, or determining that no such substitution exists. It is a core mechanism in automated reasoning, type inference, theorem proving, and program synthesis.

## What unification does

At a high level, unification takes two terms, patterns, or types and tries to solve for the unknowns so that they become identical under substitution. The result is often a **most general unifier** when one exists.

Unification is widely used in:

- [[concepts/theorem-proving]]
- [[concepts/program-synthesis]]
- type inference and proof search
- symbolic reasoning systems
- logic programming and constraint solving

## Why it matters in dependent type theory

In [[concepts/dependent-type-theory]], unification becomes more complex because types can depend on values. This makes matching terms and types more expressive, but also harder to solve. In that setting, unification is not just a bookkeeping step: it is often a central search problem that determines whether a proof or program can be constructed.

The linked summary [[summaries/dependent-type-unification-753b1bd6]] describes a solver for both inhabitation and unification in dependent type theory. That paper highlights unification as one of two undecidable problems that are still highly useful in practice, especially for theorem proving and program synthesis.

## Key ideas from the source document

The paper presents **Canonical-min**, a sound and complete solver for inhabitation and unification in dependent type theory. Its treatment of unification is notable because:

- it is implemented in a compact Lean codebase,
- it is integrated into a novel dependent type theory implementation,
- it is shaped into a performant solver using a monadic framework,
- and it supports evaluation through a benchmark suite, DTTBench.

This shows a practical route from theoretical unification problems to an executable solver architecture.

## Related concepts

- [[concepts/dependent-type-theory]]
- [[concepts/inhabitation]]
- [[concepts/type-inference]]
- [[concepts/solver-design]]
- [[concepts/symbolic-reasoning]]
- [[concepts/benchmarking]]


See also: [[summaries/type-based-non-interference-fb5107b7]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0211__herb-jl-a-unifying-program-synthesis-library]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0585__inductive-synthesis-of-inductive-heap-predicates-extended-version]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-07:unification.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-07)

# Unification

## Overview
Unification is the process of finding a substitution that makes two symbolic expressions identical. It is a core operation in [[concepts/symbolic-reasoning]], logic programming, theorem proving, and program synthesis.

In its standard form, a unification procedure tries to compute a substitution that transforms both expressions into the same structure. When such a substitution exists, the result is often required to be the **most-general unifier**: the least restrictive solution from which all other valid solutions can be derived.

## Why unification matters
Unification is important because it provides a precise way to:

- match symbolic patterns
- infer variable bindings
- support proof search in [[concepts/theorem-proving]]
- enable synthesis and rewriting systems
- reason about expressions recursively and compositionally

It appears in automated reasoning, type inference, logic programming, and symbolic AI systems.

## Core properties
A unification algorithm typically aims to produce a substitution with these properties:

- **Correctness**: applying the substitution makes the expressions equal
- **Most-generality**: the solution is as general as possible
- **Idempotence**: applying the substitution repeatedly does not change the result further
- **Failure detection**: if no solution exists, the algorithm returns failure

## Unification in the source document
The linked paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0378__automating-the-derivation-of-unification-algorithms-a-case-study-in-deductive-pr]] treats unification as a target for [[concepts/deductive-program-synthesis]]. Instead of hand-coding the algorithm, the author derives it from a declarative specification and a proof.

A notable detail from that work is the use of an explicit **environment substitution**:

- the environment starts as the empty substitution
- recursive calls extend it as new bindings are discovered
- the final output must be a most-general idempotent unifier that extends the environment

This formulation is presented as potentially easier to synthesize automatically than a simpler two-argument version, because the environment makes intermediate state and invariants explicit.

## Relationship to related concepts
- [[concepts/deductive-program-synthesis]]: unification can be derived from a proof rather than directly implemented
- [[concepts/theorem-proving]]: the correctness argument is encoded in logic
- [[concepts/recursive-algorithms]]: practical unifiers are often recursive and maintain evolving state
- [[concepts/program-synthesis]]: unification is a classic benchmark for synthesizing symbolic algorithms
- [[concepts/most-general-unifier]]: the desired output of a successful unification procedure

## Practical intuition
You can think of unification as solving a symbolic matching puzzle:

- input: two expressions containing variables
- output: a set of variable bindings that makes them match
- if impossible: report failure

Example idea:

- `f(x, a)` and `f(b, y)` can unify with substitutions like `x = b` and `y = a`
- `f(x, x)` and `f(a, b)` fail if `a` and `b` are different symbols

## Broader significance
Unification sits at the boundary between syntax and semantics: it operates on expression structure, but it is powerful enough to drive inference and proof search. In synthesis settings, it is also a good example of how a classic symbolic algorithm can be specified declaratively and derived automatically.


See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0884__secure-synthesis-of-distributed-cryptographic-applications-technical-report]]
