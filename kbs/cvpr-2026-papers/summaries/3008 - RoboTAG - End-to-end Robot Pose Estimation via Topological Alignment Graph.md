---
doc_type: short
full_text: sources/3008 - RoboTAG - End-to-end Robot Pose Estimation via Topological Alignment Graph.md
---

# 3008. RoboTAG: End-to-end Robot Pose Estimation via Topological Alignment Graph

**Source type:** CVPR 2026 accepted paper
**Paper title:** RoboTAG: End-to-end Robot Pose Estimation via Topological Alignment Graph
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_RoboTAG_End-to-end_Robot_Pose_Estimation_via_Topological_Alignment_Graph_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_RoboTAG_End-to-end_Robot_Pose_Estimation_via_Topological_Alignment_Graph_CVPR_2026_paper.pdf

## Abstract-backed summary

Estimating robot pose from a monocular RGB image is a challenge in robotics and computer vision.
Existing methods typically build networks on top of 2D visual backbones and depend heavily on
labeled data for training, which is often scarce in real-world scenarios, causing a sim-to-real gap.
Moreover, these approaches reduce the 3D-based problem to 2D domain, neglecting the 3D priors. To
address these, we propose Robot Topological Alignment Graph (RoboTAG), which incorporates a 3D
branch to inject 3D priors while enabling co-evolution of the 2D and 3D representations, alleviating
the reliance on labels. Specifically, the RoboTAG consists of a 3D branch and a 2D branch, where
nodes represent the states of the camera and robot system, and edges capture the dependencies
between these variables or denote alignments between them. Closed loops are then defined in the
graph, on which a consistency supervision across branches can be applied. Experimental results
demonstrate that our method is effective across robot types, suggesting new possibilities of
alleviating the data bottleneck in robotics.

## Key concepts

- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/3008 - RoboTAG - End-to-end Robot Pose Estimation via Topological Alignment Graph]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yifan, Zhan, Fangneng, Li, Wanhua, Sun, Haowen, Fragkiadaki, Katerina, Pfister, Hanspeter

