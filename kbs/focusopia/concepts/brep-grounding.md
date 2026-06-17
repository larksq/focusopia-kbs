---
sources: [summaries/b-rep-cad-grounding-8078b82d.md]
brief: B-Rep grounding maps language to specific boundary-representation primitives.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# B-Rep Grounding

## Definition
**B-Rep grounding** is the process of mapping a natural-language geometric reference to the exact **boundary representation (B-Rep)** primitive or entity in a CAD model, such as a face, edge, or feature-related selection.

In CAD generation, this matters because many operations are not purely parametric: actions like fillets, chamfers, and cuts often require identifying the correct underlying geometric primitive before the operation can be applied. B-Rep grounding provides that bridge between language and geometry.

## Why it matters
Traditional CAD generation systems often struggle with the gap between:

- **Parametric modeling**, which describes how a model is built
- **B-Rep synthesis**, which describes the model’s explicit geometric boundary structure

B-Rep grounding helps close that gap by letting a model refer to geometry in text and then resolving those references to concrete CAD entities. This improves precision, editability, and the ability to produce executable CAD programs.

## How it works in FutureCAD
In [[summaries/b-rep-cad-grounding-8078b82d]], the FutureCAD system uses a two-part design:

1. An LLM generates **CadQuery scripts** for CAD construction.
2. A **B-Rep grounding transformer** called **BRepGround** interprets text-based geometric queries and maps them to target primitives.

This lets the LLM say, in effect, which geometric part it wants to manipulate, while BRepGround handles the low-level geometric resolution.

## Key properties
- **Language-to-geometry alignment**: connects textual descriptions to explicit CAD entities
- **Supports executable CAD programs**: grounding enables valid script generation rather than vague shape descriptions
- **Useful for feature-based editing**: especially where operations depend on selecting specific faces or edges
- **Improves fidelity**: helps preserve geometric correctness in complex industrial models

## Relation to broader concepts
B-Rep grounding sits at the intersection of:

- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/compositional-reasoning]]
- [[concepts/llm-hybrids]]
- [[concepts/cad-generation]]

It is especially relevant when a system needs both **structured program generation** and **precise symbolic selection of geometric primitives**.

## Example intuition
If a user says, “apply a chamfer to the top front edge,” a B-Rep grounding system tries to identify exactly which edge in the model corresponds to that phrase. The output is not just a textual interpretation, but a concrete geometric target that downstream CAD code can use.

## Related source
- [[summaries/b-rep-cad-grounding-8078b82d]]
