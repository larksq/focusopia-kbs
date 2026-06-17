---
doc_type: short
full_text: sources/3999 - ChangeBridge - Spatiotemporal Image Generation with Multimodal Controls for Remote Senisng.md
---

# 3999. ChangeBridge: Spatiotemporal Image Generation with Multimodal Controls for Remote Senisng

**Source type:** CVPR 2026 accepted paper
**Paper title:** ChangeBridge: Spatiotemporal Image Generation with Multimodal Controls for Remote Senisng
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_ChangeBridge_Spatiotemporal_Image_Generation_with_Multimodal_Controls_for_Remote_Senisng_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_ChangeBridge_Spatiotemporal_Image_Generation_with_Multimodal_Controls_for_Remote_Senisng_CVPR_2026_paper.pdf

## Abstract-backed summary

Spatiotemporal image generation is a highly meaningful task, which can generate future scenes
conditioned on given observations. However, existing change generation methods can only handle
event-driven changes (e.g., new buildings) and fail to model cross-temporal variations (e.g.,
seasonal shifts). In this work, we propose ChangeBridge, a conditional spatiotemporal image
generation model for remote sensing. Given pre-event images and multimodal event controls,
ChangeBridge generates post-event scenes that are both spatially and temporally coherent. The core
idea is a drift-asynchronous diffusion bridge. Specifically, it consists of three main modules: a)
Composed Bridge Initialization, which replaces noise initialization. It starts the diffusion from a
composed pre-event state, modeling a diffusion bridge process. b) Asynchronous Drift Diffusion,
which uses a pixel-wise drift map, assigning different drift magnitudes to event and temporal
evolution. This enables differentiated generation during the pre-to-post transition. c) Drift-Aware
Denoising, which embeds the drift map into the denoising network, guiding drift-aware
reconstruction. Experiments show that ChangeBridge can generate better cross-spatiotemporal aligned
scenarios compared to state-of-the-art methods. Additionally, ChangeBridge shows great potential for
land-use planning and as a data generation engine for a series of change detection tasks. Code is
available at https://github.com/zhenghuizhao/ChangeBridge

## Key concepts

- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3999 - ChangeBridge - Spatiotemporal Image Generation with Multimodal Controls for Remote Senisng]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Zhenghui, Wu, Chen, Cao, Xiangyong, Wang, Di, Chen, Hongruixuan, Tang, Datao, Zhang, Liangpei, Zheng, Zhuo

