---
doc_type: short
full_text: sources/2787 - Compositional Transformation Reasoning for Composed Video Retrieval.md
---

# 2787. Compositional Transformation Reasoning for Composed Video Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** Compositional Transformation Reasoning for Composed Video Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Compositional_Transformation_Reasoning_for_Composed_Video_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Compositional_Transformation_Reasoning_for_Composed_Video_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Composed Video Retrieval aims to retrieve a target video given a reference video and a textual
modification describing the desired change. The core challenge lies in modeling compositional
multimodal transformations, i.e., how entities, actions, and scenes evolve across video and language
modalities in response to fine-grained textual edits. Existing methods address this issue by
training on large-scale video-text-video triplets or by generating dense textual descriptions to
capture subtle visual differences. However, these supervised approaches often rely on noisy
web-scale data and dataset-specific correspondences, leading to overfitting and limited
generalization in diverse or fine-grained scenarios, while also failing to effectively model
compositional and temporal transformations. We propose Multi-objective Reasoning (MoRe), a zero-shot
framework based on MLLMs for multi-objective candidate selection and fine-grained transformation
reasoning. Our method decomposes the compositional transformation into three complementary reasoning
dimensions, i.e., entity, action, and scene, and performs pairwise candidate reasoning to explicitly
capture semantic evolution over time. Furthermore, we introduce a recall-oriented multi-objective
candidate selection module that identifies high-quality retrieval targets by jointly balancing
visual, textual, and multimodal similarities before transformation reasoning. Experiments on EgoCVR
and WebVid-CoVR demonstrate the effectiveness of our method over state-of-the-art approaches under
the zero-shot setting, with R@1 improvements of +5.8 and +10.8, respectively.

## Key concepts

- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/video-text-retrieval|Video-Text Retrieval]]

## Source note

- [[sources/2787 - Compositional Transformation Reasoning for Composed Video Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Sihong, Wu, Jiaxin, Jiang, Dongmei, Cai, Yi, Wang, Yaowei, Wei, Xiaoyong

