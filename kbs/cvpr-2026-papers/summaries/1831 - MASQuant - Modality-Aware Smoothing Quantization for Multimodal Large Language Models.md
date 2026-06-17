---
doc_type: short
full_text: sources/1831 - MASQuant - Modality-Aware Smoothing Quantization for Multimodal Large Language Models.md
---

# 1831. MASQuant: Modality-Aware Smoothing Quantization for Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** MASQuant: Modality-Aware Smoothing Quantization for Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_MASQuant_Modality-Aware_Smoothing_Quantization_for_Multimodal_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_MASQuant_Modality-Aware_Smoothing_Quantization_for_Multimodal_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Post-training quantization (PTQ) with computational equivalence for Large Language Models (LLMs)
have demonstrated remarkable advances, however, their application to Multimodal Large Language
Models (MLLMs) presents substantial challenges. In this paper, we analyze SmoothQuant as a case
study and identify two critical issues: Smoothing Misalignment and Cross-Modal Computational
Invariance. To address these issues, we propose Modality-Aware Smoothing Quantization (MASQuant), a
novel framework that introduces (1) Modality-Aware Smoothing (MAS), which learns separate,
modality-specific smoothing factors to prevent Smoothing Misalignment, and (2) Cross-Modal
Compensation (CMC), which addresses Cross-modal Computational Invariance by using SVD whitening to
transform multi-modal activation differences into low-rank forms, enabling unified quantization
across modalities. MASQuant demonstrates stable quantization performance across both dual-modal and
tri-modal MLLMs. Experimental results show that MASQuant is competitive among the state-of-the-art
PTQ algorithms.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/post-training-quantization|Post-Training Quantization]]

## Source note

- [[sources/1831 - MASQuant - Modality-Aware Smoothing Quantization for Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Lulu, Xiao, Wenhu, Chen, Xin, Xu, Xinhua, Xu, Bowen, Li, Kun, Tao, Yongliang

