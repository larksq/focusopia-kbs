---
doc_type: short
full_text: sources/0195 - A Training-Free Style-Personalization via SVD-Based Feature Decomposition.md
---

# 0195. A Training-Free Style-Personalization via SVD-Based Feature Decomposition

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Training-Free Style-Personalization via SVD-Based Feature Decomposition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_A_Training-Free_Style-Personalization_via_SVD-Based_Feature_Decomposition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_A_Training-Free_Style-Personalization_via_SVD-Based_Feature_Decomposition_CVPR_2026_paper.pdf

## Abstract-backed summary

We present a training-free framework for style-personalized image generation that operates during
inference using a scale-wise autoregressive model. Our method generates a stylized image guided by a
single reference style while preserving semantic consistency and mitigating content leakage. Through
a detailed step-wise analysis of the generation process, we identify a pivotal step where the
dominant singular values of the internal feature encode style-related components. Building upon this
insight, we introduce two lightweight control modules: Principal Feature Blending, which enables
precise modulation of style through SVD-based feature reconstruction, and Structural Attention
Correction, which stabilizes structural consistency by leveraging content-guided attention
correction across fine stages. Without any additional training, extensive experiments demonstrate
that our method achieves competitive style fidelity and prompt fidelity compared to fine-tuned
baselines, while offering faster inference and greater deployment flexibility.

## Key concepts

- [[concepts/personalized-image-generation|Personalized Image Generation]]
- [[concepts/subject-driven-generation|Subject-Driven Generation]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0195 - A Training-Free Style-Personalization via SVD-Based Feature Decomposition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Kyoungmin, Park, Jihun, Gim, Jongmin, Choi, Wonhyeok, Hwang, Kyumin, Kim, Jaeyeul, Im, Sunghoon

