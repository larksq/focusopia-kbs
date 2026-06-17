---
source_original_title: "A Data-Driven Krasovskii-Based Approach for Safety Controller Design of Time-Delayed Uncertain Polynomial Systems"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "krasovskii-safety-control-e4fd42b8"
source_nickname: "Krasovskii Safety Control"
doc_type: short
full_text: sources/krasovskii-safety-control-e4fd42b8.md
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
  - focusopia/cluster/program-slicing-1983
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Krasovskii Safety Control

This paper presents a data-driven method for synthesizing **robust Krasovskii control barrier certificates (RK-CBCs)** and corresponding **robust safety controllers (R-SC)** for **discrete-time input-affine uncertain polynomial systems** with **unknown dynamics**, **bounded disturbances**, and **time-invariant delays**.

## Core contribution

The main idea is to extend classical [[concepts/control-barrier-certificates]] to delayed systems by using a **Krasovskii-based barrier construction** that explicitly aggregates delayed components. Instead of requiring a known model, the method works directly from **observed input-state trajectories** collected over a finite horizon.

## Key ideas

- **Model-free safety synthesis:** The system dynamics are not assumed to be known.
- **Delay-aware barrier design:** Time delays are incorporated directly into the barrier certificate formulation.
- **Robustness to uncertainty:** The approach handles unknown-but-bounded disturbances.
- **Polynomial structure:** The problem is formulated for uncertain polynomial systems, enabling algebraic optimization tools.
- **SOS-based synthesis:** The certificate and controller design are cast as a **sum-of-squares (SOS)** optimization problem.

## Findings and implications

The framework provides a structured way to guarantee **infinite-horizon safety** even when the dynamics are partially unknown and delayed. This is significant because safety certification for delayed systems is typically harder than for delay-free settings, especially under disturbance and without an explicit model.

The method demonstrates that **data-driven control synthesis** can be combined with symbolic/algebraic verification machinery to produce safety guarantees from finite data alone.

## Demonstrated validation

The paper reports effectiveness through **three case studies**, including **two physical systems**, suggesting the approach is not purely theoretical and may be applicable to real control settings.

## Relevant themes

This document relates to broader themes of:

- [[concepts/data-driven-control]]
- [[concepts/safety-critical-systems]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/robust-control]]
- [[concepts/time-delay-systems]]

## Why it matters

Although it is not about program synthesis in the software sense, the paper is conceptually relevant to **symbolic reasoning over structured constraints**: it synthesizes certificates and controllers from data using algebraic conditions, combining learning from observations with formal guarantees.

## Related Concepts
- [[concepts/program-synthesis]]
- [[concepts/symbolic-model-synthesis]]
- [[concepts/adaptive-formal-verification]]
- [[concepts/foundation-world-models]]
