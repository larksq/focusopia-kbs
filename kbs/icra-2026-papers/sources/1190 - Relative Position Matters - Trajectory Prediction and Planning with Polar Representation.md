---
doc_type: source
venue: ICRA 2026
paper_index: 1190
---

# 1190. Relative Position Matters: Trajectory Prediction and Planning with Polar Representation

## Provenance

- arXiv: http://arxiv.org/abs/2508.11492v1
- PDF: https://arxiv.org/pdf/2508.11492v1
- Authors: Bozhou Zhang, Nan Song, Bingzhao Gao, Li Zhang
- Local PDF: not downloaded

## Linked summary

- [[summaries/1190 - Relative Position Matters - Trajectory Prediction and Planning with Polar Representation]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/planning-that|Planning That]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Abstract

Trajectory prediction and planning in autonomous driving are highly challenging due to the
complexity of predicting surrounding agents' movements and planning the ego agent's actions in
dynamic environments. Existing methods encode map and agent positions and decode future trajectories
in Cartesian coordinates. However, modeling the relationships between the ego vehicle and
surrounding traffic elements in Cartesian space can be suboptimal, as it does not naturally capture
the varying influence of different elements based on their relative distances and directions. To
address this limitation, we adopt the Polar coordinate system, where positions are represented by
radius and angle. This representation provides a more intuitive and effective way to model spatial
changes and relative relationships, especially in terms of distance and directional influence. Based
on this insight, we propose Polaris, a novel method that operates entirely in Polar coordinates,
distinguishing itself from conventional Cartesian-based approaches. By leveraging the Polar
representation, this method explicitly models distance and direction variations and captures
relative relationships through dedicated encoding and refinement modules, enabling more structured
and spatially aware trajectory prediction and planning. Extensive experiments on the challenging
prediction (Argoverse 2) and planning benchmarks (nuPlan) demonstrate that Polaris achieves
state-of-the-art performance.

