---
doc_type: short
full_text: sources/2215 - Hist2Style - Histogram-Guided Stylization with Bilateral Grids.md
---

# 2215. Hist2Style: Histogram-Guided Stylization with Bilateral Grids

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hist2Style: Histogram-Guided Stylization with Bilateral Grids
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Galor_Hist2Style_Histogram-Guided_Stylization_with_Bilateral_Grids_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Galor_Hist2Style_Histogram-Guided_Stylization_with_Bilateral_Grids_CVPR_2026_paper.pdf

## Abstract-backed summary

Photorealistic style transfer aims to match the color and tone of an input image to that of a style
target while preserving the content and details of the original scene. Although existing large image
models can facilitate these kinds of appearance edits, their high computational demands, potential
for hallucinations, and limited user control make them unsuitable for high-resolution, real-time
workflows. We introduce Hist2Style, a bilateral-grid formulation for fast, edge-aware stylization
that preserves visual fidelity by constraining operations to locally affine transforms in bilateral
space. Our model distills a large image editing model into a lightweight network by training on a
large supervised corpus generated with language and vision-language models, targeting spatially
varying color edits. The network conditions on a histogram-based embedding of the style target to
provide an interpretable interface for adjusting the output style by modifying the target color
distribution. Overall, Hist2Style maintains content structure by construction, avoids
hallucinations, and supports real-time, high-resolution photorealistic stylization with interactive
user-controllable color and tone adjustments. Our project page is available at \href
https://dgalor.github.io/hist2style/ dgalor.github.io/hist2style/ .

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2215 - Hist2Style - Histogram-Guided Stylization with Bilateral Grids]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Galor, Dekel, Pikielny, Adam, Zhang, Zhoutong, Wang, Ke, Waller, Laura, Chen, Jiawen, Chugunov, Ilya

