---
doc_type: source
venue: CVPR 2026
paper_index: 514
---

# 0514. Real-Time Generation of Streamable Talking Portrait Video with Reference-Guided Deep Compression VAEs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Real-Time_Generation_of_Streamable_Talking_Portrait_Video_with_Reference-Guided_Deep_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Real-Time_Generation_of_Streamable_Talking_Portrait_Video_with_Reference-Guided_Deep_CVPR_2026_paper.pdf
- Authors: Xu, Sicheng, Deng, Yu, Hu, Shoukang, Wang, Yichuan, Zhang, Yizhong, Chen, Zhan, Yang, Jiaolong, Guo, Baining
- Local PDF: not downloaded

## Linked summary

- [[summaries/0514 - Real-Time Generation of Streamable Talking Portrait Video with Reference-Guided Deep Compression VAEs]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/talking-head-generation|Talking Head Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Video diffusion models have significantly advanced portrait video generation, yet their high
computational demands limit their use in interactive applications. This work presents a framework
for streamable talking portrait video generation conditioned on speech audio and reference images.
Designed meticulously for streaming scenarios, it features a causal video VAE for deep latent
compression and an auto-regressive latent denoising model. Our causal VAE integrates a variable
number of reference images as guidance, allowing the network to focus on dynamic information rather
than static appearance, thereby enhancing compression efficacy and reconstruction quality.
Additionally, we extend the residual auto-encoding paradigm to improve spatial-temporal causality
handling in our VAE. The generator is based on a Rectified Flow Transformer architecture and
produces video latents in a blockwise auto-regressive manner. Our method enables the real-time
generation of high-quality talking portrait videos, achieving speeds significantly faster than
baseline models. Furthermore, comprehensive experiments demonstrate that it is on par with or even
outperforms these large models in realism, vividness, and video quality.

