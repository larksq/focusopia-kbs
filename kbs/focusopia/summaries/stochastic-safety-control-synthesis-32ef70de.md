---
source_original_title: "Safety Controller Synthesis for Stochastic Polynomial Time-Delayed Systems"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "stochastic-safety-control-synthesis-32ef70de"
source_nickname: "Stochastic Safety Control Synthesis"
doc_type: short
full_text: sources/stochastic-safety-control-synthesis-32ef70de.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Stochastic Safety Control Synthesis

This paper presents a theoretical framework for synthesizing safety controllers for discrete-time stochastic nonlinear polynomial systems with time-invariant delays (dt-SNPS-td). Its main contribution is extending [[concepts/control-barrier-certificates]] to delayed stochastic systems through [[concepts/krasovskii-control-barrier-certificates]], enabling probabilistic safety guarantees under input constraints.

## Core problem

The work addresses a gap in safety-critical control: while control barrier certificate methods are well developed for stochastic systems, handling **time delays** in the safety synthesis setting is much less explored. Delayed state dependence makes it harder to express and enforce safety conditions because the controller must account for both current and past system states.

## Main idea

To handle delays, the authors use a **Krasovskii-style barrier formulation**. Compared with standard barrier certificates, the Krasovskii construction adds a summation term that captures the influence of delayed states. This produces a unified barrier structure over both current and delayed components, which is then used to derive safety constraints for controller synthesis.

## Method

The synthesis problem is reformulated as a **sum-of-squares (SOS) optimization program**. This makes it possible to systematically construct:

- a Krasovskii control barrier certificate,
- a safety controller satisfying input constraints,
- probabilistic guarantees that trajectories remain within a prescribed safe region.

In effect, the paper turns delayed stochastic safety synthesis into a tractable polynomial optimization problem.

## Guarantees and properties

The proposed controllers provide:

- **safety under stochastic dynamics**,
- **robustness to time-invariant delays**,
- **input-constrained synthesis**, and
- **quantified probabilistic safety bounds**.

The framework is designed to ensure that all trajectories stay inside the safe set with the stated probability guarantee, despite uncertainty and delayed feedback.

## Validation

The authors validate the method on **three case studies**, including **two physical systems**, showing that the approach is practical and effective beyond the theoretical development.

## Why it matters

Although this paper is not about program synthesis in the software sense, it fits the broader theme of [[concepts/symbolic-reasoning]] and compositional formal methods: it uses structured certificates, algebraic reformulation, and optimization-based synthesis to generate controllers with provable properties. It may be relevant to cross-document themes around [[concepts/constraint-based-synthesis]], [[concepts/formal-guarantees]], and [[concepts/optimization-for-reasoning]].

## Key terms

- discrete-time stochastic nonlinear polynomial systems
- time-invariant delays
- Krasovskii control barrier certificates
- sum-of-squares optimization
- probabilistic safety guarantees
- constrained safety controller synthesis

## Related Concepts
- [[concepts/robust-controller-synthesis]]
- [[concepts/supermartingale-certificates]]
- [[concepts/probabilistic-program-synthesis]]
- [[concepts/scenario-optimization]]
- [[concepts/temporal-logic-specifications]]
- [[concepts/offline-safety-learning]]
