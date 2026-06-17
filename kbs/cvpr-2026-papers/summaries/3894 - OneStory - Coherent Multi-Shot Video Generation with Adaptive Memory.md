---
doc_type: short
full_text: sources/3894 - OneStory - Coherent Multi-Shot Video Generation with Adaptive Memory.md
---

# 3894. OneStory: Coherent Multi-Shot Video Generation with Adaptive Memory

**Source type:** CVPR 2026 accepted paper
**Paper title:** OneStory: Coherent Multi-Shot Video Generation with Adaptive Memory
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/An_OneStory_Coherent_Multi-Shot_Video_Generation_with_Adaptive_Memory_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/An_OneStory_Coherent_Multi-Shot_Video_Generation_with_Adaptive_Memory_CVPR_2026_paper.pdf

## Abstract-backed summary

Storytelling in real-world videos often unfolds through multiple shots--discontinuous yet
semantically connected clips that together convey a coherent narrative. However, existing multi-shot
video generation (MSV) methods struggle to effectively model long-range cross-shot context, as they
rely on limited temporal windows or single keyframe conditioning, leading to degraded performance
under complex narratives. In this work, we propose OneStory, achieving global yet compact cross-shot
context modeling for consistent and scalable narrative generation. OneStory reformulates MSV as a
next-shot generation task, enabling shot-by-shot autoregressive synthesis while leveraging
pretrained image-to-video (I2V) models for strong visual conditioning. We introduce two key modules:
a Frame Selection module that constructs a semantically-relevant global memory based on informative
frames from prior shots, and an Adaptive Conditioner that performs importance-guided patchification
to generate compact context for direct conditioning. We further curate a high-quality multi-shot
dataset with referential captions to mirror real-world storytelling patterns, and design effective
training strategies under the next-shot paradigm. Finetuned from a pretrained I2V model on our
curated 60K dataset, OneStory achieves state-of-the-art narrative coherence across diverse and
complex scenes in both text- and image-conditioned settings, enabling controllable and immersive
long-form video storytelling. See our Project Page for more details.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3894 - OneStory - Coherent Multi-Shot Video Generation with Adaptive Memory]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: An, Zhaochong, Jia, Menglin, Qiu, Haonan, Zhou, Zijian, Huang, Xiaoke, Liu, Zhiheng, Ren, Weiming, Kahatapitiya, Kumara, Liu, Ding, He, Sen, Zhang, Chenyang, Xiang, Tao, Yang, Fanny, Belongie, Serge, Xie, Tian

