---
doc_type: short
full_text: sources/2138 - FEAST - Fully Connected Expressive Attention for Spatial Transcriptomics.md
---

# 2138. FEAST: Fully Connected Expressive Attention for Spatial Transcriptomics

**Source type:** CVPR 2026 accepted paper
**Paper title:** FEAST: Fully Connected Expressive Attention for Spatial Transcriptomics
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_FEAST_Fully_Connected_Expressive_Attention_for_Spatial_Transcriptomics_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeong_FEAST_Fully_Connected_Expressive_Attention_for_Spatial_Transcriptomics_CVPR_2026_paper.pdf

## Abstract-backed summary

Spatial Transcriptomics (ST) provides spatially-resolved gene expression, offering crucial insights
into tissue architecture and complex diseases. However, its prohibitive cost limits widespread
adoption, leading to significant attention on inferring spatial gene expression from readily
available whole slide images. While graph neural networks have been proposed to model interactions
between tissue regions, their reliance on pre-defined sparse graphs prevents them from considering
potentially interacting spot pairs, resulting in a structural limitation in capturing complex
biological relationships. To address this, we propose FEAST (Fully connected Expressive Attention
for Spatial Transcriptomics), an attention-based framework that models the tissue as a fully
connected graph, enabling the consideration of all pairwise interactions. To better reflect
biological interactions, we introduce negative-aware attention, which models both excitatory and
inhibitory interactions, capturing essential negative relationships that standard attention often
overlooks. Furthermore, to mitigate the information loss from truncated or ignored context in
standard spot image extraction, we introduce an off-grid sampling strategy that gathers additional
images from intermediate regions, allowing the model to capture a richer morphological context.
Experiments on public ST datasets show that FEAST surpasses state-of-the-art methods in gene
expression prediction while providing biologically plausible attention maps that clarify positive
and negative interactions. Our code is available at https://github.com/starforTJ/ FEAST.

## Key concepts

- [[concepts/spatial-transcriptomics|Spatial Transcriptomics]]

## Source note

- [[sources/2138 - FEAST - Fully Connected Expressive Attention for Spatial Transcriptomics]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jeong, Taejin, Kim, Joohyeok, Kim, Jinyeong, Kim, Chanyoung, Hwang, Seong Jae

