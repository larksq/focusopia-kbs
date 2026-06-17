---
doc_type: short
full_text: sources/0091 - FlowMotion - Training-Free Flow Guidance for Video Motion Transfer.md
---

# 0091. FlowMotion: Training-Free Flow Guidance for Video Motion Transfer

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlowMotion: Training-Free Flow Guidance for Video Motion Transfer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_FlowMotion_Training-Free_Flow_Guidance_for_Video_Motion_Transfer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_FlowMotion_Training-Free_Flow_Guidance_for_Video_Motion_Transfer_CVPR_2026_paper.pdf

## Abstract-backed summary

Video motion transfer aims to generate a target video that inherits motion patterns from a source
video while rendering new scenes. Existing training-free approaches focus on constructing motion
guidance based on the intermediate outputs of pre-trained T2V models, which results in heavy
computational overhead and limited flexibility. In this paper, we present FlowMotion, a novel
training-free framework that enables efficient and flexible motion transfer by directly leveraging
the predicted outputs of flow-based T2V models. Our key insight is that early latent predictions
inherently encode rich temporal information. Motivated by this, we propose flow guidance, which
extracts motion representations based on latent predictions to align motion patterns between source
and generated videos. We further introduce a velocity regularization strategy to stabilize
optimization and ensure smooth motion evolution. By operating purely on model predictions,
FlowMotion achieves superior time and resource efficiency as well as competitive performance
compared with state-of-the-art methods.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]

## Source note

- [[sources/0091 - FlowMotion - Training-Free Flow Guidance for Video Motion Transfer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zhen, Xu, Youcan, Xiao, Jun, Chen, Long

