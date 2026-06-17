---
doc_type: source
venue: ICRA 2026
paper_index: 454
---

# 0454. Monitoring Autonomous Persistent Surveillance Missions Using Invariance

## Provenance

- arXiv: http://arxiv.org/abs/2605.06062v1
- PDF: https://arxiv.org/pdf/2605.06062v1
- Authors: Vladislav Nenchev, Prodromos Sotiriadis
- Local PDF: not downloaded

## Linked summary

- [[summaries/0454 - Monitoring Autonomous Persistent Surveillance Missions Using Invariance]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/closed-loop|Closed Loop]]

## Abstract

This paper studies runtime monitoring for persistent surveillance by autonomous robots when the
autonomy stack is a black box. The environment is partitioned into finitely many parts, each
carrying an uncertainty state that decreases when observed and increases otherwise. We model the
closed loop as a state-dependent hybrid system with linear parameter varying dynamics and design a
monitor based on an invariant computed offline. As this invariant is typically hard to obtain for
large to-be-surveyed spaces, we propose a compositional monitor obtained by decentralized
computation of low-dimensional invariant sets for each uncertainty region, and checking their
conjunction online. Under common independence assumptions, the compositional monitor is sound and
complete with respect to the full-system invariant. The approach is applied in a case study with a
real robot persistently monitoring a labyrinth, emphasizing its applicability in practice.

