---
doc_type: short
full_text: sources/0386 - Bimanual Regrasp Planning and Control for Active Reduction of Object Pose Uncertainty.md
---

# 0386. Bimanual Regrasp Planning and Control for Active Reduction of Object Pose Uncertainty

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Bimanual Regrasp Planning and Control for Active Reduction of Object Pose Uncertainty
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.22240v4
- PDF: https://arxiv.org/pdf/2503.22240v4

## Abstract-backed summary

Precisely grasping an object is a challenging task due to pose uncertainties. Conventional methods
have used cameras and fixtures to reduce object uncertainty. They are effective but require
intensive preparation, such as designing jigs based on the object geometry and calibrating cameras
with high-precision tools fabricated using lasers. In this study, we propose a method to reduce the
uncertainty of the position and orientation of a grasped object without using a fixture or a camera.
Our method is based on the concept that the flat finger pads of a parallel gripper can reduce
uncertainty along its opening/closing direction through flat surface contact. Three orthogonal
grasps by parallel grippers with flat finger pads collectively constrain an object's position and
orientation to a unique state. Guided by the concepts, we develop a regrasp planning and admittance
control approach that sequentially finds and leverages three orthogonal grasps of two robotic arms
to actively reduce uncertainties in the object pose. We evaluated the proposed method on different
initial object uncertainties and verified that it had good repeatability. The deviation levels of
the experimental trials were on the same order of magnitude as those of an optical tracking system,
demonstrating strong relative inference performance.

## Key concepts

- [[concepts/control-robotic|Control Robotic]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]
- [[concepts/task-planning|Task Planning]]

## Source note

- [[sources/0386 - Bimanual Regrasp Planning and Control for Active Reduction of Object Pose Uncertainty]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ryuta Nagahama, Weiwei Wan, Zhengtao Hu, Kensuke Harada

