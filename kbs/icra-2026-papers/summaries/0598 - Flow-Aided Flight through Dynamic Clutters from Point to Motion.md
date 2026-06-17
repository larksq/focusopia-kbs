---
doc_type: short
full_text: sources/0598 - Flow-Aided Flight through Dynamic Clutters from Point to Motion.md
---

# 0598. Flow-Aided Flight through Dynamic Clutters from Point to Motion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Flow-Aided Flight through Dynamic Clutters from Point to Motion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.16372v2
- PDF: https://arxiv.org/pdf/2511.16372v2

## Abstract-backed summary

Challenges in traversing dynamic clutters lie mainly in the efficient perception of the
environmental dynamics and the generation of evasive behaviors considering obstacle movement.
Previous solutions have made progress in explicitly modeling the dynamic obstacle motion for
avoidance, but this key dependency of decision-making is time-consuming and unreliable in highly
dynamic scenarios with occlusions. On the contrary, without introducing object detection, tracking,
and prediction, we empower the reinforcement learning (RL) with single LiDAR sensing to realize an
autonomous flight system directly from point to motion. For exteroception, a depth sensing distance
map achieving fixed-shape, low-resolution, and detail-safe is encoded from raw point clouds, and an
environment change sensing point flow is adopted as motion features extracted from multi-frame
observations. These two are integrated into a lightweight and easy-to-learn representation of
complex dynamic environments. For action generation, the behavior of avoiding dynamic threats in
advance is implicitly driven by the proposed change-aware sensing representation, where the policy
optimization is indicated by the relative motion modulated distance field. With the
deployment-friendly sensing simulation and dynamics model-free acceleration control, the proposed
system shows a superior success rate and adaptability to alternatives, and the policy derived from
the simulator can drive a real-world quadrotor with safe maneuvers.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/highly-dynamic|Highly Dynamic]]
- [[concepts/point-clouds|Point Clouds]]

## Source note

- [[sources/0598 - Flow-Aided Flight through Dynamic Clutters from Point to Motion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Bowen Xu, Zexuan Yan, Minghao Lu, Xiyu Fan, Yi Luo, Youshen Lin, Zhiqiang Chen, Yeke Chen, Qiyuan Qiao, Peng Lu

