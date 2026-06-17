---
doc_type: short
full_text: sources/0094 - Selecting Spots by Explicitly Predicting Intention from Motion History Improves Performance in Autonomous Parking.md
---

# 0094. Selecting Spots by Explicitly Predicting Intention from Motion History Improves Performance in Autonomous Parking

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Selecting Spots by Explicitly Predicting Intention from Motion History Improves Performance in Autonomous Parking
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.04695v1
- PDF: https://arxiv.org/pdf/2603.04695v1

## Abstract-backed summary

In many applications of social navigation, existing works have shown that predicting and reasoning
about human intentions can help robotic agents make safer and more socially acceptable decisions. In
this work, we study this problem for autonomous valet parking (AVP), where an autonomous vehicle ego
agent must drop off its passengers, explore the parking lot, find a parking spot, negotiate for the
spot with other vehicles, and park in the spot without human supervision. Specifically, we propose
an AVP pipeline that selects parking spots by explicitly predicting where other agents are going to
park from their motion history using learned models and probabilistic belief maps. To test this
pipeline, we build a simulation environment with reactive agents and realistic modeling assumptions
on the ego agent, such as occlusion-aware observations, and imperfect trajectory prediction.
Simulation experiments show that our proposed method outperforms existing works that infer
intentions from future predicted motion or embed them implicitly in end-to-end models, yielding
better results in prediction accuracy, social acceptance, and task completion. Our key insight is
that, in parking, where driving regulations are more lax, explicit intention prediction is crucial
for reasoning about diverse and ambiguous long-term goals, which cannot be reliably inferred from
short-term motion prediction alone, but can be effectively learned from motion history.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/autonomous-vehicles|Autonomous Vehicles]]

## Source note

- [[sources/0094 - Selecting Spots by Explicitly Predicting Intention from Motion History Improves Performance in Autonomous Parking]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Long Kiu Chung, David Isele, Faizan M. Tariq, Sangjae Bae, Shreyas Kousik, Jovin D'sa

