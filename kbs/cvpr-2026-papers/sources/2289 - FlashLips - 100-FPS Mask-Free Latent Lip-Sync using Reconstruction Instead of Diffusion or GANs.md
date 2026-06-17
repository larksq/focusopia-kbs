---
doc_type: source
venue: CVPR 2026
paper_index: 2289
---

# 2289. FlashLips: 100-FPS Mask-Free Latent Lip-Sync using Reconstruction Instead of Diffusion or GANs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zinonos_FlashLips_100-FPS_Mask-Free_Latent_Lip-Sync_using_Reconstruction_Instead_of_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zinonos_FlashLips_100-FPS_Mask-Free_Latent_Lip-Sync_using_Reconstruction_Instead_of_Diffusion_CVPR_2026_paper.pdf
- Authors: Zinonos, Andreas, Stypułkowski, Michał, Bigata, Antoni, Petridis, Stavros, Pantic, Maja, Drobyshev, Nikita
- Local PDF: not downloaded

## Linked summary

- [[summaries/2289 - FlashLips - 100-FPS Mask-Free Latent Lip-Sync using Reconstruction Instead of Diffusion or GANs]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

We present FlashLips, a two-stage, mask-free lip-sync system that decouples lips control from
rendering and achieves real-time performance, with our U-Net variant running at over 100 FPS on a
single GPU, while matching the visual quality of larger state-of-the-art models. Stage 1 is a
compact, one-step latent-space editor that reconstructs an image using a reference identity, a
masked target frame, and a low-dimensional lips-pose vector, trained purely with reconstruction
losses - no GANs or diffusion. To remove explicit masks at inference, we use self-supervision via
mouth-altered target variants as pseudo ground truth, teaching the network to localize lip edits
while preserving the rest. Stage 2 is an audio-to-pose transformer trained with a flow-matching
objective to predict lips-pose vectors from speech. Together, these stages form a simple and stable
pipeline that combines deterministic reconstruction with robust audio control, delivering high
perceptual quality and faster-than-real-time speed.

