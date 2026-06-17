---
doc_type: source
venue: CVPR 2026
paper_index: 1091
---

# 1091. STCDiT: Spatio-Temporally Consistent Diffusion Transformer for High-Quality Video Super-Resolution

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_STCDiT_Spatio-Temporally_Consistent_Diffusion_Transformer_for_High-Quality_Video_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_STCDiT_Spatio-Temporally_Consistent_Diffusion_Transformer_for_High-Quality_Video_Super-Resolution_CVPR_2026_paper.pdf
- Authors: Chen, Junyang, Dong, Jiangxin, Sun, Long, Yang, Yixin, Pan, Jinshan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1091 - STCDiT - Spatio-Temporally Consistent Diffusion Transformer for High-Quality Video Super-Resolution]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

We present STCDiT, a video super-resolution framework built upon a pre-trained video diffusion
model, aiming to restore structurally faithful and temporally stable videos from degraded inputs,
even under complex camera motions. The main challenges lie in maintaining temporal stability during
reconstruction and preserving structural fidelity during generation. To address these challenges, we
first develop a motion-aware VAE reconstruction method that performs segment-wise reconstruction,
with each segment clip exhibiting uniform motion characteristic, thereby effectively handling videos
with complex camera motions. Moreover, we observe that the first-frame latent extracted by the VAE
encoder in each clip, termed the anchor-frame latent, remains unaffected by temporal compression and
retains richer spatial structural information than subsequent frame latents. We further develop an
anchor-frame guidance approach that leverages structural information from anchor frames to constrain
the generation process and improve structural fidelity of video features. Coupling these two designs
enables the video diffusion model to achieve high-quality video super-resolution. Extensive
experiments show that STCDiT outperforms state-of-the-art methods in terms of structural fidelity
and temporal consistency.

