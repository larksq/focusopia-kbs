---
doc_type: short
full_text: sources/2028 - MonoVLM - Monocular 3D Visual Grounding with Vision Language Models.md
---

# 2028. MonoVLM: Monocular 3D Visual Grounding with Vision Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** MonoVLM: Monocular 3D Visual Grounding with Vision Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qu_MonoVLM_Monocular_3D_Visual_Grounding_with_Vision_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qu_MonoVLM_Monocular_3D_Visual_Grounding_with_Vision_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) have demonstrated remarkable capabilities in instruction following and
2D visual understanding. However, state-of-the-art VLMs, including GPT-5, still struggle with 3D
perception, particularly in tasks such as monocular 3D visual grounding. While specialized
vision-only models excel in this domain, they often lack the rich semantic understanding inherent to
VLMs. To bridge this gap, we propose \texttt MonoVLM , a novel triple-stage training framework that
enables VLMs to perform accurate monocular 3D grounding. The core of our method is a progressive
training process that uses Group Relative Policy Optimization (GRPO) to gradually teach the model to
first localize the described object, then understand its 3D structure, and finally estimate the full
3D bounding box accurately. Comprehensive experiments show that \texttt MonoVLM models significantly
outperform existing VLMs and even surpass the performance of specialized vision-only models. We
validate our design via extensive comparisons and ablation studies.

## Key concepts

- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/2028 - MonoVLM - Monocular 3D Visual Grounding with Vision Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qu, Huaizhi, Mahjoub, Hossein Nourkhiz, Tadiparthi, Vaishnav, Lee, Kwonjoon, Chen, Tianlong

