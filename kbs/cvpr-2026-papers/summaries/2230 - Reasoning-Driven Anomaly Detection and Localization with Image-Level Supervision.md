---
doc_type: short
full_text: sources/2230 - Reasoning-Driven Anomaly Detection and Localization with Image-Level Supervision.md
---

# 2230. Reasoning-Driven Anomaly Detection and Localization with Image-Level Supervision

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reasoning-Driven Anomaly Detection and Localization with Image-Level Supervision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jin_Reasoning-Driven_Anomaly_Detection_and_Localization_with_Image-Level_Supervision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jin_Reasoning-Driven_Anomaly_Detection_and_Localization_with_Image-Level_Supervision_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models (MLLMs) have recently demonstrated remarkable reasoning and
perceptual abilities for anomaly detection. However, most approaches remain confined to image-level
anomaly detection and textual reasoning, while pixel-level localization still relies on external
vision modules and dense annotations. In this work, we activate the intrinsic reasoning potential of
MLLMs to perform anomaly detection, pixel-level localization, and interpretable reasoning solely
from image-level supervision, without any auxiliary components or pixel-wise labels. Specifically,
we propose Reasoning-Driven Anomaly Localization (ReAL), which extracts anomaly-related tokens from
the autoregressive reasoning process and aggregates their attention responses to produce pixel-level
anomaly maps. We further introduce a Consistency-Guided Reasoning Optimization (CGRO) module that
leverages reinforcement learning to align reasoning tokens with visual attentions, resulting in more
coherent reasoning and accurate anomaly localization. Extensive experiments on four public
benchmarks demonstrate that our method significantly improves anomaly detection, localization, and
interpretability. Remarkably, despite relying solely on image-level supervision, our approach
achieves performance competitive with MLLM-based methods trained under dense pixel-level
supervision. Code is available at https://github.com/YizhouJin313/ReADL.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/2230 - Reasoning-Driven Anomaly Detection and Localization with Image-Level Supervision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jin, Yizhou, Feng, Yuezhu, Zhang, Jinjin, Wang, Peng, Liu, Qingjie, Wang, Yunhong

