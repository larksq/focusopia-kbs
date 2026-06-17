---
doc_type: short
full_text: sources/4053 - From Softmax to Dirichlet - Evidential Learning for Semi-supervised Semantic Segmentation.md
---

# 4053. From Softmax to Dirichlet: Evidential Learning for Semi-supervised Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Softmax to Dirichlet: Evidential Learning for Semi-supervised Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mai_From_Softmax_to_Dirichlet_Evidential_Learning_for_Semi-supervised_Semantic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mai_From_Softmax_to_Dirichlet_Evidential_Learning_for_Semi-supervised_Semantic_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

The critical challenge of semi-supervised semantic segmentation lies in how to fully exploit a large
volume of unlabeled data to improve the model's generalization performance for robust segmentation.
However, existing softmax scores-based filtering methods tend to be affected by the overconfidence
issue in neural networks, leading to the inclusion of incorrect pseudo-labels that negatively impact
the training process. In this paper, we propose a novel evidential learning framework to explicitly
model the prediction uncertainty for reliable pseudo-label selection. By modeling the distribution
of class probabilities using Dirichlet distributions, we obtain principled and improved uncertainty
estimates from a distributional perspective. Furthermore, we propose HESS (Hyper-ESS), decoupling
the modeling of exclusive and collective evidence for comprehensive evidence perception, to yield
more accurate uncertainty estimates. Extensive experiments on three challenging benchmarks
demonstrate that integrating HESS into existing semi-supervised semantic segmentation frameworks
consistently improves performance, benefiting from more reliable pseudo-label selection. Our work
sheds light on the potential of evidential learning in semi-supervised semantic segmentation and
opens up new avenues for future research.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/4053 - From Softmax to Dirichlet - Evidential Learning for Semi-supervised Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mai, Huayu, Sun, Rui, Chen, Yujia, Li, Wangkai, Wang, Bingzhou, Li, Aibing, He, Zhangyu, Wang, Yuan

