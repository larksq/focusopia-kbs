---
doc_type: short
full_text: sources/3913 - Beyond Missing Modalities - Hypergraph Conditioned Diffusion for Uncertainty-Aware Multimodal Emotion Recognition.md
---

# 3913. Beyond Missing Modalities: Hypergraph Conditioned Diffusion for Uncertainty-Aware Multimodal Emotion Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Missing Modalities: Hypergraph Conditioned Diffusion for Uncertainty-Aware Multimodal Emotion Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qiu_Beyond_Missing_Modalities_Hypergraph_Conditioned_Diffusion_for_Uncertainty-Aware_Multimodal_Emotion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qiu_Beyond_Missing_Modalities_Hypergraph_Conditioned_Diffusion_for_Uncertainty-Aware_Multimodal_Emotion_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3913 - Beyond Missing Modalities - Hypergraph Conditioned Diffusion for Uncertainty-Aware Multimodal Emotion Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qiu, Xihang, Fang, Yuhao, Zhou, Qing, Zhai, Bin, Hong, Jialong, Zhang, Wanpeng, Lu, Yao, Zhang, Ye, Li, Chun

