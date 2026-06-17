---
doc_type: source
venue: ICRA 2026
paper_index: 130
---

# 0130. CrazyMARL: Decentralized Direct Motor Control Policies for Cooperative Aerial Transport of Cable-Suspended Payloads

## Provenance

- arXiv: http://arxiv.org/abs/2509.14126v2
- PDF: https://arxiv.org/pdf/2509.14126v2
- Authors: Viktor Lorentz, Khaled Wahba, Sayantan Auddy, Marc Toussaint, Wolfgang Hönig
- Local PDF: not downloaded

## Linked summary

- [[summaries/0130 - CrazyMARL - Decentralized Direct Motor Control Policies for Cooperative Aerial Transport of Cable-Suspended Payloads]]

## Concepts

- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/prior-work|Prior Work]]
- [[concepts/prior-work-has|Prior Work Has]]
- [[concepts/unstructured-environments|Unstructured Environments]]

## Abstract

Collaborative transportation of cable-suspended payloads by teams of UAVs has the potential to
enhance payload capacity, adapt to different payload shapes, and provide built-in compliance, making
it attractive for applications ranging from disaster relief to precision logistics. However,
multi-UAV coordination under disturbances, nonlinear payload dynamics, and slack-taut cable modes
remains a challenging control problem. To our knowledge, no prior work has addressed these cable
mode transitions in the multi-UAV context, instead relying on simplifying rigid-link assumptions. We
propose CrazyMARL, a decentralized RL framework for multi-UAV cable-suspended payload transport.
Simulation results demonstrate that the learned policies can outperform classical decentralized
controllers in terms of disturbance rejection and tracking precision, achieving an 80% recovery rate
from harsh conditions compared to 44% for the baseline method. We also achieve successful zero-shot
sim-to-real transfer and demonstrate that our policies are highly robust under harsh conditions,
including wind, random external disturbances, and transitions between slack and taut cable dynamics.
This work paves the way for autonomous, resilient UAV teams capable of executing complex payload
missions in unstructured environments. Code and videos can be found on the website:
https://imrclab.github.io/CrazyMARL.

