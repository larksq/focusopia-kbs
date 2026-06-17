---
doc_type: short
full_text: sources/2640 - Boosting Vision-Language-Action Finetuning with Feasible Action Neighborhood Prior.md
---

# 2640. Boosting Vision-Language-Action Finetuning with Feasible Action Neighborhood Prior

**Source type:** CVPR 2026 accepted paper
**Paper title:** Boosting Vision-Language-Action Finetuning with Feasible Action Neighborhood Prior
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Niu_Boosting_Vision-Language-Action_Finetuning_with_Feasible_Action_Neighborhood_Prior_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Niu_Boosting_Vision-Language-Action_Finetuning_with_Feasible_Action_Neighborhood_Prior_CVPR_2026_paper.pdf

## Abstract-backed summary

In real-world robotic manipulation, states typically admit a neighborhood of near-equivalent
actions. That is, for each state, there exist a feasible action neighborhood (FAN) rather than a
single correct action, within which motions yield indistinguishable progress. However, prevalent VLA
training methodologies are directly inherited from linguistic settings and do not exploit the FAN
property, thus leading to poor generalization and low sample efficiency. To address this limitation,
we introduce a FAN-guided regularizer that shapes the model's output distribution to align with the
geometry of FAN. Concretely, we introduce a Gaussian prior that promotes locally smooth and unimodal
predictions around the preferred direction and magnitude. In extensive experiments across both
reinforced finetuning (RFT) and supervised finetuning (SFT), our method achieves significant
improvement in sample efficiency, and success rate in both in-distribution and out-of-distribution
(OOD) scenarios. By aligning with the intrinsic action tolerance of physical manipulation,
FAN-guided regularization provides a principled and practical method for sample-efficient, and
generalizable VLA adaptation. The source code is publicly available at:
https://github.com/Haochen-Niu/FAN-VLA.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2640 - Boosting Vision-Language-Action Finetuning with Feasible Action Neighborhood Prior]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Niu, Haochen, Zhang, Kanyu, Yin, Shuyu, Guo, Qinghai, Liu, Peilin, Wen, Fei

