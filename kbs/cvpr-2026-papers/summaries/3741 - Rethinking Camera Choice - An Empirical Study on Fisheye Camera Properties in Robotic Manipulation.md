---
doc_type: short
full_text: sources/3741 - Rethinking Camera Choice - An Empirical Study on Fisheye Camera Properties in Robotic Manipulation.md
---

# 3741. Rethinking Camera Choice: An Empirical Study on Fisheye Camera Properties in Robotic Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Camera Choice: An Empirical Study on Fisheye Camera Properties in Robotic Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Rethinking_Camera_Choice_An_Empirical_Study_on_Fisheye_Camera_Properties_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Rethinking_Camera_Choice_An_Empirical_Study_on_Fisheye_Camera_Properties_CVPR_2026_paper.pdf

## Abstract-backed summary

The adoption of fisheye cameras in robotic manipulation, driven by their exceptionally wide Field of
View (FoV), is rapidly outpacing a systematic understanding of their downstream effects on policy
learning. This paper presents the first comprehensive empirical study to bridge this gap, rigorously
analyzing the properties of wrist-mounted fisheye cameras for imitation learning. Through extensive
experiments in both simulation and the real world, we investigate three critical research questions:
spatial localization, scene generalization, and hardware generalization. Our investigation reveals
that: (1) The wide FoV significantly enhances spatial localization, but this benefit is critically
contingent on the visual complexity of the environment. (2) Fisheye-trained policies, while prone to
overfitting in simple scenes, unlock superior scene generalization when trained with sufficient
environmental diversity. (3) While naive cross-camera transfer leads to failures, we identify the
root cause as scale overfitting and demonstrate that hardware generalization performance can be
improved with a simple Random Scale Augmentation (RSA) strategy. Collectively, our findings provide
concrete, actionable guidance for the large-scale collection and effective use of fisheye datasets
in robotic learning.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/3741 - Rethinking Camera Choice - An Empirical Study on Fisheye Camera Properties in Robotic Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xue, Han, Min, Nan, Liu, Xiaotong, Chen, Wendi, Fang, Yuan, Lv, Jun, Lu, Cewu, Wen, Chuan

