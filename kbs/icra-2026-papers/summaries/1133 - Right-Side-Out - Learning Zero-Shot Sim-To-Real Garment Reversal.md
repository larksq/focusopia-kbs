---
doc_type: short
full_text: sources/1133 - Right-Side-Out - Learning Zero-Shot Sim-To-Real Garment Reversal.md
---

# 1133. Right-Side-Out: Learning Zero-Shot Sim-To-Real Garment Reversal

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Right-Side-Out: Learning Zero-Shot Sim-To-Real Garment Reversal
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.15953v2
- PDF: https://arxiv.org/pdf/2509.15953v2

## Abstract-backed summary

Turning garments right-side out is a challenging manipulation task: it is highly dynamic, entails
rapid contact changes, and is subject to severe visual occlusion. We introduce Right-Side-Out, a
zero-shot sim-to-real framework that effectively solves this challenge by exploiting task
structures. We decompose the task into Drag/Fling to create and stabilize an access opening,
followed by Insert&Pull to invert the garment. Each step uses a depth-inferred,
keypoint-parameterized bimanual primitive that sharply reduces the action space while preserving
robustness. Efficient data generation is enabled by our custom-built, high-fidelity, GPU-parallel
Material Point Method (MPM) simulator that models thin-shell deformation and provides robust and
efficient contact handling for batched rollouts. Built on the simulator, our fully automated
pipeline scales data generation by randomizing garment geometry, material parameters, and
viewpoints, producing depth, masks, and per-primitive keypoint labels without any human annotations.
With a single depth camera, policies trained entirely in simulation deploy zero-shot on real
hardware, achieving up to 81.3% success rate. By employing task decomposition and high fidelity
simulation, our framework enables tackling highly dynamic, severely occluded tasks without laborious
human demonstrations.

## Key concepts

- [[concepts/action-space|Action Space]]
- [[concepts/high-fidelity|High Fidelity]]
- [[concepts/highly-dynamic|Highly Dynamic]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/1133 - Right-Side-Out - Learning Zero-Shot Sim-To-Real Garment Reversal]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Chang Yu, Siyu Ma, Wenxin Du, Zeshun Zong, Han Xue, Wendi Chen, Cewu Lu, Yin Yang, Xuchen Han, Joseph Masterjohn, Alejandro Castro, Chenfanfu Jiang

