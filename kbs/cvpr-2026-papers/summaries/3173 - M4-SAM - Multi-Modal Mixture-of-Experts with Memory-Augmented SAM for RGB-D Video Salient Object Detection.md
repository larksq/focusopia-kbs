---
doc_type: short
full_text: sources/3173 - M4-SAM - Multi-Modal Mixture-of-Experts with Memory-Augmented SAM for RGB-D Video Salient Object Detection.md
---

# 3173. M4-SAM: Multi-Modal Mixture-of-Experts with Memory-Augmented SAM for RGB-D Video Salient Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** M4-SAM: Multi-Modal Mixture-of-Experts with Memory-Augmented SAM for RGB-D Video Salient Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_M4-SAM_Multi-Modal_Mixture-of-Experts_with_Memory-Augmented_SAM_for_RGB-D_Video_Salient_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_M4-SAM_Multi-Modal_Mixture-of-Experts_with_Memory-Augmented_SAM_for_RGB-D_Video_Salient_CVPR_2026_paper.pdf

## Abstract-backed summary

The Segment Anything Model 2 (SAM2) has emerged as a foundation model for universal segmentation.
Owing to its generalizable visual representations, SAM2 has been successfully applied to various
downstream tasks. However, extending SAM2 to the RGB-D video salient object detection (RGB-D VSOD)
task encounters three challenges including limited spatial modeling of linear LoRA, insufficient
employment of SAM's multi-scale features, and dependence of initialization on explicit prompts. To
address the issues, we present Multi-Modal Mixture-of-Experts with Memory-Augmented SAM (M4-SAM),
which equips SAM2 with modality-related PEFT, hierarchical feature fusion, and prompt-free memory
initialization. Firstly, we inject Modality-Aware MoE-LoRA, which employs convolutional experts to
encode local spatial priors and introduces a modality dispatcher for efficient multi-modal
fine-tuning, into SAM2's encoder. Secondly, we deploy Gated Multi-Level Feature Fusion, which
hierarchically aggregates multi-scale encoder features with an adaptive gating mechanism, to balance
spatial details and semantic context. Finally, to conduct zero-shot VSOD without manual prompts, we
utilize a Pseudo-Guided Initialization, where a coarse mask is regarded as a pseudo prior and used
to bootstrap the memory bank. Extensive experiments demonstrate that M4-SAM achieves the
state-of-the-art performance across all evaluation metrics on three public RGB-D VSOD datasets.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3173 - M4-SAM - Multi-Modal Mixture-of-Experts with Memory-Augmented SAM for RGB-D Video Salient Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Jiyuan, Lin, Jia, Zhou, Xiaofei, Cong, Runmin, Liu, Deyang, Liu, Zhi

