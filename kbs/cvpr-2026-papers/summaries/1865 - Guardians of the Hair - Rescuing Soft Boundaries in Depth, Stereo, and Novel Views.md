---
doc_type: short
full_text: sources/1865 - Guardians of the Hair - Rescuing Soft Boundaries in Depth, Stereo, and Novel Views.md
---

# 1865. Guardians of the Hair: Rescuing Soft Boundaries in Depth, Stereo, and Novel Views

**Source type:** CVPR 2026 accepted paper
**Paper title:** Guardians of the Hair: Rescuing Soft Boundaries in Depth, Stereo, and Novel Views
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Guardians_of_the_Hair_Rescuing_Soft_Boundaries_in_Depth_Stereo_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Guardians_of_the_Hair_Rescuing_Soft_Boundaries_in_Depth_Stereo_CVPR_2026_paper.pdf

## Abstract-backed summary

Soft boundaries, like thin hairs, are commonly observed in natural and computer-generated imagery,
but they remain challenging for 3D vision due to the ambiguous mixing of foreground and background
cues. This paper introduces Guardians of the Hair (HairGuard), a framework designed to recover
fine-grained soft boundary details in 3D vision tasks. Specifically, we first propose a novel data
curation pipeline that leverages image matting datasets for training and design a depth fixer
network to automatically identify soft boundary regions. With a gated residual module, the depth
fixer refines depth precisely around soft boundaries while maintaining global depth quality,
allowing plug-and-play integration with state-of-the-art depth models. For view synthesis, we
perform depth-based forward warping to retain high-fidelity textures, followed by a generative scene
painter that fills disoccluded regions and eliminates redundant background artifacts within soft
boundaries. Finally, a color fuser adaptively combines warped and inpainted results to produce novel
views with consistent geometry and fine-grained details. Extensive experiments demonstrate that
HairGuard achieves state-of-the-art performance across monocular depth estimation, stereo
image/video conversion, and novel view synthesis, with significant improvements in soft boundary
regions.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/1865 - Guardians of the Hair - Rescuing Soft Boundaries in Depth, Stereo, and Novel Views]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Xiang, blank, Studios, Zhang, Yang, blank, Studios, Mehl, Lukas, blank, Studios, Gross, Markus, blank, Studios, Schroers, Christopher, blank, Studios

