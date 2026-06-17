---
doc_type: short
full_text: sources/0815 - Manipulating Elasto-Plastic Objects with 3D Occupancy and Learning-Based Predictive Control.md
---

# 0815. Manipulating Elasto-Plastic Objects with 3D Occupancy and Learning-Based Predictive Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Manipulating Elasto-Plastic Objects with 3D Occupancy and Learning-Based Predictive Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.16249v2
- PDF: https://arxiv.org/pdf/2505.16249v2

## Abstract-backed summary

Manipulating elasto-plastic objects remains a significant challenge due to severe self-occlusion,
difficulties of representation, and complicated dynamics. This work proposes a novel framework for
elasto-plastic object manipulation with a quasi-static assumption for motions, leveraging 3D
occupancy to represent such objects, a learned dynamics model trained with 3D occupancy, and a
learning-based predictive control algorithm to address these challenges effectively. We build a
novel data collection platform to collect full spatial information and propose a pipeline for
generating a 3D occupancy dataset. To infer the 3D occupancy during manipulation, an occupancy
prediction network is trained with multiple RGB images supervised by the generated dataset. We
design a deep neural network empowered by a 3D convolution neural network (CNN) and a graph neural
network (GNN) to predict the complex deformation with the inferred 3D occupancy results. A
learning-based predictive control algorithm is introduced to plan the robot actions, incorporating a
novel shape-based action initialization module specifically designed to improve the planner
efficiency. The proposed framework in this paper can successfully shape the elasto-plastic objects
into a given goal shape and has been verified in various experiments both in simulation and the real
world.

## Key concepts

- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/robot-control|Robot Control]]

## Source note

- [[sources/0815 - Manipulating Elasto-Plastic Objects with 3D Occupancy and Learning-Based Predictive Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhen Zhang, Xiangyu Chu, Yunxi Tang, Lulu Zhao, Jing Huang, Zhongliang Jiang, K. W. Samuel Au

