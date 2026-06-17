---
doc_type: short
full_text: sources/1737 - Mixture of Prototypes for Test-time Adaptive Segmentation.md
---

# 1737. Mixture of Prototypes for Test-time Adaptive Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mixture of Prototypes for Test-time Adaptive Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Mixture_of_Prototypes_for_Test-time_Adaptive_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Mixture_of_Prototypes_for_Test-time_Adaptive_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-Time Adaptive Segmentation (TTA-Seg) aims to adapt a trained segmentation model to test data
under distribution shift in an unsupervised manner. Existing approaches typically utilize class-wise
prototypes to capture and transfer the source distribution, but inevitably neglect the diversity
within source samples. In this paper, we propose a new test-time adaptation paradigm based on the
mixture-of-experts (MoE), where domain experts are designed to 1) better capture the source
distribution, and 2) dynamically adjust their contribution in test case prediction. Specifically,
during source training, prototypes are derived as the class-wise average for source pixel features.
We then generate multiple experts through clustering these prototypes, providing each class with
several experts with enhanced representativeness. At test time, each instance prediction is drawn
from all experts' knowledge in an adaptive manner, i.e., a gating network assigns weights according
to instance-expert correlations. To optimize the system, we devise a min-max entropy optimization
scheme for the gating network but keeping the rest frozen, minimizing the entropy of model
prediction but maximizing the entropy in expert selection. Consequently, the model is urged to
derive confident predictions with effective utilization of domain experts, hence promoting the
adaptation.Experiments on two scenarios, Test-time Adaptation (TTA) and the more challenging
continual TTA, demonstrate that our approach achieves the new state-of-the-art performance.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1737 - Mixture of Prototypes for Test-time Adaptive Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Guangrui, Zhu, Zhengyu, Ge, Yongxin

