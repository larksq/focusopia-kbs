---
doc_type: short
full_text: sources/3751 - Scene Grounding in the Wild.md
---

# 3751. Scene Grounding in the Wild

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scene Grounding in the Wild
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cohen_Scene_Grounding_in_the_Wild_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cohen_Scene_Grounding_in_the_Wild_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing accurate 3D models of large-scale real-world scenes from unstructured, in-the-wild
imagery remains a core challenge in computer vision, especially when the input views have little or
no overlap. In such cases, existing reconstruction pipelines often produce multiple disconnected
partial reconstructions or erroneously merge non-overlapping regions into overlapping geometry.In
this work, we propose a framework that grounds each partial reconstruction to a complete reference
model of the scene, enabling globally consistent alignment even in the absence of visual overlap. We
obtain reference models from dense, geospatially accurate pseudo-synthetic renderings derived from
Google Earth Studio. These renderings provide full scene coverage but differ substantially in
appearance from real-world photographs. Our key insight is that, despite this significant domain
gap, both domains share the same underlying scene semantics. We represent the reference model using
3D Gaussian Splatting, augmenting each Gaussian with semantic features, and formulate alignment as
an inverse feature-based optimization scheme that estimates a global 6DoF pose and scale while
keeping the reference model fixed. Furthermore, we introduce the WikiEarth dataset, which registers
existing partial 3D reconstructions with pseudo-synthetic reference models. We demonstrate that our
approach consistently improves global alignment when initialized with various classical and
learning-based pipelines, while mitigating failure modes of state-of-the-art end-to-end models. All
code, data, and trained models will be released.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3751 - Scene Grounding in the Wild]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cohen, Tamir, Segre, Leo, Shomer-Chai, Shay, Avidan, Shai, Averbuch-Elor, Hadar

