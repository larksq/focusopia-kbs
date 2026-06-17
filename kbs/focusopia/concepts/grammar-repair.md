---
sources: [summaries/clarify-first-cad-agents-cfd6b87d.md, summaries/tree-automata-repair-9408b6d8.md]
brief: Methods for fixing ambiguous grammars while preserving intended parse behavior.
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

# Grammar Repair

Grammar repair is the process of modifying a context-free grammar (CFG) so that it better matches the language designer’s intent, especially when the original grammar contains **ambiguities** in precedence, associativity, or scoping rules.

It is a practical topic in language tooling because parser generators often rely on ad-hoc disambiguation conventions. Those defaults can produce parse behavior that differs from what the grammar author meant. Grammar repair aims to replace that brittle behavior with a more explicit and principled specification.

## Core idea

A grammar repair system takes:

- an original CFG,
- examples or constraints describing desired parse behavior,
- and a formal method for resolving ambiguity,

then produces a repaired grammar that is easier to parse and closer to the author’s intent.

In [[summaries/tree-automata-repair-9408b6d8]], this is done by interpreting both the grammar and the examples as [[concepts/tree-automata]], and then learning and intersecting automata to obtain a repaired CFG.

## Why grammar repair matters

Ambiguous grammars are common in real language specifications, especially when expressing:

- operator precedence,
- operator associativity,
- nested scopes,
- and other parse-time conventions.

Without repair, parser generators may choose a parse that is syntactically valid but semantically unintended. Grammar repair helps make grammars:

- more **sound** with respect to designer intent,
- more **idiomatic** for parser generators,
- and more maintainable for downstream tooling.

## Key techniques

### Example-guided repair

One major approach is to use examples of desired parses or rejected parses. This is closely related to [[concepts/programming-by-example]] and [[concepts/program-synthesis]], where concrete examples guide the construction of a structured artifact.

### Tree automata modeling

The repaired-grammar approach in the source paper models the original grammar and repair constraints using [[concepts/tree-automata]]. This gives a formal way to reason about parse trees rather than just token strings.

### Learning and intersection

The paper’s method includes:

- a learning algorithm that builds a single automaton from the grammar plus repair examples,
- and an efficient tree-automata intersection procedure with reachability optimizations.

These steps aim to keep the resulting grammar manageable and usable in practice.

## Relationship to nearby concepts

Grammar repair overlaps with several broader ideas:

- [[concepts/symbolic-reasoning]] — because the repair process is formal and constraint-driven.
- [[parser-generation]] — because the repaired output is intended for parser tools.
- [[grammar-design]] — because repair helps authors specify languages more accurately.
- [[concepts/program-synthesis]] — because the system constructs a structured artifact from examples and constraints.
- [[concepts/tree-automata]] — because automata provide the formal basis for the repair algorithm.

## Example source

A concrete example of this concept appears in [[summaries/tree-automata-repair-9408b6d8]], which presents a sound, example-guided grammar-repair approach implemented in the tool Greta.

## Practical takeaway

Grammar repair turns ambiguity handling from an ad-hoc parser-generator concern into a principled synthesis problem: specify the intended behavior, and derive a grammar that enforces it.

See also: [[summaries/clarify-first-cad-agents-cfd6b87d]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0579__language-parametric-reference-synthesis-extended]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0700__constrained-decoding-for-fill-in-the-middle-code-language-models-via-efficient-l]]