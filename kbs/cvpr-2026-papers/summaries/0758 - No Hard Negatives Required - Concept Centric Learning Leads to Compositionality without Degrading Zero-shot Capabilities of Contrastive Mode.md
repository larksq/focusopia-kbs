---
doc_type: short
full_text: sources/0758 - No Hard Negatives Required - Concept Centric Learning Leads to Compositionality without Degrading Zero-shot Capabilities of Contrastive Mode.md
---

# 0758. No Hard Negatives Required: Concept Centric Learning Leads to Compositionality without Degrading Zero-shot Capabilities of Contrastive Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** No Hard Negatives Required: Concept Centric Learning Leads to Compositionality without Degrading Zero-shot Capabilities of Contrastive Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pham_No_Hard_Negatives_Required_Concept_Centric_Learning_Leads_to_Compositionality_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pham_No_Hard_Negatives_Required_Concept_Centric_Learning_Leads_to_Compositionality_CVPR_2026_paper.pdf

## Abstract-backed summary

Contrastive vision-language (V&L) models remain a popular choice for various applications. However,
several limitations have emerged, most notably the limited ability of V&L models to learn
compositional representations. Prior methods often addressed this limitation by generating custom
training data to obtain hard-negative samples. Hard-negatives have been shown to improve performance
on compositionality tasks, but are often specific to a single benchmark, do not generalize, and can
cause substantial degradation of basic V&L capabilities such as zero-shot or retrieval performance,
rendering them impractical. In this work we follow a different approach. We identify two root causes
that limit compositionality performance of V&Ls: 1) Long training captions do not require a
compositional representation; and 2) The final global pooling in the text and image encoders leads
to a complete loss of the necessary information to learn binding in the first place. As a remedy, we
propose two simple solutions: 1) We obtain short concept centric caption parts using standard NLP
software and align those with the image; and 2) We introduce a parameter-free cross-modal
attention-pooling to obtain concept centric visual embeddings from the image encoder. With these two
changes and simple auxiliary contrastive losses, we obtain SOTA performance on standard
compositionality benchmarks, while maintaining or improving strong zero-shot and retrieval
capabilities. This is achieved without increasing inference cost. We release the code for this work
at https://github.com/SamsungLabs/concept_centric_clip.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0758 - No Hard Negatives Required - Concept Centric Learning Leads to Compositionality without Degrading Zero-shot Capabilities of Contrastive Mode]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pham, Hai X., Hoffmann, David T., Guerrero, Ricardo, Martinez, Brais

