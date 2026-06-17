---
doc_type: source
venue: ICRA 2026
paper_index: 978
---

# 0978. Reachable Predictive Control: A Novel Control Algorithm for Nonlinear Systems with Unknown Dynamics and Its Practical Applications

## Provenance

- arXiv: http://arxiv.org/abs/2510.02623v1
- PDF: https://arxiv.org/pdf/2510.02623v1
- Authors: Taha Shafa, Yiming Meng, Melkior Ornik
- Local PDF: not downloaded

## Linked summary

- [[summaries/0978 - Reachable Predictive Control - A Novel Control Algorithm for Nonlinear Systems with Unknown Dynamics and Its Practical Applications]]

## Concepts

- [[concepts/applications-however|Applications However]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

This paper proposes an algorithm capable of driving a system to follow a piecewise linear trajectory
without prior knowledge of the system dynamics. Motivated by a critical failure scenario in which a
system can experience an abrupt change in its dynamics, we demonstrate that it is possible to follow
a set of waypoints comprised of states analytically proven to be reachable despite not knowing the
system dynamics. The proposed algorithm first applies small perturbations to locally learn the
system dynamics around the current state, then computes the set of states that are provably
reachable using the locally learned dynamics and their corresponding maximum growth-rate bounds, and
finally synthesizes a control action that navigates the system to a guaranteed reachable state.

