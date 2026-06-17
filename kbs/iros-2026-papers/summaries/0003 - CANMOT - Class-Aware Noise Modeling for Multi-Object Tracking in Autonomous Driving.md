---
doc_type: short
full_text: sources/0003 - CANMOT - Class-Aware Noise Modeling for Multi-Object Tracking in Autonomous Driving.md
---

# 0003. CANMOT: Class-Aware Noise Modeling for Multi-Object Tracking in Autonomous Driving

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** CANMOT: Class-Aware Noise Modeling for Multi-Object Tracking in Autonomous Driving
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.03590v1
- PDF: https://arxiv.org/pdf/2606.03590v1

## Abstract-backed summary

Kalman filter (KF)-based multi-object tracking (MOT) remains a strong baseline for autonomous
driving due to its strong performance, computational efficiency and interpretability. In most
practical systems, the process noise and measurement noise covariances are defined globally and
shared across object classes, presuming identical uncertainty characteristics across heterogeneous
traffic participants. This work revisits this assumption and proposes CANMOT, a class-aware and
object-aligned noise modeling framework for KF-based 3D MOT. Class-specific diagonal process and
measurement covariance matrices are introduced and optionally expressed in the object coordinate
frame to preserve longitudinal-lateral anisotropy. Systematic experiments on the nuScenes benchmark
show that class-aware and object-aligned noise modeling improves tracking performance and
substantially reduces identity switches compared to state-of-the-art (SotA). In addition, the
consistency of the estimated uncertainty is analyzed using the Average Normalized Estimation Error
Squared (ANEES) and $χ^2$-based violation tests. The results reveal severe overconfidence in
standard KF-based MOT baselines. While the proposed formulation improves calibration without
modifying the underlying filtering framework, it still exhibits substantial inconsistency,
highlighting the need for further research in this area. Code is available at
https://github.com/rst-tu-dortmund/learned-3d-nms.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-while|Autonomous Driving While]]
- [[concepts/autonomous-driving-while-end|Autonomous Driving While End]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]

## Source note

- [[sources/0003 - CANMOT - Class-Aware Noise Modeling for Multi-Object Tracking in Autonomous Driving]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Timo Osterburg, Stefan Schütte, Torsten Bertram

