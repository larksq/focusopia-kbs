---
doc_type: source
venue: CVPR 2026
paper_index: 3822
---

# 3822. AutoCut: End-to-end advertisement video editing based on multimodal discretization and controllable generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_AutoCut_End-to-end_advertisement_video_editing_based_on_multimodal_discretization_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_AutoCut_End-to-end_advertisement_video_editing_based_on_multimodal_discretization_and_CVPR_2026_paper.pdf
- Authors: Zhou, Milton, Qin, Sizhong, Li, Yongzhi, Chen, Quan, Jiang, Peng
- Local PDF: not downloaded

## Linked summary

- [[summaries/3822 - AutoCut - End-to-end advertisement video editing based on multimodal discretization and controllable generation]]

## Concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-editing|Video Editing]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Short-form videos have become a primary medium for digital advertising, requiring scalable and
efficient content creation. However, current workflows and AI tools remain disjoint and
modality-specific, leading to high production costs and low overall efficiency. To address this
issue, we propose AutoCut, an end-to-end advertisement video editing framework based on multimodal
discretization and controllable editing. AutoCut employs dedicated encoders to extract video and
audio features, then applies residual vector quantization to discretize them into unified tokens
aligned with textual representations, constructing a shared video-audio-text token space. Built upon
a foundation model, we further develop a multimodal large language model for video editing through
combined multimodal alignment and supervised fine-tuning, supporting tasks covering video selection
and ordering, script generation, and background music selection within a unified editing framework.
Finally, a complete production pipeline converts the predicted token sequences into deployable long
video outputs. Experiments on real-world advertisement datasets show that AutoCut reduces production
cost and iteration time while substantially improving consistency and controllability, paving the
way for scalable video creation. Code and data are available at https://github.com/AdAutoCut/Autocut

