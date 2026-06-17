---
doc_type: short
full_text: sources/2323 - RenderFlow - Single-Step Neural Rendering via Flow Matching.md
---

# 2323. RenderFlow: Single-Step Neural Rendering via Flow Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** RenderFlow: Single-Step Neural Rendering via Flow Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_RenderFlow_Single-Step_Neural_Rendering_via_Flow_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_RenderFlow_Single-Step_Neural_Rendering_via_Flow_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Conventional physically-based rendering (PBR) pipelines generate photorealistic images through
computationally expensive light transport simulations. Although recent deep learning approaches
leverage diffusion model priors with geometry buffers (G-buffers) to produce visually compelling
results without explicit scene geometry or light simulation, they remain constrained by two major
limitations. First, the iterative nature of the diffusion process introduces substantial latency.
Second, the inherent stochasticity of these generative models compromises physical accuracy and
temporal consistency. In response to these challenges, we propose a novel, end-to-end, deterministic
single-step neural rendering framework RenderFlow built upon a flow matching paradigm. To further
strengthen both rendering quality and generalization, we propose an efficient and effective module
for sparse keyframe guidance. Our method significantly accelerates the rendering process and, by
optionally incorporating sparsely rendered keyframes as guidance, enhances both the physical
plausibility and overall visual quality of the output. The resulting pipeline achieves near
real-time performance with photorealistic rendering quality, effectively bridging the gap between
the efficiency of modern generative models and the precision of traditional physically based
rendering. Furthermore, we demonstrate the versatility of our framework by introducing a
lightweight, adapter-based module that efficiently repurposes the pretrained forward model for the
inverse rendering task of intrinsic decomposition.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Source note

- [[sources/2323 - RenderFlow - Single-Step Neural Rendering via Flow Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Shenghao, Liu, Runtao, Schroers, Christopher, Zhang, Yang

