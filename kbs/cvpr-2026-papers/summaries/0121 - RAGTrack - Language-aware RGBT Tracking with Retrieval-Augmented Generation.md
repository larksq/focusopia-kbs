---
doc_type: short
full_text: sources/0121 - RAGTrack - Language-aware RGBT Tracking with Retrieval-Augmented Generation.md
---

# 0121. RAGTrack: Language-aware RGBT Tracking with Retrieval-Augmented Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** RAGTrack: Language-aware RGBT Tracking with Retrieval-Augmented Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_RAGTrack_Language-aware_RGBT_Tracking_with_Retrieval-Augmented_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_RAGTrack_Language-aware_RGBT_Tracking_with_Retrieval-Augmented_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

RGB-Thermal (RGBT) tracking aims to achieve robust object localization across diverse environmental
conditions by fusing visible and thermal infrared modalities. However, existing RGBT trackers rely
solely on initial-frame visual information for target modeling, failing to adapt to appearance
variations due to the absence of language guidance. Furthermore, current methods suffer from
redundant search regions and heterogeneous modality gaps, causing background distraction. To address
these issues, we first introduce textual descriptions into RGBT tracking benchmarks. This is
accomplished through a pipeline that leverages Multi-modal Large Language Models (MLLMs) to
automatically produce texual annotations. Afterwards, we propose RAGTrack, a novel
Retrieval-Augmented Generation framework for robust RGBT tracking. To this end, we introduce a
Multi-modal Transformer Encoder (MTE) for unified visual-language modeling. Then, we design an
Adaptive Token Fusion (ATF) to select target-relevant tokens and perform channel exchanges based on
cross-modal correlations, mitigating search redundancies and modality gaps. Finally, we propose a
Context-aware Reasoning Module (CRM) to maintain a dynamic knowledge base and employ a
Retrieval-Augmented Generation (RAG) to enable temporal linguistic reasoning for robust target
modeling. Extensive experiments on four RGBT benchmarks demonstrate that our framework achieves
state-of-the-art performance across various challenging scenarios. The source code is available at
https://github.com/IdolLab/RAGTrack.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/0121 - RAGTrack - Language-aware RGBT Tracking with Retrieval-Augmented Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Hao, Wang, Yuhao, Hao, Wenning, Zhang, Pingping, Wang, Dong, Lu, Huchuan

