---
doc_type: short
full_text: sources/1288 - Text-Image Conditioned 3D Generation.md
---

# 1288. Text-Image Conditioned 3D Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Text-Image Conditioned 3D Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cen_Text-Image_Conditioned_3D_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cen_Text-Image_Conditioned_3D_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

High-quality 3D assets are critical for VR/AR, industrial design, and entertainment, driving growing
interest in generative models that can create 3D content from user-provided prompts. Most existing
3D generators, however, rely on a single conditioning modality: image-conditioned models deliver
high visual fidelity by exploiting pixel-aligned cues but suffer from viewpoint bias when the input
view is limited or ambiguous, whereas text-conditioned models benefit from broad semantic guidance
yet lack low-level visual detail. This restricts how users can express their intent and raises a
natural question: can the two modalities be combined to yield more flexible and faithful 3D
generation? Our diagnostic study shows that even a simple late fusion of text- and image-conditioned
predictions improves over single-modality models, evidencing strong cross-modal complementarity.
Building on this finding, we formalize the task of Text-Image Conditioned 3D Generation, which
requires joint reasoning over a visual exemplar and a textual specification during generation. To
address this task, we introduce TIGON, a minimalist dual-branch baseline that maintains separate
image- and text-conditioned backbones with lightweight cross-modal fusion. Extensive experiments
demonstrate that text-image conditioning yields consistent gains over single-modality methods,
suggesting complementary vision-language guidance as a promising direction for future 3D generation
research.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/1288 - Text-Image Conditioned 3D Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cen, Jiazhong, Fang, Jiemin, Li, Sikuang, Wu, Guanjun, Yang, Chen, Yi, Taoran, Zhou, Zanwei, Bao, Zhikuan, Xie, Lingxi, Shen, Wei, Tian, Qi

