---
doc_type: source
venue: CVPR 2026
paper_index: 2805
---

# 2805. DCoAR: Deep Concept Injection into Unified Autoregressive Models for Personalized Text-to-Image Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_DCoAR_Deep_Concept_Injection_into_Unified_Autoregressive_Models_for_Personalized_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_DCoAR_Deep_Concept_Injection_into_Unified_Autoregressive_Models_for_Personalized_CVPR_2026_paper.pdf
- Authors: Wu, Fangtai, Liu, Mushui, He, Weijie, Wang, Zhao, Yu, Yunlong
- Local PDF: not downloaded

## Linked summary

- [[summaries/2805 - DCoAR - Deep Concept Injection into Unified Autoregressive Models for Personalized Text-to-Image Generation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

The unified autoregressive (AR) model excels at multimodal understanding and generation. However,
its full potential in the domain of customized image generation has yet to be fully
realized.Existing customization approaches for unified AR models face a fundamental dilemma:
adaptation-based methods suffer from overfitting and scalability bottlenecks, while
concept-injection paradigms are constrained by a shallow injection strategy that leads to poor
visual fidelity and impaired re-contextualization.To address this, we propose DCoAR, a novel deep
concept injection framework that maintains a completely frozen pre-trained model. DCoAR deeply
integrates new concepts through a Layer-wise Multimodal Context Learning (LMCL) strategy, which is
stabilized by a multi-faceted regularization scheme: a Dual Prior Preservation (DPP) loss to
mitigate semantic drift and a Context-Aware Self-Regularization (CASR) loss to enhance
re-contextualization. The framework also enables training-free subject customization in
user-provided styles.Experiments demonstrate that DCoAR significantly outperforms previous
injection-based methods and achieves performance competitive with adaptation-based approaches while
requiring substantially fewer trainable parameters.

