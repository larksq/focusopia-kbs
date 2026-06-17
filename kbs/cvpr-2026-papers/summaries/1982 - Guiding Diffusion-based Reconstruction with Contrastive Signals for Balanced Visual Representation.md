---
doc_type: short
full_text: sources/1982 - Guiding Diffusion-based Reconstruction with Contrastive Signals for Balanced Visual Representation.md
---

# 1982. Guiding Diffusion-based Reconstruction with Contrastive Signals for Balanced Visual Representation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Guiding Diffusion-based Reconstruction with Contrastive Signals for Balanced Visual Representation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_Guiding_Diffusion-based_Reconstruction_with_Contrastive_Signals_for_Balanced_Visual_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_Guiding_Diffusion-based_Reconstruction_with_Contrastive_Signals_for_Balanced_Visual_Representation_CVPR_2026_paper.pdf

## Abstract-backed summary

The limited understanding capacity of the visual encoder in Contrastive Language-Image Pre-training
(CLIP) has become a key bottleneck for downstream performance. This capacity includes both
Discriminative Ability (D-Ability), which reflects class separability, and Detail Perceptual Ability
(P-Ability), which focuses on fine-grained visual cues. Recent solutions use diffusion models to
enhance representations by conditioning image reconstruction on CLIP visual tokens. We argue that
such paradigms may compromise D-Ability and therefore fail to effectively address CLIP's
representation limitations. To address this, we integrate contrastive signals into diffusion-based
reconstruction to pursue more comprehensive visual representations. We begin with a straightforward
design that augments the diffusion process with contrastive learning on input images. However,
empirical results show that the naive combination suffers from gradient conflict and yields
suboptimal performance. To balance the optimization, we introduce the Diffusion Contrastive
Reconstruction (DCR), which unifies the learning objective. The key idea is to inject contrastive
signals derived from each reconstructed image, rather than from the original input, into the
diffusion process. Our theoretical analysis shows that the DCR loss can jointly optimize D-Ability
and P-Ability. Extensive experiments across various benchmarks and multi-modal large language models
validate the effectiveness of our method. The code is available at https://github.com/boyuh/DCR.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1982 - Guiding Diffusion-based Reconstruction with Contrastive Signals for Balanced Visual Representation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Boyu, Xu, Qianqian, Bao, Shilong, Yang, Zhiyong, Cui, Ruochen, Zhao, Xilin, Huang, Qingming

