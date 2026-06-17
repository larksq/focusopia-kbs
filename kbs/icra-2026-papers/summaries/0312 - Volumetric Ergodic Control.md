---
doc_type: short
full_text: sources/0312 - Volumetric Ergodic Control.md
---

# 0312. Volumetric Ergodic Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Volumetric Ergodic Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.11533v3
- PDF: https://arxiv.org/pdf/2511.11533v3

## Abstract-backed summary

Ergodic control synthesizes optimal coverage behaviors over spatial distributions for nonlinear
systems. However, existing formulations model the robot as a non-volumetric point, whereas in
practice a robot interacts with the environment through its body and sensors with physical volume.
In this work, we introduce a new ergodic control formulation that optimizes spatial coverage using a
volumetric state representation. Our method preserves the asymptotic coverage guarantees of ergodic
control, adds minimal computational overhead for real-time control, and supports arbitrary
sample-based volumetric models. We evaluate our method across search and manipulation tasks -- with
multiple robot dynamics and end-effector geometries or sensor models -- and show that it improves
coverage efficiency by more than a factor of two while maintaining a 100% task completion rate
across all experiments, outperforming the standard ergodic control method. Finally, we demonstrate
the effectiveness of our method on a robot arm performing mechanical erasing tasks. Project website:
https://murpheylab.github.io/vec/

## Key concepts

- [[concepts/end-effector|End Effector]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0312 - Volumetric Ergodic Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jueun Kwon, Max M. Sun, Todd Murphey

