---
doc_type: short
full_text: sources/1190 - Relative Position Matters - Trajectory Prediction and Planning with Polar Representation.md
---

# 1190. Relative Position Matters: Trajectory Prediction and Planning with Polar Representation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Relative Position Matters: Trajectory Prediction and Planning with Polar Representation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.11492v1
- PDF: https://arxiv.org/pdf/2508.11492v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/planning-that|Planning That]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/1190 - Relative Position Matters - Trajectory Prediction and Planning with Polar Representation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Bozhou Zhang, Nan Song, Bingzhao Gao, Li Zhang

