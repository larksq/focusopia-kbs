---
doc_type: short
full_text: sources/0641 - SG-Reg - Generalizable and Efficient Scene Graph Registration.md
---

# 0641. SG-Reg: Generalizable and Efficient Scene Graph Registration

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SG-Reg: Generalizable and Efficient Scene Graph Registration
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.14440v2
- PDF: https://arxiv.org/pdf/2504.14440v2

## Abstract-backed summary

This paper addresses the challenges of registering two rigid semantic scene graphs, an essential
capability when an autonomous agent needs to register its map against a remote agent, or against a
prior map. The hand-crafted descriptors in classical semantic-aided registration, or the
ground-truth annotation reliance in learning-based scene graph registration, impede their
application in practical real-world environments. To address the challenges, we design a scene graph
network to encode multiple modalities of semantic nodes: open-set semantic feature, local topology
with spatial awareness, and shape feature. These modalities are fused to create compact semantic
node features. The matching layers then search for correspondences in a coarse-to-fine manner. In
the back-end, we employ a robust pose estimator to decide transformation according to the
correspondences. We manage to maintain a sparse and hierarchical scene representation. Our approach
demands fewer GPU resources and fewer communication bandwidth in multi-agent tasks. Moreover, we
design a new data generation approach using vision foundation models and a semantic mapping module
to reconstruct semantic scene graphs. It differs significantly from previous works, which rely on
ground-truth semantic annotations to generate data. We validate our method in a two-agent SLAM
benchmark. It significantly outperforms the hand-crafted baseline in terms of registration success
rate. Compared to visual loop closure networks, our method achieves a slightly higher registration
recall while requiring only 52 KB of communication bandwidth for each query frame. Code available
at: \href{http://github.com/HKUST-Aerial
-Robotics/SG-Reg}{http://github.com/HKUST-Aerial-Robotics/SG-Reg}.

## Key concepts

- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/multi-agent|Multi Agent]]

## Source note

- [[sources/0641 - SG-Reg - Generalizable and Efficient Scene Graph Registration]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Chuhao Liu, Zhijian Qiao, Jieqi Shi, Ke Wang, Peize Liu, Shaojie Shen

