---
doc_type: short
full_text: sources/1706 - Adapting Point Cloud Analysis via Multimodal Bayesian Distribution Learning.md
---

# 1706. Adapting Point Cloud Analysis via Multimodal Bayesian Distribution Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adapting Point Cloud Analysis via Multimodal Bayesian Distribution Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Adapting_Point_Cloud_Analysis_via_Multimodal_Bayesian_Distribution_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Adapting_Point_Cloud_Analysis_via_Multimodal_Bayesian_Distribution_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Large multimodal 3D vision-language models show strong generalization across diverse 3D tasks, but
their performance still degrades under domain shifts. This has motivated recent studies on test-time
adaptation (TTA), which enables models to adapt online using test-time data. Among existing TTA
methods, cache-based mechanisms are widely adopted to leverage previously observed samples for
online prediction refinement. However, they store limited historical information, leading to
progressive information loss as the test stream evolves. In addition, their prediction logits are
fused heuristically, making adaptation unstable. To address these limitations, we propose BayesMM, a
multimodal Bayesian distribution learning framework for test-time point cloud analysis. BayesMM
models textual priors and streaming visual features of each class as Gaussian distributions. Textual
parameters are derived from semantic prompts, while visual parameters are updated online with
arriving samples. The two modalities are fused via Bayesian model averaging, which automatically
adjusts their contributions based on posterior evidence. This yields a unified prediction that
adapts to evolving test-time data without training. Extensive experiments on multiple point cloud
benchmarks demonstrate that BayesMM maintains robustness under distributional shifts, yielding over
4 percent average improvement.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1706 - Adapting Point Cloud Analysis via Multimodal Bayesian Distribution Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Xingyu, Yi, Liang, Wang, Shuo, Zhu, Wenbo, Wu, Yongliang, Zhu, Beier, Zhang, Hanwang

