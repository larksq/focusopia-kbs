---
doc_type: short
full_text: sources/2280 - Modeling Cross-vision Synergy for Unified Large Vision Model.md
---

# 2280. Modeling Cross-vision Synergy for Unified Large Vision Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Modeling Cross-vision Synergy for Unified Large Vision Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Modeling_Cross-vision_Synergy_for_Unified_Large_Vision_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Modeling_Cross-vision_Synergy_for_Unified_Large_Vision_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in large vision models (LVMs) have shifted from modality-specific designs toward
unified architectures that jointly process images, videos, and 3D data. However, existing unified
LVMs primarily pursue functional integration, while overlooking the deeper goal of cross-vision
synergy: the ability to reason over complementary priors across visual modalities. To address this,
we present PolyV, a unified LVM that achieves cross-vision synergy at both the architectural and
training levels. Architecturally, PolyV adopts a sparse Mixture-of-Experts LVM coordinated by a
dynamic modality router, allowing each expert to specialize in modality-specific priors while
enabling bidirectional interaction and mutual refinement across modalities. Training-wise, a
synergy-aware paradigm combines modality-specific pretraining with coarse-to-fine synergy tuning via
knowledge distillation and object-/relation-level alignment. Extensive experiments on 10 benchmarks
spanning image, video, and 3D understanding, including synergy-focused datasets requiring spatial or
temporal priors, demonstrate that PolyV consistently outperforms existing models, achieving over 10%
average improvement over its backbone. Overall, PolyV establishes a unified framework for
synesthetic visual reasoning, advancing toward truly synergistic LVMs.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/2280 - Modeling Cross-vision Synergy for Unified Large Vision Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Shengqiong, Wu, Lanhu, Bao, Mingyang, Xu, Wenhao, Zhang, Hanwang, Yan, Shuicheng, Fei, Hao, Chua, Tat-Seng

