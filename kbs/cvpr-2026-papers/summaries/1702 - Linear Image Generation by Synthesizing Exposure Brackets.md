---
doc_type: short
full_text: sources/1702 - Linear Image Generation by Synthesizing Exposure Brackets.md
---

# 1702. Linear Image Generation by Synthesizing Exposure Brackets

**Source type:** CVPR 2026 accepted paper
**Paper title:** Linear Image Generation by Synthesizing Exposure Brackets
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dai_Linear_Image_Generation_by_Synthesizing_Exposure_Brackets_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dai_Linear_Image_Generation_by_Synthesizing_Exposure_Brackets_CVPR_2026_paper.pdf

## Abstract-backed summary

The life of a photo begins with photons striking the sensor, whose signals are passed through a
sophisticated image signal processing (ISP) pipeline to produce a display-referred image. However,
such images are no longer faithful to the incident light, being compressed in dynamic range and
stylized by subjective preferences. In contrast, RAW images record direct sensor signals before
non-linear tone mapping. After camera response curve correction and demosaicing, they can be
converted into linear images, which are scene-referred representations that directly reflect true
irradiance and are invariant to sensor-specific factors. Since image sensors have better dynamic
range and bit depth, linear images contain richer information than display-referred ones, leaving
users more room for editing during post-processing. Despite this advantage, current generative
models mainly synthesize display-referred images, which inherently limits downstream editing. In
this paper, we address the task of text-to-linear-image generation: synthesizing a high-quality,
scene-referred linear image that preserves full dynamic range, conditioned on a text prompt, for
professional post-processing. Generating linear images is challenging, as pre-trained VAEs in latent
diffusion models struggle to simultaneously preserve extreme highlights and shadows due to the
higher dynamic range and bit depth. To this end, we represent a linear image as a sequence of
exposure brackets, each capturing a specific portion of the dynamic range, and propose a DiT-based
flow-matching architecture for text-conditioned exposure bracket generation. We further demonstrate
downstream applications including text-guided linear image editing and structure-conditioned
generation via ControlNet.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1702 - Linear Image Generation by Synthesizing Exposure Brackets]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dai, Yuekun, Zhang, Zhoutong, Zhou, Shangchen, Zhao, Nanxuan

