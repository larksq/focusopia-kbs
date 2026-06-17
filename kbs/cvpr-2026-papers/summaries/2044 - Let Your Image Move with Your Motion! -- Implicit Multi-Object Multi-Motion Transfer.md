---
doc_type: short
full_text: sources/2044 - Let Your Image Move with Your Motion! -- Implicit Multi-Object Multi-Motion Transfer.md
---

# 2044. Let Your Image Move with Your Motion! -- Implicit Multi-Object Multi-Motion Transfer

**Source type:** CVPR 2026 accepted paper
**Paper title:** Let Your Image Move with Your Motion! -- Implicit Multi-Object Multi-Motion Transfer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Let_Your_Image_Move_with_Your_Motion_--_Implicit_Multi-Object_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Let_Your_Image_Move_with_Your_Motion_--_Implicit_Multi-Object_CVPR_2026_paper.pdf

## Abstract-backed summary

Motion transfer has emerged as a promising direction for controllable video generation, yet existing
methods largely focus on single-object scenarios and struggle when multiple objects require distinct
motion patterns. In this work, we present FlexiMMT, the first implicit image-to-video (I2V) motion
transfer framework that explicitly enables multi-object, multi-motion transfer. Given a static
multi-object image and multiple reference videos, FlexiMMT independently extracts motion
representations and accurately assigns them to different objects, supporting flexible recombination
and arbitrary motion-to-object mappings. To address the core challenge of cross-object motion
entanglement, we introduce a Motion Decoupled Mask Attention Mechanism that uses object-specific
masks to constrain attention, ensuring that motion and text tokens only influence their designated
regions. We further propose a Differentiated Mask Propagation Mechanism that derives object-specific
masks directly from diffusion attention and progressively propagates them across frames efficiently.
Extensive experiments demonstrate that FlexiMMT achieves precise, compositional, and
state-of-the-art performance in I2V-based multi-object multi-motion transfer. Our project page is:
https://ethan- li123.github.io/FlexiMMT_page/

## Key concepts

- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2044 - Let Your Image Move with Your Motion! -- Implicit Multi-Object Multi-Motion Transfer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yuze, Gong, Dong, Cao, Xiao, Yuan, Junchao, Li, Dongsheng, Zhou, Lei, Koh, Yun Sing, Yan, Cheng, Zhang, Xinyu

