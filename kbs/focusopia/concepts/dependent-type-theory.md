---
sources: [summaries/type-based-non-interference-fb5107b7.md, summaries/dependent-type-unification-753b1bd6.md]
brief: A type system where types can depend on values.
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

# Dependent Type Theory

Dependent type theory is a family of type systems in which **types can depend on values**. This makes the type system expressive enough to encode rich logical propositions, program invariants, and mathematical structure directly in types.

## Core idea

In ordinary type systems, a type is usually fixed independently of runtime values. In dependent type theory, a type may be parameterized by a value, allowing statements like “a vector of length `n`” or “a proof that a number is prime” to be represented as types. This tight coupling between programs and proofs is why dependent type theory is a foundation of modern proof assistants.

## Why it matters

Dependent type theory is important for:

- [[concepts/theorem-proving]]: it supports machine-checked proofs and rich specifications.
- [[concepts/program-synthesis]]: types can guide the search for programs that satisfy logical constraints.
- [[concepts/unification]]: solving type equations becomes a central reasoning task.
- [[concepts/symbolic-reasoning]]: it provides a formal language for structured logical inference.

Because types carry more semantic information, dependent type theory can express problems that are difficult or impossible to represent cleanly in simpler type systems.

## Key problems

Two classic reasoning tasks in dependent type theory are especially important:

- **Inhabitation**: determining whether a type has a term, i.e. whether a proof or program exists.
- **Unification**: finding substitutions that make type expressions match.

Both problems are generally undecidable, which makes them useful but challenging targets for automated reasoning tools.

## Relation to the source document

The paper summarized in [[summaries/dependent-type-unification-753b1bd6]] uses dependent type theory as the basis for a solver called **Canonical-min**. That work shows how inhabitation and unification can be handled in a compact Lean implementation, and it introduces a monadic framework that turns the type checker into a performant solver.

That document is a concrete example of how dependent type theory can be engineered for automated reasoning rather than used only as a verification language.

## Related concepts

- [[concepts/theorem-proving]]
- [[concepts/program-synthesis]]
- [[concepts/unification]]
- [[concepts/symbolic-reasoning]]
- [[concepts/solver-design]]
- [[concepts/benchmarking]]

See also: [[summaries/type-based-non-interference-fb5107b7]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0530__high-level-synthesis-using-sdf-ap-template-haskell-quasiquotes-and-gadts-to-gene]]