---
doc_type: short
full_text: sources/1191 - Active Next-Best-View Optimization for Risk-Averse Path Planning.md
---

# 1191. Active Next-Best-View Optimization for Risk-Averse Path Planning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Active Next-Best-View Optimization for Risk-Averse Path Planning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.06481v1
- PDF: https://arxiv.org/pdf/2510.06481v1

## Abstract-backed summary

Safe navigation in uncertain environments requires planning methods that integrate risk aversion
with active perception. In this work, we present a unified framework that refines a coarse reference
path by constructing tail-sensitive risk maps from Average Value-at-Risk statistics on an
online-updated 3D Gaussian-splat Radiance Field. These maps enable the generation of locally safe
and feasible trajectories. In parallel, we formulate Next-Best-View (NBV) selection as an
optimization problem on the SE(3) pose manifold, where Riemannian gradient descent maximizes an
expected information gain objective to reduce uncertainty most critical for imminent motion. Our
approach advances the state-of-the-art by coupling risk-averse path refinement with NBV planning,
while introducing scalable gradient decompositions that support efficient online updates in complex
environments. We demonstrate the effectiveness of the proposed framework through extensive
computational studies.

## Key concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/planning-that|Planning That]]

## Source note

- [[sources/1191 - Active Next-Best-View Optimization for Risk-Averse Path Planning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Amirhossein Mollaei Khass, Guangyi Liu, Vivek Pandey, Wen Jiang, Boshu Lei, Kostas Daniilidis, Nader Motee

