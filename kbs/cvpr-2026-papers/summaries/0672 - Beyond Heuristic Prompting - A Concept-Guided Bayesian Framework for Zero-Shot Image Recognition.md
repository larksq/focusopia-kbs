---
doc_type: short
full_text: sources/0672 - Beyond Heuristic Prompting - A Concept-Guided Bayesian Framework for Zero-Shot Image Recognition.md
---

# 0672. Beyond Heuristic Prompting: A Concept-Guided Bayesian Framework for Zero-Shot Image Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Heuristic Prompting: A Concept-Guided Bayesian Framework for Zero-Shot Image Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Beyond_Heuristic_Prompting_A_Concept-Guided_Bayesian_Framework_for_Zero-Shot_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Beyond_Heuristic_Prompting_A_Concept-Guided_Bayesian_Framework_for_Zero-Shot_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs), such as CLIP, have significantly advanced zero-shot image
recognition. However, their performance remains limited by suboptimal prompt engineering and poor
adaptability to target classes. While recent methods attempt to improve prompts through diverse
class descriptions, they often rely on heuristic designs, lack versatility, and are vulnerable to
outlier prompts. This paper enhances prompt by incorporating class-specific concepts. By treating
concepts as latent variables, we rethink zero-shot image classification from a Bayesian perspective,
casting prediction as marginalization over the concept space, where each concept is weighted by a
prior and a test-image conditioned likelihood. This formulation underscores the importance of both a
well-structured concept proposal distribution and the refinement of concept priors. To construct an
expressive and efficient proposal distribution, we introduce a multi-stage concept synthesis
pipeline driven by LLMs to generate discriminative and compositional concepts, followed by a
Determinantal Point Process to enforce diversity. To mitigate the influence of outlier concepts, we
propose a training-free, adaptive soft-trim likelihood, which attenuates their impact in a single
forward pass. We further provide robustness guarantees and derive multi-class excess risk bounds for
our framework. Extensive experiments demonstrate that our method consistently outperforms
state-of-the-art approaches, validating its effectiveness in zero-shot image classification.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/temporal-action-localization|Temporal Action Localization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0672 - Beyond Heuristic Prompting - A Concept-Guided Bayesian Framework for Zero-Shot Image Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Hui, Chen, Kecheng, Wang, Jialiang, Liu, Xianming, Wang, Wenya, Li, Haoliang

