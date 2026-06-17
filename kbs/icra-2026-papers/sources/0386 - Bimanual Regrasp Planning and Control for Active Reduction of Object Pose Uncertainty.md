---
doc_type: source
venue: ICRA 2026
paper_index: 386
---

# 0386. Bimanual Regrasp Planning and Control for Active Reduction of Object Pose Uncertainty

## Provenance

- arXiv: http://arxiv.org/abs/2503.22240v4
- PDF: https://arxiv.org/pdf/2503.22240v4
- Authors: Ryuta Nagahama, Weiwei Wan, Zhengtao Hu, Kensuke Harada
- Local PDF: not downloaded

## Linked summary

- [[summaries/0386 - Bimanual Regrasp Planning and Control for Active Reduction of Object Pose Uncertainty]]

## Concepts

- [[concepts/control-robotic|Control Robotic]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]
- [[concepts/task-planning|Task Planning]]

## Abstract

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

