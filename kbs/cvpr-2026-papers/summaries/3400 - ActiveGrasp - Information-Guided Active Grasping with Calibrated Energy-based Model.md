---
doc_type: short
full_text: sources/3400 - ActiveGrasp - Information-Guided Active Grasping with Calibrated Energy-based Model.md
---

# 3400. ActiveGrasp: Information-Guided Active Grasping with Calibrated Energy-based Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** ActiveGrasp: Information-Guided Active Grasping with Calibrated Energy-based Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lei_ActiveGrasp_Information-Guided_Active_Grasping_with_Calibrated_Energy-based_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lei_ActiveGrasp_Information-Guided_Active_Grasping_with_Calibrated_Energy-based_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/3400 - ActiveGrasp - Information-Guided Active Grasping with Calibrated Energy-based Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lei, Boshu, Jiang, Wen, Daniilidis, Kostas

