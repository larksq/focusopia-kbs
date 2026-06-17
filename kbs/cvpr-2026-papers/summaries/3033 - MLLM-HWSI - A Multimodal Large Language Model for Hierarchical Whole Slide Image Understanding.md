---
doc_type: short
full_text: sources/3033 - MLLM-HWSI - A Multimodal Large Language Model for Hierarchical Whole Slide Image Understanding.md
---

# 3033. MLLM-HWSI: A Multimodal Large Language Model for Hierarchical Whole Slide Image Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** MLLM-HWSI: A Multimodal Large Language Model for Hierarchical Whole Slide Image Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Alawode_MLLM-HWSI_A_Multimodal_Large_Language_Model_for_Hierarchical_Whole_Slide_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Alawode_MLLM-HWSI_A_Multimodal_Large_Language_Model_for_Hierarchical_Whole_Slide_CVPR_2026_paper.pdf

## Abstract-backed summary

Whole Slide Images (WSIs) exhibit hierarchical structure, where diagnostic information emerges from
cellular morphology, regional tissue organization, and global context. Existing Computational
Pathology (CPath) Multimodal Large Language Models (MLLMs) typically compress an entire WSI into a
single embedding, which hinders fine-grained grounding and ignores how pathologists synthesize
evidence across different scales. We introduce MLLM-HWSI, a Hierarchical WSI-level MLLM that aligns
visual features with pathology language at four distinct scales, cell as word, patch as phrase,
region as sentence, and WSI as paragraph to support interpretable evidence-grounded reasoning.
MLLM-HWSI decomposes each WSI into multi-scale embeddings with scale-specific projectors and jointly
enforces (i) a hierarchical contrastive objective and (ii) a cross-scale consistency loss,
preserving semantic coherence from cells to the WSI. We compute diagnostically relevant patches and
aggregate segmented cell embeddings into a compact cellular token per-patch using a lightweight
Cell-Cell Attention Fusion (CCAF) transformer. The projected multi-scale tokens are fused with text
tokens and fed to an instruction-tuned LLM for open-ended reasoning, VQA, report, and caption
generation tasks. Trained in three stages, MLLM-HWSI achieves new SOTA results on 13 WSI-level
benchmarks across six CPath tasks. By aligning language with multi-scale visual evidence, MLLM-HWSI
provides accurate, interpretable outputs that mirror diagnostic workflows and advance holistic WSI
understanding. Code is available at: \href https://github.com/BasitAlawode/HWSI-MLLM Github .

## Key concepts

- [[concepts/histopathology-image-analysis|Histopathology Image Analysis]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3033 - MLLM-HWSI - A Multimodal Large Language Model for Hierarchical Whole Slide Image Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Alawode, Basit, Mahmood, Arif, Al Radi, Muaz Khalifa, Albastaki, Shahad, Khan, Asim, Bilal, Muhammad, Abdalla, Moshira Ali, Bennamoun, Mohammed, Javed, Sajid

