---
doc_type: source
venue: CVPR 2026
paper_index: 3795
---

# 3795. PHAC: Promptable Human Amodal Completion

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Noh_PHAC_Promptable_Human_Amodal_Completion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Noh_PHAC_Promptable_Human_Amodal_Completion_CVPR_2026_paper.pdf
- Authors: Noh, Seung Young, Chang, Ju Yong
- Local PDF: not downloaded

## Linked summary

- [[summaries/3795 - PHAC - Promptable Human Amodal Completion]]

## Concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/open-vocabulary-3d-perception|Open-Vocabulary 3D Perception]]

## Abstract

Conditional image generation methods are increasingly used in human-centric applications, yet
existing human amodal completion (HAC) models offer users limited control over the completed
content. Given an occluded person image, they hallucinate invisible regions while preserving visible
ones, but cannot reliably incorporate user-specified constraints such as a desired pose or spatial
extent. As a result, users often resort to repeatedly sampling the model to obtain a satisfactory
output. Pose-guided person image synthesis (PGPIS) methods allow explicit pose conditioning, but
frequently fail to preserve the instance-specific visible appearance and tend to be biased toward
the training distribution, even when built on strong diffusion model priors. To address these
limitations, we introduce promptable human amodal completion (PHAC), a new task that completes
occluded human images while satisfying both visible appearance constraints and multiple user
prompts. Users provide simple point-based prompts, such as additional joints for the target pose or
bounding boxes for desired regions; these prompts are encoded using ControlNet modules specialized
for each prompt type. These modules inject the prompt signals into a pre-trained diffusion model,
and we fine-tune only the cross-attention blocks to obtain strong prompt alignment without degrading
the underlying generative prior. To further preserve visible content, we propose an inpainting-based
refinement module that starts from a slightly noised coarse completion, faithfully preserves the
visible regions, and ensures seamless blending at occlusion boundaries. Extensive experiments on
standard HAC and PGPIS benchmarks show that our approach produces more physically plausible,
higher-quality completions with significantly improved prompt alignment compared to existing amodal
completion and pose-guided synthesis methods.

