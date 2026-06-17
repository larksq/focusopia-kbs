---
doc_type: short
full_text: sources/2195 - b-CLIP - Text-Conditioned Contrastive Learning for Multi-Granular Vision-Language Alignment.md
---

# 2195. b-CLIP: Text-Conditioned Contrastive Learning for Multi-Granular Vision-Language Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** b-CLIP: Text-Conditioned Contrastive Learning for Multi-Granular Vision-Language Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zohra_b-CLIP_Text-Conditioned_Contrastive_Learning_for_Multi-Granular_Vision-Language_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zohra_b-CLIP_Text-Conditioned_Contrastive_Learning_for_Multi-Granular_Vision-Language_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

CLIP achieves strong zero-shot image-text retrieval by aligning global vision and text
representations, yet it falls behind on fine-grained tasks even when fine-tuned on long, detailed
captions. In this work, we propose b-CLIP, a multi-granular text-conditioned contrastive learning
framework designed to achieve hierarchical alignment between multiple textual granularities--from
full captions to sentences and phrases--and their corresponding visual regions. For each level of
granularity, b-CLIP uses cross-attention to dynamically pool image patches into contextualized
visual embeddings. To address the semantic overlap inherent in this hierarchy, we introduce the
b-Contextualized Contrastive Alignment Loss (b-CAL), which parameterizes the trade-off between
query-specific matching and intra-image contextualization under both Cross-Entropy and Binary
Cross-Entropy formulations. Through extensive experiments, we demonstrate that b-CLIP significantly
improves dense alignment, achieving 91.8% T2I 92.3% I2T at R@1 on Urban1K and 30.9% on FG-OVD
(Hard), setting state-of-the-art among methods trained without hard negatives. b-CLIP establishes a
robust, adaptive baseline for dense vision-language correspondence. The code and models are released
at \href https://github.com/fzohra/B-CLIP https://github.com/fzohra/B-CLIP .

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2195 - b-CLIP - Text-Conditioned Contrastive Learning for Multi-Granular Vision-Language Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zohra, Fatimah, Zhao, Chen, Itani, Hani, Ghanem, Bernard

