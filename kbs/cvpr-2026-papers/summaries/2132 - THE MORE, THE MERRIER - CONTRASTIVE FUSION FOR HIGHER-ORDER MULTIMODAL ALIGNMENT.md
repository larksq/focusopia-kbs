---
doc_type: short
full_text: sources/2132 - THE MORE, THE MERRIER - CONTRASTIVE FUSION FOR HIGHER-ORDER MULTIMODAL ALIGNMENT.md
---

# 2132. THE MORE, THE MERRIER: CONTRASTIVE FUSION FOR HIGHER-ORDER MULTIMODAL ALIGNMENT

**Source type:** CVPR 2026 accepted paper
**Paper title:** THE MORE, THE MERRIER: CONTRASTIVE FUSION FOR HIGHER-ORDER MULTIMODAL ALIGNMENT
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Koutoupis_THE_MORE_THE_MERRIER_CONTRASTIVE_FUSION_FOR_HIGHER-ORDER_MULTIMODAL_ALIGNMENT_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Koutoupis_THE_MORE_THE_MERRIER_CONTRASTIVE_FUSION_FOR_HIGHER-ORDER_MULTIMODAL_ALIGNMENT_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning joint representations across multiple modalities remains a central challenge in multimodal
machine learning. Prevailing approaches predominantly operate in pairwise settings, aligning two
modalities at a time. While some recent methods aim to capture higher-order interactions among
multiple modalities, they often overlook or insufficiently preserve pairwise relationships, limiting
their effectiveness on single-modality tasks. In this work, we introduce Contrastive Fusion (ConFu),
a framework that jointly embeds both individual modalities and their fused combinations into a
unified representation space, where modalities and their fused counterparts are aligned. ConFu
extends traditional pairwise contrastive objectives with an additional fused-modality contrastive
term, encouraging the joint embedding of modality pairs with a third modality. This formulation
enables ConFu to capture higher-order dependencies, such as XOR-like relationships, that cannot be
recovered through pairwise alignment alone, while still maintaining strong pairwise correspondence.
We evaluate ConFu on synthetic and real-world multimodal benchmarks, assessing its ability to
exploit cross-modal complementarity, capture higher-order dependencies, and scale with increasing
multimodal complexity. Across these settings, ConFu demonstrates competitive performance on
retrieval and classification tasks, while supporting unified one-to-one and two-to-one retrieval
within a single contrastive framework. We release our code and dataset at
https://github.com/estafons/confu.

## Key concepts

- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/2132 - THE MORE, THE MERRIER - CONTRASTIVE FUSION FOR HIGHER-ORDER MULTIMODAL ALIGNMENT]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Koutoupis, Stefanos, Zervou, Michaela Areti, Kontras, Konstantinos, De Vos, Maarten, Tsakalides, Panagiotis, Tsagkatakis, Grigorios

