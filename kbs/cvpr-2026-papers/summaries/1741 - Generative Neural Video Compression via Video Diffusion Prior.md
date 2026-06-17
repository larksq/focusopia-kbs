---
doc_type: short
full_text: sources/1741 - Generative Neural Video Compression via Video Diffusion Prior.md
---

# 1741. Generative Neural Video Compression via Video Diffusion Prior

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generative Neural Video Compression via Video Diffusion Prior
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mao_Generative_Neural_Video_Compression_via_Video_Diffusion_Prior_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mao_Generative_Neural_Video_Compression_via_Video_Diffusion_Prior_CVPR_2026_paper.pdf

## Abstract-backed summary

We present GNVC-VD, the first DiT-based generative neural video compression framework built upon an
advancedvideo generation foundation model, where spatio-temporal latent compression and
sequence-level generative refinement are unified within a single codec. Existing perceptual codecs
primarily rely on pre-trained image generative priors to restorehigh-frequency details, but their
frame-wise nature lacks temporal modeling and inevitably leads to perceptual flickering. To address
this, GNVC-VD introduces a unified flow-matching latent refinement module that leverages a video
diffusion transformer to jointly enhance intra- and inter-frame latents through sequence-level
denoising, ensuring consistent spatio-temporal details. Instead of denoising from pure Gaussian
noise as in video generation, GNVC-VD initializes refinement from decoded spatio-temporal latents
and learns a correction term that adapts the diffusion prior to compression-induced degradation. A
conditioning adaptor further injects compression-aware cues into intermediate DiT layers, enabling
effective artifact removal while maintaining temporal coherenceunder extreme bitrate constraints.
Extensive experiments show that GNVC-VD surpasses both traditional and learned codecs in perceptual
quality and significantly reduces the flickering artifacts that persist in prior generative
approaches, even below 0.01 bpp, highlighting the promise of integrating video-native generative
priors into neural codecs for next-generation perceptual video compression.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/neural-video-compression|Neural Video Compression]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1741 - Generative Neural Video Compression via Video Diffusion Prior]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mao, Qi, Cheng, Hao, Yang, Tinghan, Jin, Libiao, Ma, Siwei

