---
doc_type: source
venue: CVPR 2026
paper_index: 2178
---

# 2178. Selectively Extracting and Injecting Visual Attributes into Text-to-Image Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Selectively_Extracting_and_Injecting_Visual_Attributes_into_Text-to-Image_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Selectively_Extracting_and_Injecting_Visual_Attributes_into_Text-to-Image_Models_CVPR_2026_paper.pdf
- Authors: Choi, Seunghwan, Yun, Jooyeol, Lee, Youngdo, Choo, Jaegul
- Local PDF: not downloaded

## Linked summary

- [[summaries/2178 - Selectively Extracting and Injecting Visual Attributes into Text-to-Image Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Text-to-image models are increasingly utilized in design workflows, but articulating nuanced design
intentions solely through text remains a challenge. This work proposes a method that extracts visual
attributes from a reference image and injects them directly into the generation pipeline.
Specifically, the method optimizes a text token to selectively represent the target attribute using
a custom training prompt and two novel embeddings, termed distilled and residual. A wide range of
attributes can be extracted through this approach, including shape, material, pose, and camera shot
and angle. The effectiveness of the method is validated on various target attributes and text
prompts drawn from a newly constructed dataset. The method outperforms existing approaches in
selectively extracting and applying target attributes across diverse contexts. Ultimately, the
proposed method enables intuitive and controllable text-to-image generation, streamlining the design
process.

