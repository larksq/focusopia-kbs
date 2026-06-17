---
doc_type: short
full_text: sources/3956 - When Lines Meet Textures - Spatial-Frequency Aligned Diffusion Features for Cross-Sparsity Correspondence.md
---

# 3956. When Lines Meet Textures: Spatial-Frequency Aligned Diffusion Features for Cross-Sparsity Correspondence

**Source type:** CVPR 2026 accepted paper
**Paper title:** When Lines Meet Textures: Spatial-Frequency Aligned Diffusion Features for Cross-Sparsity Correspondence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_When_Lines_Meet_Textures_Spatial-Frequency_Aligned_Diffusion_Features_for_Cross-Sparsity_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_When_Lines_Meet_Textures_Spatial-Frequency_Aligned_Diffusion_Features_for_Cross-Sparsity_CVPR_2026_paper.pdf

## Abstract-backed summary

Establishing accurate correspondence between sparse line representations and rich textured imagery
remains a formidable challenge. While diffusion features excel in semantic correspondence, they
struggle to bridge the fundamental gap between abstract sketches and texture-rich photographs. We
identify two critical disparities: spatial domain misalignment from structural abstraction
differences, and frequency domain inconsistencies from texture density variations. Based on this
analysis, we propose SFA-DIFT, a novel approach that learns spatial-frequency aligned diffusion
features for robust cross-modal correspondence. Unlike previous methods focusing solely on spatial
alignment, our key innovation performs dual-domain alignment by learning unified clean diffusion
features while strategically aggregating low-frequency components in the frequency domain. This
comprehensive spatial-frequency alignment enables equitable understanding between sparse
abstractions and rich textures. To validate our approach, we extend the existing sketch-photo
correspondence dataset (PSC6K) by generating multi-style textured imagery, creating MS-PSC6K, a
comprehensive correspondence benchmark. Extensive experiments demonstrate that SFA-DIFT achieves
state-of-the-art performance, delivering substantial improvements with an average of 0.87% on PCK@1,
2.20% on PCK@5, and 0.95% on PCK@10 over previous best methods, validating the effectiveness and
robustness of our dual-domain alignment approach. Codes are available on
https://github.com/Mofr77/SFA-DIFT.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-tracking|Point Tracking]]

## Source note

- [[sources/3956 - When Lines Meet Textures - Spatial-Frequency Aligned Diffusion Features for Cross-Sparsity Correspondence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Mingrui, Wang, Fengzhi, Wei, Xin, Wang, Jun, Wang, Nannan, Gao, Xinbo

