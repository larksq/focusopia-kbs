---
doc_type: source
venue: CVPR 2026
paper_index: 390
---

# 0390. PLACID: Identity-Preserving Multi-Object Compositing via Video Diffusion with Synthetic Trajectories

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tarres_PLACID_Identity-Preserving_Multi-Object_Compositing_via_Video_Diffusion_with_Synthetic_Trajectories_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tarres_PLACID_Identity-Preserving_Multi-Object_Compositing_via_Video_Diffusion_with_Synthetic_Trajectories_CVPR_2026_paper.pdf
- Authors: Tarrés, Gemma Canet, Baradad, Manel, Moreno-Noguer, Francesc, Li, Yumeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0390 - PLACID - Identity-Preserving Multi-Object Compositing via Video Diffusion with Synthetic Trajectories]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Recent advances in generative AI have dramatically improved photorealistic image synthesis, yet they
fall short for studio-level multi-object compositing. This task demands simultaneous (i)
near-perfect preservation of each item's identity, (ii) precise background and color fidelity, (iii)
layout and design elements control, and (iv) complete, appealing displays showcasing all objects.
However, current state-of-the-art models often alter object details, omit or duplicate objects, and
produce layouts with incorrect relative sizing or inconsistent item presentations. To bridge this
gap, we introduce PLACID, a framework that transforms a collection of object images into an
appealing multi-object composite. Our approach makes two main contributions. First, we leverage a
pretrained image-to-video (I2V) diffusion model with text control to preserve objects consistency,
identities and background details by exploiting temporal priors from videos. Second, we propose a
novel data curation strategy that generates synthetic sequences where randomly placed objects
smoothly move to their target positions. This synthetic data aligns with the video model's temporal
priors during training. At inference, objects initialized at random positions consistently converge
into coherent layouts guided by text, with the final frame serving as the composite image. Extensive
quantitative evaluations and user studies demonstrate that PLACID surpasses state-of-the-art methods
in multi-object compositing, achieving superior identity, background, and color preservation, with
less omitted objects and visually appealing results.

