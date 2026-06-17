---
source_original_title: "Grammar Repair with Examples and Tree Automata: Extended Version"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "tree-automata-repair-9408b6d8"
source_nickname: "Tree Automata Repair"
doc_type: short
full_text: sources/tree-automata-repair-9408b6d8.md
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

# Tree Automata Repair

## Summary
This paper presents a **sound grammar-repair approach** for resolving ambiguities in context-free grammars (CFGs), especially those involving **precedence**, **associativity**, and **scoping rules**. Instead of relying on ad-hoc parser-generator conventions, the method uses **examples** of intended parses and interprets both the original grammar and those examples through **tree automata**.

The core idea is to treat grammar repair as a form of **program synthesis**: the user supplies a grammar plus example constraints, and the system learns a repaired specification that preserves intended parses while eliminating ambiguous ones. The authors implement this in a tool called **Greta** and prove the soundness of their algorithms.

## Key ideas
- **CFG ambiguity repair**: Targets ambiguous productions that make parser behavior differ from language designer intent.
- **Example-guided synthesis**: Uses examples to express desired precedence and associativity behavior, echoing [[concepts/program-synthesis]] and [[concepts/programming-by-example]].
- **Tree automata interpretation**: Both grammars and constraints are modeled as tree automata, enabling formal reasoning about parse trees.
- **TA learning algorithm**: Learns a single automaton that captures the original grammar plus user-preferred ambiguity resolutions.
- **Efficient TA intersection**: Uses reachability analysis and optimizations to reduce automaton size and produce more idiomatic repaired grammars.
- **Soundness guarantees**: The authors prove the algorithms are sound, so repaired grammars preserve the intended constraints.
- **Practical implementation**: The Greta tool demonstrates effectiveness across case studies.

## Why it matters
This work shows how symbolic methods can improve the usability of grammar engineering by making ambiguity resolution **principled, user-guided, and automation-friendly**. It sits at the intersection of [[concepts/symbolic-reasoning]], [[concepts/tree-automata]], and [[concepts/grammar-repair]], and is relevant to broader efforts in [[concepts/program-synthesis]] where learned abstractions or constraints improve structured reasoning tasks.

## Connections
- [[concepts/symbolic-reasoning]]: Uses formal automata-based reasoning to enforce parse constraints.
- [[concepts/tree-automata]]: The main formal machinery for representing and combining grammar constraints.
- [[concepts/grammar-repair]]: Directly addresses ambiguity repair in CFGs.
- [[concepts/program-synthesis]]: Frames grammar repair as a synthesis problem guided by examples.
- [[concepts/programming-by-example]]: Examples specify desired precedence/associativity behavior.
- [[parser-generation]]: Produces grammars that are better suited to parser generators.

## Takeaway
The paper offers a formal, example-driven way to repair ambiguous grammars, turning ambiguity resolution into a sound and automatable synthesis problem.

## Related Concepts
- [[concepts/tree-automata]]
- [[concepts/grammar-repair]]
- [[concepts/programming-by-example]]
- [[concepts/learned-abstractions]]
- [[concepts/symbolic-reasoning]]
- [[concepts/program-synthesis]]
