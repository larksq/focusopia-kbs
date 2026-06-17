---
doc_type: source
venue: CVPR 2026
paper_index: 3400
---

# 3400. ActiveGrasp: Information-Guided Active Grasping with Calibrated Energy-based Model

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lei_ActiveGrasp_Information-Guided_Active_Grasping_with_Calibrated_Energy-based_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lei_ActiveGrasp_Information-Guided_Active_Grasping_with_Calibrated_Energy-based_Model_CVPR_2026_paper.pdf
- Authors: Lei, Boshu, Jiang, Wen, Daniilidis, Kostas
- Local PDF: not downloaded

## Linked summary

- [[summaries/3400 - ActiveGrasp - Information-Guided Active Grasping with Calibrated Energy-based Model]]

## Concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Grasping in a densely cluttered environment is a challenging task for robots. Previous methods tried
to solve this problem by actively gathering multiple views before grasp pose generation. However,
they either overlooked the importance of the grasp distribution for information gain estimation or
relied on the projection of the grasp distribution, which ignores the structure of grasp poses on
the SE(3) manifold. To tackle these challenges, we propose a calibrated energy-based model for grasp
pose generation and an active view selection method that estimates information gain from grasp
distribution. Our energy-based model captures the multi-modality nature of grasp distribution on the
SE(3) manifold. The energy level is calibrated to the success rate of grasps so that the predicted
distribution aligns with the real distribution. The next best view is selected by estimating the
information gain for grasp from the calibrated distribution conditioned on the reconstructed
environment, which could efficiently drive the robot to explore affordable parts of the target
object. Experiments on simulated environments and real robot setups demonstrate that our model could
successfully grasp objects in a cluttered environment with limited view budgets compared to previous
state-of-the-art models. Our simulated environment can serve as a reproducible platform for future
research on active grasping. The source code of our paper will be made public when the paper is
released to the public.

