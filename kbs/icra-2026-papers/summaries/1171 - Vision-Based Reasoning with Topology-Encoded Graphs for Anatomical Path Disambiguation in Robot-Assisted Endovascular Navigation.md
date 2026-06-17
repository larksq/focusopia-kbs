---
doc_type: short
full_text: sources/1171 - Vision-Based Reasoning with Topology-Encoded Graphs for Anatomical Path Disambiguation in Robot-Assisted Endovascular Navigation.md
---

# 1171. Vision-Based Reasoning with Topology-Encoded Graphs for Anatomical Path Disambiguation in Robot-Assisted Endovascular Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Vision-Based Reasoning with Topology-Encoded Graphs for Anatomical Path Disambiguation in Robot-Assisted Endovascular Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.20215v1
- PDF: https://arxiv.org/pdf/2602.20215v1

## Abstract-backed summary

Robotic-assisted percutaneous coronary intervention (PCI) is constrained by the inherent limitations
of 2D Digital Subtraction Angiography (DSA). Unlike physicians, who can directly manipulate
guidewires and integrate tactile feedback with their prior anatomical knowledge, teleoperated
robotic systems must rely solely on 2D projections. This mode of operation, simultaneously lacking
spatial context and tactile sensation, may give rise to projection-induced ambiguities at vascular
bifurcations. To address this challenge, we propose a two-stage framework (SCAR-UNet-GAT) for
real-time robotic path planning. In the first stage, SCAR-UNet, a
spatial-coordinate-attention-regularized U-Net, is employed for accurate coronary vessel
segmentation. The integration of multi-level attention mechanisms enhances the delineation of thin,
tortuous vessels and improves robustness against imaging noise. From the resulting binary masks,
vessel centerlines and bifurcation points are extracted, and geometric descriptors (e.g., branch
diameter, intersection angles) are fused with local DSA patches to construct node features. In the
second stage, a Graph Attention Network (GAT) reasons over the vessel graph to identify anatomically
consistent and clinically feasible trajectories, effectively distinguishing true bifurcations from
projection-induced false crossings. On a clinical DSA dataset, SCAR-UNet achieved a Dice coefficient
of 93.1%. For path disambiguation, the proposed GAT-based method attained a success rate of 95.0%
and a target-arrival success rate of 90.0%, substantially outperforming conventional shortest-path
planning (60.0% and 55.0%) and heuristic-based planning (75.0% and 70.0%). Validation on a robotic
platform further confirmed the practical feasibility and robustness of the proposed framework.

## Key concepts

- [[concepts/assisted-endovascular|Assisted Endovascular]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-assisted|Robot Assisted]]
- [[concepts/robot-navigation|Robot Navigation]]

## Source note

- [[sources/1171 - Vision-Based Reasoning with Topology-Encoded Graphs for Anatomical Path Disambiguation in Robot-Assisted Endovascular Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiyuan Zhao, Zhengyu Shi, Wentong Tian, Tianliang Yao, Dong Liu, Tao Liu, Yizhe Wu, Peng Qi

