---
doc_type: short
full_text: sources/1161 - A Counterfactual Reasoning Framework for Fault Diagnosis in Robot Perception Systems.md
---

# 1161. A Counterfactual Reasoning Framework for Fault Diagnosis in Robot Perception Systems

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** A Counterfactual Reasoning Framework for Fault Diagnosis in Robot Perception Systems
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.18460v1
- PDF: https://arxiv.org/pdf/2509.18460v1

## Abstract-backed summary

Perception systems provide a rich understanding of the environment for autonomous systems, shaping
decisions in all downstream modules. Hence, accurate detection and isolation of faults in perception
systems is important. Faults in perception systems pose particular challenges: faults are often tied
to the perceptual context of the environment, and errors in their multi-stage pipelines can
propagate across modules. To address this, we adopt a counterfactual reasoning approach to propose a
framework for fault detection and isolation (FDI) in perception systems. As opposed to relying on
physical redundancy (i.e., having extra sensors), our approach utilizes analytical redundancy with
counterfactual reasoning to construct perception reliability tests as causal outcomes influenced by
system states and fault scenarios. Counterfactual reasoning generates reliability test results under
hypothesized faults to update the belief over fault hypotheses. We derive both passive and active
FDI methods. While the passive FDI can be achieved by belief updates, the active FDI approach is
defined as a causal bandit problem, where we utilize Monte Carlo Tree Search (MCTS) with upper
confidence bound (UCB) to find control inputs that maximize a detection and isolation metric,
designated as Effective Information (EI). The mentioned metric quantifies the informativeness of
control inputs for FDI. We demonstrate the approach in a robot exploration scenario, where a space
robot performing vision-based navigation actively adjusts its attitude to increase EI and correctly
isolate faults caused by sensor damage, dynamic scenes, and perceptual degradation.

## Key concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/autonomous-systems|Autonomous Systems]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-systems|Robot Systems]]

## Source note

- [[sources/1161 - A Counterfactual Reasoning Framework for Fault Diagnosis in Robot Perception Systems]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Haeyoon Han, Mahdi Taheri, Soon-Jo Chung, Fred Y. Hadaegh

