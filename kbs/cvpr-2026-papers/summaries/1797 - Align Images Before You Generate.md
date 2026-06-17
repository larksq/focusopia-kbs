---
doc_type: short
full_text: sources/1797 - Align Images Before You Generate.md
---

# 1797. Align Images Before You Generate

**Source type:** CVPR 2026 accepted paper
**Paper title:** Align Images Before You Generate
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Align_Images_Before_You_Generate_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Align_Images_Before_You_Generate_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-image diffusion models can generate images like multi-views or videos to describe static or
dynamic scenes, yet texture and structure drift persist, severely undermining the spatiotemporal
consistency. Addressing this issue remains challenging, especially without any external geometric or
semantic priors during the pure generative inference. In this paper, we introduce CorrAdapter, a
plug-and-play adapter that discovers and exploits an innate property of the multi-image diffusion
itself, aligning all output images before they are in fact generated. Specifically, CorrAdapter
designs a bypass branch for transformer blocks in the multi-image diffusion model, encompassing a
native correspondence constructor that builds reliable correspondences from the diffusion model's
intermediate features, and an aligned area aggregator that integrates messages from only matching
regions to avoid ambiguous information interactions. Given the native correspondences as guidance,
CorrAdapter can enhance spatiotemporal consistency without any auxiliary inputs, and remains
training-free and baseline-agnostic, which enables it to generalize seamlessly to various generation
tasks. Additionally, we provide an optional training scheme to explore further-improved
possibilities. Experiments on both static multi-view generation and dynamic video generation show
that CorrAdapter consistently improves spatiotemporal consistency and perceptual quality over strong
baselines, offering a simple yet versatile drop-in approach to geometrically faithful multi-image
diffusion. Code is available at https://github.com/SuhZhang/CorrAdapter.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1797 - Align Images Before You Generate]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Shihua, Shen, Qiuhong, Wang, Xinchao

