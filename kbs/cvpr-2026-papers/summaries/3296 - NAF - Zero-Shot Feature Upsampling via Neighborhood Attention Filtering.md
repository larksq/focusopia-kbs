---
doc_type: short
full_text: sources/3296 - NAF - Zero-Shot Feature Upsampling via Neighborhood Attention Filtering.md
---

# 3296. NAF: Zero-Shot Feature Upsampling via Neighborhood Attention Filtering

**Source type:** CVPR 2026 accepted paper
**Paper title:** NAF: Zero-Shot Feature Upsampling via Neighborhood Attention Filtering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chambon_NAF_Zero-Shot_Feature_Upsampling_via_Neighborhood_Attention_Filtering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chambon_NAF_Zero-Shot_Feature_Upsampling_via_Neighborhood_Attention_Filtering_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Foundation Models (VFMs) extract spatially downsampled representations, posing challenges for
pixel-level tasks. Existing upsampling approaches face a fundamental trade-off: classical filters
are fast and broadly applicable but rely on fixed forms, while modern upsamplers achieve superior
accuracy through learnable, VFM-specific forms at the cost of retraining for each VFM. We introduce
Neighborhood Attention Filtering (NAF), which bridges this gap by learning adaptive
spatial-and-content weights through Cross-Scale Neighborhood Attention and Rotary Position
Embeddings (RoPE), guided solely by the high-resolution input image. NAF operates zero-shot: it
upsamples features from any VFM without retraining, making it the first VFM-agnostic architecture to
outperform VFM-specific upsamplers and achieve state-of-the-art performance across multiple
downstream tasks. It maintains high efficiency, scaling to 2K feature maps and reconstructing
intermediate-resolution maps at 18 FPS. Beyond feature upsampling, NAF demonstrates strong
performance on image restoration, highlighting its versatility. Code and checkpoints are available
at https://github.com/valeoai/NAF.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3296 - NAF - Zero-Shot Feature Upsampling via Neighborhood Attention Filtering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chambon, Loïck, Couairon, Paul, Zablocki, Éloi, Boulch, Alexandre, Thome, Nicolas, Cord, Matthieu

