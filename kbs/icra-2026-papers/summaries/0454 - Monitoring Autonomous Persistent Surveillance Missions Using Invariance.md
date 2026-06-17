---
doc_type: short
full_text: sources/0454 - Monitoring Autonomous Persistent Surveillance Missions Using Invariance.md
---

# 0454. Monitoring Autonomous Persistent Surveillance Missions Using Invariance

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Monitoring Autonomous Persistent Surveillance Missions Using Invariance
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.06062v1
- PDF: https://arxiv.org/pdf/2605.06062v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/closed-loop|Closed Loop]]

## Source note

- [[sources/0454 - Monitoring Autonomous Persistent Surveillance Missions Using Invariance]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Vladislav Nenchev, Prodromos Sotiriadis

