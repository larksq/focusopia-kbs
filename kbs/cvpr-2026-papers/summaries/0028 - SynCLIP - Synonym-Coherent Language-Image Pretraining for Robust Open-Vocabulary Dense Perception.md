---
doc_type: short
full_text: sources/0028 - SynCLIP - Synonym-Coherent Language-Image Pretraining for Robust Open-Vocabulary Dense Perception.md
---

# 0028. SynCLIP: Synonym-Coherent Language-Image Pretraining for Robust Open-Vocabulary Dense Perception

**Source type:** CVPR 2026 accepted paper
**Paper title:** SynCLIP: Synonym-Coherent Language-Image Pretraining for Robust Open-Vocabulary Dense Perception
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_SynCLIP_Synonym-Coherent_Language-Image_Pretraining_for_Robust_Open-Vocabulary_Dense_Perception_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_SynCLIP_Synonym-Coherent_Language-Image_Pretraining_for_Robust_Open-Vocabulary_Dense_Perception_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary dense perception (OVDP) aims to localize objects unseen during training by
leveraging textual knowledge. Despite the remarkable progress of recent CLIP-based approaches, we
identify a critical limitation: synonym-induced grounding inconsistency, where semantically
equivalent expressions yield disparate spatial attention patterns. This inconsistency undermines the
robustness and performance of existing methods in real-world OVDP applications. To address this
issue, we propose SynCLIP, a Synonym-Coherent Language-Image Pretraining framework that enhances
synonym-robust grounding for OVDP. SynCLIP introduces a Semantic-consistent Spatial Attention
alignment (SSA) module to enhance spatial attention consistency by minimizing discrepancies between
attention maps of original and synonymous expressions. Furthermore, a Spatial Attention Refinement
(SAR) module selectively strengthens the most semantically relevant spatial regions within aligned
maps for more precise and stable grounding. To support synonym-coherent pretraining, we also
construct a Synonym-Enriched Visual Corpus (SEViC), which augments each category with multiple
synonyms and textual definitions. Extensive experiments on multiple benchmarks demonstrate that
SynCLIP substantially improves grounding consistency under diverse linguistic variants and achieves
state-of-the-art performance among CLIP-based OVDP methods. Code is available at
https://github.com/Justlovesmile/SynCLIP.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0028 - SynCLIP - Synonym-Coherent Language-Image Pretraining for Robust Open-Vocabulary Dense Perception]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Mingjie, He, Guangjun, Xu, Dongli, Lin, Youtian, Li, Hongjue, Feng, Pengming, Guan, Jian, Deng, Yue

