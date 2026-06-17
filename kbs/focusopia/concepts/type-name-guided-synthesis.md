---
sources: [summaries/x-coder-synthetic-tasks-d266a361.md, summaries/mason-type-name-synthesis-c76a51a3.md]
brief: Synthesis guided by type constraints and semantic names.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2245
focusopia_cluster_tags:
  - focusopia/cluster/threshold-logic-2245
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/threshold-logic-2220
  - focusopia/cluster/threshold-logic-2245
---

# Type- and Name-Guided Synthesis

Type- and name-guided synthesis is a program synthesis approach that uses **typing constraints** and **identifier names** to steer search toward valid program completions. Instead of enumerating code blindly, the synthesizer derives constraints from a partial program, uses those constraints to prune impossible candidates, and then applies program transformations informed by the names of types and members.

## Core idea
The method combines two kinds of information:

- **Types**: Static type constraints narrow the space of candidates and identify what structure must exist for a program to be well-formed.
- **Names**: Semantic hints from class, field, and method names guide how missing pieces should be filled in.

Together, these signals help the solver find implementations that are both type-correct and semantically plausible.

## How it works in [[summaries/mason-type-name-synthesis-c76a51a3|Mason]]
In Mason, type- and name-guided synthesis is used to insert object-oriented design patterns into partial programs. The workflow is:

1. Traverse a partial program and generate typing constraints.
2. Use names of constrained types and members to guide transformations.
3. Backtrack when a constraint is violated.
4. Validate candidates against unit tests.

This makes the approach especially useful for structured code generation where the desired output has strong architectural regularities.

## Why it matters
This concept is important because it shows how synthesis can move beyond raw brute-force enumeration. By combining symbolic constraints with name-based hints, a system can:

- search more efficiently,
- preserve programmer intent,
- synthesize larger multi-class programs,
- and support reusable idioms such as [[design_patterns]].

## Extensions
The Mason paper also highlights two practical enhancements to this approach:

- **Non-local backtracking with execution traces** to recover from bad early choices.
- **Pattern languages for missing names** to impose syntactic restrictions on synthesized identifiers.

These additions improve performance when many candidates satisfy the initial typing constraints.

## Related concepts
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[design_patterns]]
- [[concepts/llm-hybrid-reasoning]]
- [[summaries/mason-type-name-synthesis-c76a51a3]]

## In the broader knowledge graph
Type- and name-guided synthesis sits at the intersection of constraint solving, semantic program completion, and abstraction reuse. It is a useful concept for understanding how structured reasoning systems can synthesize correct code from partial fragments while leveraging both formal and informal signals.

See also: [[summaries/x-coder-synthetic-tasks-d266a361]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0285__hadamard-pi-equational-quantum-programming]]