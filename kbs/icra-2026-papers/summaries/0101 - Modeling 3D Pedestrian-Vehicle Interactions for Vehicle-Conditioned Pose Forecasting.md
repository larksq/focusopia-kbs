---
doc_type: short
full_text: sources/0101 - Modeling 3D Pedestrian-Vehicle Interactions for Vehicle-Conditioned Pose Forecasting.md
---

# 0101. Modeling 3D Pedestrian-Vehicle Interactions for Vehicle-Conditioned Pose Forecasting

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Modeling 3D Pedestrian-Vehicle Interactions for Vehicle-Conditioned Pose Forecasting
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.08962v1
- PDF: https://arxiv.org/pdf/2602.08962v1

## Abstract-backed summary

Accurately predicting pedestrian motion is crucial for safe and reliable autonomous driving in
complex urban environments. In this work, we present a 3D vehicle-conditioned pedestrian pose
forecasting framework that explicitly incorporates surrounding vehicle information. To support this,
we enhance the Waymo-3DSkelMo dataset with aligned 3D vehicle bounding boxes, enabling realistic
modeling of multi-agent pedestrian-vehicle interactions. We introduce a sampling scheme to
categorize scenes by pedestrian and vehicle count, facilitating training across varying interaction
complexities. Our proposed network adapts the TBIFormer architecture with a dedicated vehicle
encoder and pedestrian-vehicle interaction cross-attention module to fuse pedestrian and vehicle
features, allowing predictions to be conditioned on both historical pedestrian motion and
surrounding vehicles. Extensive experiments demonstrate substantial improvements in forecasting
accuracy and validate different approaches for modeling pedestrian-vehicle interactions,
highlighting the importance of vehicle-aware 3D pose prediction for autonomous driving. Code is
available at: https://github.com/GuangxunZhu/VehCondPose3D

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/pose-estimation|Pose Estimation]]

## Source note

- [[sources/0101 - Modeling 3D Pedestrian-Vehicle Interactions for Vehicle-Conditioned Pose Forecasting]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Guangxun Zhu, Xuan Liu, Nicolas Pugeault, Chongfeng Wei, Edmond S. L. Ho

