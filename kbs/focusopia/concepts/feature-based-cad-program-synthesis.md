---
sources: [summaries/b-rep-cad-grounding-8078b82d.md]
brief: CAD generation by synthesizing executable feature-based design programs.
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

# Feature-Based CAD Program Synthesis

Feature-based CAD program synthesis is the task of generating **executable CAD programs** that build industrial parts using high-level modeling operations rather than directly predicting final geometry. The goal is not just to create a shape, but to produce a **procedural design sequence** that can be edited, regenerated, and grounded in the conventions of modern CAD systems.

This concept sits at the intersection of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and geometry-aware generation. It is especially relevant to CAD systems where operations such as extrusion, fillet, chamfer, shelling, and hole creation depend on selecting and transforming specific geometric primitives.

## Core idea

In feature-based CAD, the model must learn both:

- **Program structure** — what sequence of operations produces the object
- **Geometric grounding** — which faces, edges, or solids those operations should apply to

This makes the problem fundamentally different from direct mesh generation or pure B-Rep prediction. The output must remain consistent with the logic of a parametric CAD system, where the design history matters and later operations depend on earlier ones.

## Why it is hard

Feature-based CAD program synthesis is difficult because:

- CAD programs are **long-horizon, structured outputs**
- Many operations require **precise primitive selection**
- Small mistakes in topology or references can invalidate the program
- Industrial parts often require **compositional, stepwise construction** rather than single-shot generation
- The same shape can often be represented by multiple valid programs, making supervision ambiguous

These challenges make the task a strong example of [[concepts/compositional-reasoning]] in a geometric domain.

## Relationship to FutureCAD

The source document [[summaries/b-rep-cad-grounding-8078b82d]] presents **FutureCAD**, a framework designed to address this problem.

Its key contribution is the combination of:

- **LLM-based CadQuery program generation**
- **Text-based B-Rep primitive grounding** via a grounding transformer
- **SFT followed by RL** to improve generation quality and generalization

This approach shows that feature-based CAD synthesis can benefit from a hybrid architecture where the LLM handles high-level procedural planning and a separate component resolves geometric references. That makes the system a practical example of [[concepts/llm-hybrids]].

## Key design pattern

A common pattern in this area is:

1. Generate a CAD program skeleton
2. Identify the geometric entities needed by each operation
3. Ground those entities in the current B-Rep or feature history
4. Execute and refine the program

This pattern mirrors symbolic planning systems: the model proposes structured actions, then specialized machinery checks or resolves the low-level details.

## Conceptual importance

Feature-based CAD program synthesis is important because it enables:

- Editable and reusable CAD outputs
- More faithful industrial design generation
- Better integration with downstream engineering workflows
- A bridge between natural language intent and precise geometry

It also illustrates a broader research direction: solving complex generation tasks by combining neural models with explicit symbolic structure, as in [[concepts/symbolic-reasoning]] and [[concepts/program-synthesis]].

## Related concepts

- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm-hybrids]]
- [[concepts/compositional-reasoning]]
- [[concepts/cad-generation]]
- [[summaries/b-rep-cad-grounding-8078b82d]]
