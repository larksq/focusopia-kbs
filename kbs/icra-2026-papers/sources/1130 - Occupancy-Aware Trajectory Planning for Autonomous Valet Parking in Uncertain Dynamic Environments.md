---
doc_type: source
venue: ICRA 2026
paper_index: 1130
---

# 1130. Occupancy-Aware Trajectory Planning for Autonomous Valet Parking in Uncertain Dynamic Environments

## Provenance

- arXiv: http://arxiv.org/abs/2509.09206v2
- PDF: https://arxiv.org/pdf/2509.09206v2
- Authors: Farhad Nawaz, Faizan M. Tariq, Sangjae Bae, David Isele, Avinash Singh, Nadia Figueroa, Nikolai Matni, Jovin D'sa
- Local PDF: not downloaded

## Linked summary

- [[summaries/1130 - Occupancy-Aware Trajectory Planning for Autonomous Valet Parking in Uncertain Dynamic Environments]]

## Concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Abstract

Autonomous Valet Parking (AVP) requires planning under partial observability, where parking spot
availability evolves as dynamic agents enter and exit spots. Existing approaches either rely only on
instantaneous spot availability or make static assumptions, thereby limiting foresight and
adaptability. We propose an approach that estimates probability of future spot occupancy by
distinguishing initially vacant and occupied spots while leveraging nearby dynamic agent motion. We
propose a probabilistic estimator that integrates partial, noisy observations from a limited
Field-of-View, with the evolving uncertainty of unobserved spots. Coupled with the estimator, we
design a strategy planner that balances goal-directed parking maneuvers with exploratory navigation
based on information gain, and incorporates wait-and-go behaviors at promising spots. Through
randomized simulations emulating large parking lots, we demonstrate that our framework significantly
improves parking efficiency and trajectory smoothness over existing approaches, while maintaining
safety margins.

