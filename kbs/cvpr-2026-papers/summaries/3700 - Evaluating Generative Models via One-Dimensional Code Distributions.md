---
doc_type: short
full_text: sources/3700 - Evaluating Generative Models via One-Dimensional Code Distributions.md
---

# 3700. Evaluating Generative Models via One-Dimensional Code Distributions

**Source type:** CVPR 2026 accepted paper
**Paper title:** Evaluating Generative Models via One-Dimensional Code Distributions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jia_Evaluating_Generative_Models_via_One-Dimensional_Code_Distributions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jia_Evaluating_Generative_Models_via_One-Dimensional_Code_Distributions_CVPR_2026_paper.pdf

## Abstract-backed summary

Most evaluations of generative models rely on feature-distribution metrics such as FID, which
operate on continuous recognition features that are explicitly trained to be invariant to appearance
variations, and thus discard cues critical for perceptual quality. We instead evaluate models in the
space of discrete visual tokens, where modern 1D image tokenizers compactly encode both semantic and
perceptual information and quality manifests as predictable token statistics. We introduce Codebook
Histogram Distance(CHD), a training-free distribution metric in token space, and Code Mixture Model
Score(CMMS), a no-reference quality metric learned from synthetic degradations of token sequences.
To stress-test metrics under broad distribution shifts, we further propose VisForm, a benchmark of
210K images spanning 62 visual forms and 11 generative models with expert annotations. Across AGIQA,
HPDv2/3, and VisForm, our token-based metrics achieve state-of-the-art correlation with human
judgments, and we will release all code and datasets to facilitate future research.

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3700 - Evaluating Generative Models via One-Dimensional Code Distributions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jia, Zexi, Luo, Pengcheng, Zhong, Yijia, Zhang, Jinchao, Zhou, Jie

