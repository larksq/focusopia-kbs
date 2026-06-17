---
doc_type: short
full_text: sources/0782 - Saliency-Guided Representation with Consistency Policy Learning for Visual Unsupervised Reinforcement Learning.md
---

# 0782. Saliency-Guided Representation with Consistency Policy Learning for Visual Unsupervised Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Saliency-Guided Representation with Consistency Policy Learning for Visual Unsupervised Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Saliency-Guided_Representation_with_Consistency_Policy_Learning_for_Visual_Unsupervised_Reinforcement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Saliency-Guided_Representation_with_Consistency_Policy_Learning_for_Visual_Unsupervised_Reinforcement_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-shot unsupervised reinforcement learning (URL) offers a promising direction for building
generalist agents capable of generalizing to unseen tasks without additional supervision. Among
existing approaches, successor representations (SR) have emerged as a prominent paradigm due to
their effectiveness in structured, low-dimensional settings. However, SR methods struggle to scale
to high-dimensional visual environments. Through empirical analysis, we identify two key limitations
of SR in visual URL: (1) SR objectives often lead to suboptimal representations that attend to
dynamics-irrelevant regions, resulting in inaccurate successor measures and degraded task
generalization; and (2) these flawed representations hinder SR policies from modeling multi-modal
skill-conditioned action distributions and ensuring skill controllability. To address these
limitations, we propose Saliency-Guided Representation with Consistency Policy Learning (SRCP), a
novel framework that improves zero-shot generalization of SR methods in visual URL. SRCP decouples
representation learning from successor training by introducing a saliency-guided dynamics task to
capture dynamics-relevant representations, thereby improving successor measure and task
generalization. Moreover, it integrates a fast-sampling consistency policy with URL-specific
classifier-free guidance and tailored training objectives to improve skill-conditioned policy
modeling and controllability. Extensive experiments on 16 tasks across 4 datasets from the ExORL
benchmark demonstrate that SRCP achieves state-of-the-art zero-shot generalization in visual URL and
is compatible with various SR methods.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0782 - Saliency-Guided Representation with Consistency Policy Learning for Visual Unsupervised Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Jingbo, Zhang, Qichao, Tu, Songjun, Fang, Xing, Zheng, Yupeng, Li, Haoran, Chen, Ke, Zhao, Dongbin

