---
doc_type: short
full_text: sources/1666 - Seeing is Improving - Visual Feedback for Iterative Text Layout Refinement.md
---

# 1666. Seeing is Improving: Visual Feedback for Iterative Text Layout Refinement

**Source type:** CVPR 2026 accepted paper
**Paper title:** Seeing is Improving: Visual Feedback for Iterative Text Layout Refinement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_Seeing_is_Improving_Visual_Feedback_for_Iterative_Text_Layout_Refinement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Seeing_is_Improving_Visual_Feedback_for_Iterative_Text_Layout_Refinement_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in Multimodal Large Language Models (MLLMs) have enabled automated generation of
structured layouts from natural language descriptions. Existing methods typically follow a code-only
paradigm that generates code to represent layouts, which are then rendered by graphic engines to
produce final images. However, they are blind to the rendered visual outcome, making it difficult to
guarantee readability and aesthetics. In this paper, we identify visual feedback as a critical
factor in layout generation and propose Visual Feedback Layout Model (VFLM), a self-improving
framework that leverages visual feedback iterative refinement. VFLM is capable of performing
adaptive reflective generation, which leverages visual information to reflect on previous issues and
iteratively generates outputs until satisfactory quality is achieved. It is achieved through
reinforcement learning with a visually grounded reward model that incorporates OCR accuracy. By
rewarding only the final generated outcome, we can effectively stimulate the model's iterative and
reflective generative capabilities. Experiments across multiple benchmarks show that VFLM
consistently outperforms advanced MLLMs, existing layout models, and code-only baselines,
establishing visual feedback as critical for design-oriented MLLMs. Our code and data are available
at https://github.com/FolSpark/VFLM.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/document-understanding|Document Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/1666 - Seeing is Improving - Visual Feedback for Iterative Text Layout Refinement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Junrong, Fang, Shancheng, Qu, Yadong, Xie, Hongtao

