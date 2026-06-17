---
doc_type: short
full_text: sources/3582 - Beyond Patches - Global-aware Autoregressive Model for Multimodal Few-Shot Font Generation.md
---

# 3582. Beyond Patches: Global-aware Autoregressive Model for Multimodal Few-Shot Font Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Patches: Global-aware Autoregressive Model for Multimodal Few-Shot Font Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Beyond_Patches_Global-aware_Autoregressive_Model_for_Multimodal_Few-Shot_Font_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Beyond_Patches_Global-aware_Autoregressive_Model_for_Multimodal_Few-Shot_Font_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Manual font design is an intricate process that transforms a stylistic visual concept into a
coherent glyph set. This challenge persists in automated Few-shot Font Generation (FFG), where
models struggle to preserve both structural integrity and stylistic fidelity from limited
references. While autoregressive (AR) models have demonstrated impressive generative capabilities,
their application to FFG is constrained by conventional patch-level tokenization, which neglects
global dependencies crucial for coherent font synthesis. Moreover, existing FFG methods remain
within the image-to-image paradigm, relying solely on visual references and overlooking the role of
language in conveying stylistic intent during font design. To address these limitations, we propose
GAR-Font, a novel AR framework for multimodal few-shot font generation. GAR-Font introduces a
global-aware tokenizer that effectively captures both local structures and global stylistic
patterns, a multimodal style encoder offering flexible style control through a lightweight
language-style adapter without requiring intensive multimodal pretraining, and a post-refinement
pipeline that further enhances structural fidelity and style coherence. Extensive experiments show
that GAR-Font outperforms existing FFG methods, excelling in maintaining global style faithfulness
and achieving higher-quality results with textual stylistic guidance. Project Page:
https://xtryer-s.github.io/projects_pages/GAR_Font.

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3582 - Beyond Patches - Global-aware Autoregressive Model for Multimodal Few-Shot Font Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Haonan, Luo, Yuxuan, Lian, Zhouhui

