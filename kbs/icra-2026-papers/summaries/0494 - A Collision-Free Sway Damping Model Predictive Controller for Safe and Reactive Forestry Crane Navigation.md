---
doc_type: short
full_text: sources/0494 - A Collision-Free Sway Damping Model Predictive Controller for Safe and Reactive Forestry Crane Navigation.md
---

# 0494. A Collision-Free Sway Damping Model Predictive Controller for Safe and Reactive Forestry Crane Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** A Collision-Free Sway Damping Model Predictive Controller for Safe and Reactive Forestry Crane Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.10035v1
- PDF: https://arxiv.org/pdf/2602.10035v1

## Abstract-backed summary

Forestry cranes operate in dynamic, unstructured outdoor environments where simultaneous collision
avoidance and payload sway control are critical for safe navigation. Existing approaches address
these challenges separately, either focusing on sway damping with predefined collision-free paths or
performing collision avoidance only at the global planning level. We present the first
collision-free, sway-damping model predictive controller (MPC) for a forestry crane that unifies
both objectives in a single control framework. Our approach integrates LiDAR-based environment
mapping directly into the MPC using online Euclidean distance fields (EDF), enabling real-time
environmental adaptation. The controller simultaneously enforces collision constraints while damping
payload sway, allowing it to (i) replan upon quasi-static environmental changes, (ii) maintain
collision-free operation under disturbances, and (iii) provide safe stopping when no bypass exists.
Experimental validation on a real forestry crane demonstrates effective sway damping and successful
obstacle avoidance. A video can be found at https://youtu.be/tEXDoeLLTxA.

## Key concepts

- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/collision-free|Collision Free]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0494 - A Collision-Free Sway Damping Model Predictive Controller for Safe and Reactive Forestry Crane Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Marc-Philip Ecker, Christoph Fröhlich, Johannes Huemer, David Gruber, Bernhard Bischof, Tobias Glück, Wolfgang Kemmetmüller

