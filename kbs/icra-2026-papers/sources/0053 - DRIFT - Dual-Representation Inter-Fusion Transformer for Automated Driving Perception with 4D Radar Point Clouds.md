---
doc_type: source
venue: ICRA 2026
paper_index: 53
---

# 0053. DRIFT: Dual-Representation Inter-Fusion Transformer for Automated Driving Perception with 4D Radar Point Clouds

## Provenance

- arXiv: http://arxiv.org/abs/2603.09695v2
- PDF: https://arxiv.org/pdf/2603.09695v2
- Authors: Siqi Pei, Andras Palffy, Dariu M. Gavrila
- Local PDF: not downloaded

## Linked summary

- [[summaries/0053 - DRIFT - Dual-Representation Inter-Fusion Transformer for Automated Driving Perception with 4D Radar Point Clouds]]

## Concepts

- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/low-cost|Low Cost]]
- [[concepts/point-cloud|Point Cloud]]
- [[concepts/point-clouds|Point Clouds]]

## Abstract

4D radars, which provide 3D point cloud data along with Doppler velocity, are attractive components
of modern automated driving systems due to their low cost and robustness under adverse weather
conditions. However, they provide a significantly lower point cloud density than LiDAR sensors. This
makes it important to exploit not only local but also global contextual scene information. This
paper proposes DRIFT, a model that effectively captures and fuses both local and global contexts
through a dual-path architecture. The model incorporates a point path to aggregate fine-grained
local features and a pillar path to encode coarse-grained global features. These two parallel paths
are intertwined via novel feature-sharing layers at multiple stages, enabling full utilization of
both representations. DRIFT is evaluated on the widely used View-of-Delft (VoD) dataset and a
proprietary internal dataset. It outperforms the baselines on the tasks of object detection and/or
free road estimation. For example, DRIFT achieves a mean average precision (mAP) of 52.6% (compared
to, say, 45.4% of CenterPoint) on the VoD dataset.

