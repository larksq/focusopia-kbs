---
doc_type: short
full_text: sources/0002 - Multi-Agent Next-Best-View Optimization for Risk-Averse Planning.md
---

# 0002. Multi-Agent Next-Best-View Optimization for Risk-Averse Planning

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Multi-Agent Next-Best-View Optimization for Risk-Averse Planning
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.04158v1
- PDF: https://arxiv.org/pdf/2606.04158v1

## Abstract-backed summary

Multi-agent Next-Best-View (NBV) selection for safe path planning in uncertain and unknown
environments requires informative, safety-aware, and efficient coordination. Centralized approaches
rely on sharing raw sensor data or significant communication overhead, resulting in limited
scalability. We propose a distributed, risk-aware multi-agent NBV framework in which each robot
maintains a private local 3D Gaussian Splatting map and the team jointly maximizes expected
information gain (EIG) restricted to masked zones along planned trajectories. The resulting
distributed objective is solved by Consensus ADMM (C-ADMM) over a communication graph, with each
robot exchanging only candidate viewpoints, planned trajectory descriptors, and scalar EIG
contributions. Collision risk along each trajectory is modeled via Average Value-at-Risk (AV@R) over
the local 3DGS map and used both to shape the masking radius and to score planned paths. Experiments
in Gibson environments at multiple team sizes show that the distributed formulation approaches the
centralized baseline in mapping quality and trajectory safety while reducing communication by orders
of magnitude.

## Key concepts

- [[concepts/agent-next|Agent Next]]
- [[concepts/agent-next-best|Agent Next Best]]
- [[concepts/agent-next-best-view|Agent Next Best View]]
- [[concepts/multi-robot|Multi Robot]]

## Source note

- [[sources/0002 - Multi-Agent Next-Best-View Optimization for Risk-Averse Planning]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Amirhossein Mollaei Khass, Vivek Pandey, Guangyi Liu, Athanasios Cosse, Emrah Bayrak, Nader Motee

