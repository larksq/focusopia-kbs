---
doc_type: short
full_text: sources/2090 - Unsupervised Multi-agent and Single-agent Perception from Cooperative Views.md
---

# 2090. Unsupervised Multi-agent and Single-agent Perception from Cooperative Views

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unsupervised Multi-agent and Single-agent Perception from Cooperative Views
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Unsupervised_Multi-agent_and_Single-agent_Perception_from_Cooperative_Views_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Unsupervised_Multi-agent_and_Single-agent_Perception_from_Cooperative_Views_CVPR_2026_paper.pdf

## Abstract-backed summary

The LiDAR-based multi-agent and single-agent perception has shown promising performance in
environmental understanding for robots and automated vehicles. However, there is no existing method
that simultaneously solves both multi-agent and single-agent perception in an unsupervised way. By
sharing sensor data between multiple agents via communication, this paper discovers two key
insights: 1) Improved point cloud density after the data sharing from cooperative views could
benefit unsupervised object classification, 2) Cooperative view of multiple agents can be used as
unsupervised guidance for the 3D object detection in the single view. Based on these two discovered
insights, we propose an Unsupervised Multi-agent and Single-agent (UMS) perception framework that
leverages multi-agent cooperation without human annotations to simultaneously solve multi-agent and
single-agent perception. UMS combines a learning-based Proposal Purifying Filter to better classify
the candidate proposals after multi-agent point cloud density cooperation, followed by a Progressive
Proposal Stabilizing module to yield reliable pseudo labels by the easy-to-hard curriculum learning.
Furthermore, we design a Cross-View Consensus Learning to use multi-agent cooperative view to guide
detection in single-agent view. Experimental results on two public datasets V2V4Real and OPV2V show
that our UMS method achieved significantly higher 3D detection performance than the state-of-the-art
methods on both multi-agent and single-agent perception tasks in an unsupervised setting.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]

## Source note

- [[sources/2090 - Unsupervised Multi-agent and Single-agent Perception from Cooperative Views]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Haochen, Li, Baolu, Li, Lei, Ren, Delin, Guo, Jiacheng, Qin, Minghai, Zhang, Tianyun, Yu, Hongkai

