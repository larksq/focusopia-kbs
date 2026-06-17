---
doc_type: short
full_text: sources/2672 - HBridge - H-Shape Bridging of Heterogeneous Experts for Unified Multimodal Understanding and Generation.md
---

# 2672. HBridge: H-Shape Bridging of Heterogeneous Experts for Unified Multimodal Understanding and Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** HBridge: H-Shape Bridging of Heterogeneous Experts for Unified Multimodal Understanding and Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_HBridge_H-Shape_Bridging_of_Heterogeneous_Experts_for_Unified_Multimodal_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_HBridge_H-Shape_Bridging_of_Heterogeneous_Experts_for_Unified_Multimodal_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent unified models integrate understanding experts (e.g., LLMs) with generative experts (e.g.,
diffusion models), achieving strong multimodal performance. However, recent advanced methods such as
BAGEL and LMFusion follow the Mixture-of-Transformers (MoT) paradigm, adopting a symmetric design
that mirrors one expert to another for convenient initialization and fusion, which remains
suboptimal due to inherent modality discrepancies. In this work, we propose HBridge, an asymmetric
H-shaped architecture that enables heterogeneous experts to optimally leverage pretrained priors
from their respective Recent unified models integrate understanding experts (e.g., LLMs) with
generative experts (e.g., diffusion models), achieving strong multimodal performance. However,
recent advanced methods such as BAGEL and LMFusion follow the Mixture-of-Transformers (MoT)
paradigm, adopting a symmetric design that mirrors one expert to another for convenient
initialization and fusion, which remains suboptimal due to inherent modality discrepancies. modality
domains. Unlike prior dense fusion strategies that straightforwardly connect all layers between
experts via shared attention, HBridge selectively bridges intermediate layers, reducing over 40%
attention sharing, which improves efficiency and enhances generation quality. Shallow and deep
layers, which capture modality-specific representations, are decoupled, while mid-layer bridging
promotes semantic alignment. To further strengthen cross-modal coherence, we introduce semantic
reconstruction tokens that explicitly guide the generative expert to reconstruct visual semantic
tokens of the target image. Extensive experiments across multiple benchmarks demonstrate the
effectiveness and superior performance of HBridge, establishing a new paradigm for unified
multimodal generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2672 - HBridge - H-Shape Bridging of Heterogeneous Experts for Unified Multimodal Understanding and Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xiang, Zhang, Zhifei, Zhang, He, Lin, Zhe, Zhou, Yuqian, Liu, Qing, Zhang, Shiwei, Li, Yijun, Liu, Shaoteng, Zheng, Haitian, Kuen, Jason, Wang, Yuehuan, Gao, Changxin, Sang, Nong

