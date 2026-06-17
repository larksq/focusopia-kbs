---
doc_type: short
full_text: sources/3677 - Heuristic Self-Paced Learning for Domain Adaptive Semantic Segmentation under Adverse Conditions.md
---

# 3677. Heuristic Self-Paced Learning for Domain Adaptive Semantic Segmentation under Adverse Conditions

**Source type:** CVPR 2026 accepted paper
**Paper title:** Heuristic Self-Paced Learning for Domain Adaptive Semantic Segmentation under Adverse Conditions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Heuristic_Self-Paced_Learning_for_Domain_Adaptive_Semantic_Segmentation_under_Adverse_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Heuristic_Self-Paced_Learning_for_Domain_Adaptive_Semantic_Segmentation_under_Adverse_CVPR_2026_paper.pdf

## Abstract-backed summary

The learning order of semantic classes significantly impacts unsupervised domain adaptation for
semantic segmentation, especially under adverse weather conditions. Most existing curricula rely on
handcrafted heuristics (e.g., fixed uncertainty metrics) and follow a static schedule, which fails
to adapt to a model's evolving, high-dimensional training dynamics, leading to category bias.
Inspired by Reinforcement Learning, we cast curriculum learning as a sequential decision problem and
propose an autonomous class scheduler. This scheduler consists of two components: (i) a
high-dimensional state encoder that maps the model's training status into a latent space and
distills key features indicative of progress, and (ii) a category-fair policy-gradient objective
that ensures balanced improvement across classes. Coupled with mixed source-target supervision, the
learned class rankings direct the network's focus to the most informative classes at each stage,
enabling more adaptive and dynamic learning. It is worth noting that our method achieves
state-of-the-art performance on three widely used benchmarks (e.g., ACDC, Dark Zurich, and Nighttime
Driving) and shows generalization ability in synthetic-to-real semantic segmentation.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3677 - Heuristic Self-Paced Learning for Domain Adaptive Semantic Segmentation under Adverse Conditions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Shiqin, Chen, Haoyang, Huang, Huaizhou, He, Yinkan, Sun, Dongfang, Chen, Xiaoqing, Liu, Xingyu, Wang, Zheng, Zhao, Kaiyan

