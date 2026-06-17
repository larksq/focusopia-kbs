---
doc_type: short
full_text: sources/2200 - Rethinking Model Selection in VLM Through the Lens of Gromov-Wasserstein Distance.md
---

# 2200. Rethinking Model Selection in VLM Through the Lens of Gromov-Wasserstein Distance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Model Selection in VLM Through the Lens of Gromov-Wasserstein Distance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Rethinking_Model_Selection_in_VLM_Through_the_Lens_of_Gromov-Wasserstein_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Rethinking_Model_Selection_in_VLM_Through_the_Lens_of_Gromov-Wasserstein_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) have enhanced traditional LLMs with visual capabilities through the
integration of vision encoders. While recent works have explored various combinations of vision
encoders and LLMs, there still lacks a principled understanding of what makes a vision encoder
suitable for VLM alignment. In this paper, we systematically investigate this question via
comprehensive experiments on a curated collection of 19 pre-trained vision encoders from diverse
sources. We first demonstrate that common practices, such as choosing encoders with the largest size
or highest zero-shot accuracy, consistently fail to identify optimal models. In fact, these metrics
show only weak to moderate correlation with VLM performance. This intriguing finding begs a
fundamental question: What factors of vision-encoders matter in VLM? Through comprehensive analysis,
we identify that the structural similarity across modalities plays a crucial but previously
overlooked role in vision-encoder selection, which we measure using the Gromov-Wasserstein distance
as a proxy. From a theoretical perspective, we show that the learnability of cross-modality mapping
can be provably associated with the Gromov-Wasserstein distance. Empirical verification on 60+ full
VLM training runs shows that our proposed inference-only metric performs significantly better than
alternative model selection strategies and exhibits a much stronger correlation with final VLM
performance, thereby enabling efficient and effective prediction of VLM performance before full
training.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2200 - Rethinking Model Selection in VLM Through the Lens of Gromov-Wasserstein Distance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Muyang, Liu, Yucheng, Ma, Jianbo, Osborne, Elliot, Han, Bo, Liu, Tongliang

