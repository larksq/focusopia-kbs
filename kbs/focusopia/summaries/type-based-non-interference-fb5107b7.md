---
source_original_title: "Type-Based Enforcement of Non-Interference for Choreographic Programming"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "type-based-non-interference-fb5107b7"
source_nickname: "Type-Based Non-Interference"
doc_type: short
full_text: sources/type-based-non-interference-fb5107b7.md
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

# Type-Based Non-Interference

## Summary
This paper presents a **policy-parametric type system** for choreographic programming that enforces **non-interference**: high-security information cannot leak to low-security observers. The approach is designed for choreographies, which specify distributed protocols from a global viewpoint and support correct-by-construction synthesis of local behaviors.

A central contribution is the treatment of both **explicit flows** and **implicit flows** using a **program-counter discipline**. This allows the type system to track when control-flow decisions may reveal sensitive information, not just when data is directly assigned or transmitted.

The system also supports **recursive procedures**. To type these programs, the authors reconstruct a **procedure context** through **constraint generation**, enabling static checking even in the presence of recursion and modular procedure definitions.

## Key ideas
- **Choreographic programming** provides a global specification style for distributed behavior.
- The type system is **policy-parametric**, so security policies can be varied.
- **Non-interference** is enforced statically to prevent leaks from high to low security levels.
- **Implicit-flow tracking** is handled with a program-counter mechanism.
- **Recursive procedures** are supported through constraint-based reconstruction of procedure contexts.

## Main result
The paper proves **termination-insensitive non-interference** with respect to a standard **small-step semantics**. This means that, assuming termination behavior is not itself treated as a leak, the type system guarantees that low-level observations cannot be influenced by high-level secrets.

## Why it matters
This work connects **type-based security enforcement** with **distributed protocol synthesis**. It shows how choreographic programs can retain their correctness-by-construction advantages while also satisfying strong confidentiality guarantees. The combination of security typing, recursion support, and constraint generation makes the approach relevant to [[concepts/symbolic-reasoning]], [[concepts/program-synthesis]], and abstraction-driven system design.

## Related concepts
- [[concepts/non-interference]]
- [[type systems]]
- [[concepts/choreographic-programming]]
- [[security policies]]
- [[concepts/implicit-flows]]
- [[constraint generation]]
- [[recursive procedures]]
- [[distributed protocols]]

## Related Concepts
- [[concepts/non-interference]]
- [[concepts/choreographic-programming]]
- [[concepts/implicit-flows]]
- [[concepts/deductive-program-synthesis]]
- [[concepts/dependent-type-theory]]
- [[concepts/system-level-synthesis]]
- [[concepts/unification]]
