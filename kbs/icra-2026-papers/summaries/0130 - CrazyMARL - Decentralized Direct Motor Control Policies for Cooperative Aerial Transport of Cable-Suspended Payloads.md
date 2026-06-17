---
doc_type: short
full_text: sources/0130 - CrazyMARL - Decentralized Direct Motor Control Policies for Cooperative Aerial Transport of Cable-Suspended Payloads.md
---

# 0130. CrazyMARL: Decentralized Direct Motor Control Policies for Cooperative Aerial Transport of Cable-Suspended Payloads

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CrazyMARL: Decentralized Direct Motor Control Policies for Cooperative Aerial Transport of Cable-Suspended Payloads
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14126v2
- PDF: https://arxiv.org/pdf/2509.14126v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/prior-work|Prior Work]]
- [[concepts/prior-work-has|Prior Work Has]]
- [[concepts/unstructured-environments|Unstructured Environments]]

## Source note

- [[sources/0130 - CrazyMARL - Decentralized Direct Motor Control Policies for Cooperative Aerial Transport of Cable-Suspended Payloads]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Viktor Lorentz, Khaled Wahba, Sayantan Auddy, Marc Toussaint, Wolfgang Hönig

