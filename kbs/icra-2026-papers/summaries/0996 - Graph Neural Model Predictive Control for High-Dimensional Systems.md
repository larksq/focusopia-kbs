---
doc_type: short
full_text: sources/0996 - Graph Neural Model Predictive Control for High-Dimensional Systems.md
---

# 0996. Graph Neural Model Predictive Control for High-Dimensional Systems

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Graph Neural Model Predictive Control for High-Dimensional Systems
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.17601v2
- PDF: https://arxiv.org/pdf/2602.17601v2

## Abstract-backed summary

The control of high-dimensional systems, such as soft robots, requires models that faithfully
capture complex dynamics while remaining computationally tractable. This work presents a framework
that integrates Graph Neural Network (GNN)-based dynamics models with structure-exploiting Model
Predictive Control to enable real-time control of high-dimensional systems. By representing the
system as a graph with localized interactions, the GNN preserves sparsity, while a tailored
condensing algorithm eliminates state variables from the control problem, ensuring efficient
computation. The complexity of our condensing algorithm scales linearly with the number of system
nodes, and leverages Graphics Processing Unit (GPU) parallelization to achieve real-time
performance. The proposed approach is validated in simulation and experimentally on a physical soft
robotic trunk. Results show that our method scales to systems with up to 1,000 nodes at 100 Hz in
closed-loop, and demonstrates real-time reference tracking on hardware with sub-centimeter accuracy,
outperforming baselines by 63.6%. Finally, we show the capability of our method to achieve effective
full-body obstacle avoidance.

## Key concepts

- [[concepts/high-dimensional|High Dimensional]]
- [[concepts/neural-network|Neural Network]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0996 - Graph Neural Model Predictive Control for High-Dimensional Systems]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Patrick Benito Eberhard, Luis Pabon, Daniele Gammelli, Hugo Buurmeijer, Amon Lahr, Mark Leone, Andrea Carron, Marco Pavone

