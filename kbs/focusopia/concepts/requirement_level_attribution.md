---
sources: [summaries/e8-octonionic-unification-78a81a18.md, summaries/multiple-choice-query-synthesis-069c06e0.md, summaries/traceable-refinement-synthesis-95e736fd.md]
brief: Mapping failures to specific requirements in a specification.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/gamification-1947
  - focusopia/cluster/active-learning-1982
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Requirement-Level Attribution

Requirement-level attribution is the practice of linking a validation failure, error, or mismatch back to the specific natural-language requirement that caused it. Instead of treating a specification as a single opaque artifact, the system decomposes it into smaller clauses and tracks which clause each test or verification outcome supports or refutes.

## Why it matters

In formal specification synthesis, a specification can fail for many reasons: a missing constraint, an overly broad clause, an ambiguous interpretation, or a clause that does not match the original intent. Requirement-level attribution makes these failures actionable by identifying *which requirement* needs repair.

This is especially useful in [[concepts/formal-verification]] and [[concepts/specification-synthesis]], where manual debugging of generated specifications is expensive and often requires expert judgment.

## Core idea

The workflow is:

1. **Decompose intent into atomic requirements**
   - A natural-language prompt is split into smaller, testable statements.

2. **Attach traceability links**
   - Each generated test or check is mapped to one or more requirements.

3. **Observe validation failures**
   - When a specification does not pass, the system records which checks failed.

4. **Attribute the failure to requirements**
   - The traceability map identifies the clause most likely responsible.

5. **Repair locally**
   - Only the affected requirement is revised, rather than regenerating the entire specification.

This makes the process more interpretable and supports iterative improvement. It is closely related to [[concepts/traceable_refinement]].

## In the source document

The paper [[summaries/traceable-refinement-synthesis-95e736fd]] describes a framework called VeriSpecGen, which uses requirement-level attribution as the basis for localized repair in Lean specification synthesis.

Key points from that work:

- Natural language is decomposed into atomic requirements.
- Requirement-targeted tests are generated with explicit traceability maps.
- Failures are attributed to specific requirements.
- Clause-level repair is applied to fix the mismatched part.
- This approach improves specification synthesis performance and produces useful refinement traces for training.

## Benefits

Requirement-level attribution helps with:

- **Debuggability** — failures become easier to inspect.
- **Localized repair** — only the problematic clause is changed.
- **Interpretability** — the system can explain why a spec failed.
- **Data generation** — refinement trajectories can become training examples.
- **Alignment** — generated specs stay closer to the user’s intent.

## Related concepts

- [[concepts/specification-synthesis]]
- [[concepts/traceable_refinement]]
- [[concepts/formal-verification]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]

## Takeaway

Requirement-level attribution turns specification checking into a targeted debugging process: when a spec fails, the system can point to the exact requirement that likely needs revision.

See also: [[summaries/multiple-choice-query-synthesis-069c06e0]]

See also: [[summaries/e8-octonionic-unification-78a81a18]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0104__lamp-language-assisted-motion-planning-for-controllable-video-generation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0771__optimal-control-synthesis-with-relaxed-global-temporal-logic-specifications-for-]]