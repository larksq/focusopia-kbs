---
doc_type: short
full_text: sources/0719 - Scaling Multi-Agent Reinforcement Learning for Underwater Acoustic Tracking Via Autonomous Vehicles.md
---

# 0719. Scaling Multi-Agent Reinforcement Learning for Underwater Acoustic Tracking Via Autonomous Vehicles

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Scaling Multi-Agent Reinforcement Learning for Underwater Acoustic Tracking Via Autonomous Vehicles
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.08222v3
- PDF: https://arxiv.org/pdf/2505.08222v3

## Abstract-backed summary

Autonomous vehicles (AVs) offer a cost-effective solution for scientific missions such as underwater
tracking. Reinforcement learning (RL) has emerged as a powerful method for controlling AVs, but
scaling to fleets (essential for multi-target tracking or rapidly moving targets) is challenging.
Multi-Agent RL (MARL) is notoriously sample-inefficient, and while high-fidelity simulators like
Gazebo's LRAUV provide up to 100x faster-than-real-time single-robot simulations, they offer little
speedup in multi-vehicle scenarios, making MARL training impractical. Yet, high-fidelity simulation
is crucial to test complex policies and close the sim-to-real gap. To address these limitations, we
develop a GPU-accelerated environment that achieves up to 30,000x speedup over Gazebo while
preserving its dynamics. This enables fast, end-to-end GPU training and seamless transfer to Gazebo
for evaluation. We also introduce a Transformer-based architecture (TransfMAPPO) that learns
policies invariant to fleet size and number of targets, enabling curriculum learning to train larger
fleets on increasingly complex scenarios. After large-scale GPU training, we perform extensive
evaluations in Gazebo, showing our method maintains tracking errors below 5m even with multiple
fast-moving targets.

## Key concepts

- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/autonomous-vehicles|Autonomous Vehicles]]
- [[concepts/crucial-autonomous|Crucial Autonomous]]
- [[concepts/multi-agent|Multi Agent]]

## Source note

- [[sources/0719 - Scaling Multi-Agent Reinforcement Learning for Underwater Acoustic Tracking Via Autonomous Vehicles]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Matteo Gallici, Ivan Masmitja, Mario Martín

