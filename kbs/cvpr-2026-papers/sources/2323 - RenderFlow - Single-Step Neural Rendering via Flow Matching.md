---
doc_type: source
venue: CVPR 2026
paper_index: 2323
---

# 2323. RenderFlow: Single-Step Neural Rendering via Flow Matching

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_RenderFlow_Single-Step_Neural_Rendering_via_Flow_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_RenderFlow_Single-Step_Neural_Rendering_via_Flow_Matching_CVPR_2026_paper.pdf
- Authors: Zhang, Shenghao, Liu, Runtao, Schroers, Christopher, Zhang, Yang
- Local PDF: not downloaded

## Linked summary

- [[summaries/2323 - RenderFlow - Single-Step Neural Rendering via Flow Matching]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Abstract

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

