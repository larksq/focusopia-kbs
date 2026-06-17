---
doc_type: source
venue: CVPR 2026
paper_index: 858
---

# 0858. ShapeAR: Generating Editable Shape Layers via Autoregressive Diffusion

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chakraborty_ShapeAR_Generating_Editable_Shape_Layers_via_Autoregressive_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chakraborty_ShapeAR_Generating_Editable_Shape_Layers_via_Autoregressive_Diffusion_CVPR_2026_paper.pdf
- Authors: Chakraborty, Souymodip, Singh, Ankur, Singh, Amit Vikram, Batra, Vineet, Phogat, Ankit
- Local PDF: not downloaded

## Linked summary

- [[summaries/0858 - ShapeAR - Generating Editable Shape Layers via Autoregressive Diffusion]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

We present ShapeAR, a novel autoregressive latent diffusion framework that decomposes raster images
into editable, artist-like vector shape layers. Unlike conventional raster-to-SVG methods that rely
on boundary tracing or joint path optimisation, ShapeAR generates non-overlapping RGBA shape layers
directly in latent space via flow-matching diffusion. To scale generation to complex scenes with
many shapes, we formulate the process auto-regressively, conditioning each step on both the input
image (global context) and partial composition of previously generated layers (local context). In
addition, we propose geometry-aware evaluation metrics that quantify aesthetic and structural
quality of the generated shapes.

