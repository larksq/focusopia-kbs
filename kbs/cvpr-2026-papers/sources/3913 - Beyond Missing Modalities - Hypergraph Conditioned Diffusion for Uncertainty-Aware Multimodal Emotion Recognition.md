---
doc_type: source
venue: CVPR 2026
paper_index: 3913
---

# 3913. Beyond Missing Modalities: Hypergraph Conditioned Diffusion for Uncertainty-Aware Multimodal Emotion Recognition

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qiu_Beyond_Missing_Modalities_Hypergraph_Conditioned_Diffusion_for_Uncertainty-Aware_Multimodal_Emotion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qiu_Beyond_Missing_Modalities_Hypergraph_Conditioned_Diffusion_for_Uncertainty-Aware_Multimodal_Emotion_CVPR_2026_paper.pdf
- Authors: Qiu, Xihang, Fang, Yuhao, Zhou, Qing, Zhai, Bin, Hong, Jialong, Zhang, Wanpeng, Lu, Yao, Zhang, Ye, Li, Chun
- Local PDF: not downloaded

## Linked summary

- [[summaries/3913 - Beyond Missing Modalities - Hypergraph Conditioned Diffusion for Uncertainty-Aware Multimodal Emotion Recognition]]

## Concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Multimodal Emotion Recognition in Conversations (MERC) aims to understand emotions expressed in each
utterance by effectively integrating audio, text, and visual modalities. However, in real-world
scenarios, unavoidable missing modalities often degrade multimodal interpretation performance. To
address this, we propose Hypergraph Diffusion and Evidence Fusion based Emotion Recognition
(HyperEF), a novel framework designed to mitigate challenges arising from incomplete modalities in
MERC. Specifically, to mitigate performance degradation caused by modality absence, we propose
Masked Hypergraph Attention (MHGAT) conditioned diffusion model to recover latent features of
missing modalities in the latent space. To ensure semantic consistency between recovered and
available modalities within the same utterance, we introduce MHGAT that captures high-order semantic
information from available modalities to guide the diffusion model's denoising process. Furthermore,
to disentangle and model the complex uncertainties inherent in MERC, we propose Dual Channel
Evidence Fusion (DCEF), which estimates uncertainty at both feature source level and discriminative
level, thereby achieving adaptive evidence fusion. Extensive comparative experiments and
interpretability demonstrate the superior performance of our model in emotion recognition, as well
as the contribution of each module within the model.

