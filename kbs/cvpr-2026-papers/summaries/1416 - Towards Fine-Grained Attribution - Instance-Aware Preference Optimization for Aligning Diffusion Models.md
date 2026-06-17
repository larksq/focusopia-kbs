---
doc_type: short
full_text: sources/1416 - Towards Fine-Grained Attribution - Instance-Aware Preference Optimization for Aligning Diffusion Models.md
---

# 1416. Towards Fine-Grained Attribution: Instance-Aware Preference Optimization for Aligning Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Fine-Grained Attribution: Instance-Aware Preference Optimization for Aligning Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Towards_Fine-Grained_Attribution_Instance-Aware_Preference_Optimization_for_Aligning_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Towards_Fine-Grained_Attribution_Instance-Aware_Preference_Optimization_for_Aligning_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Direct Preference Optimization has achieved remarkable success in aligning diffusion models with
human feedback. However, existing methods heavily rely on image-level preferences, which suffer from
sparse rewards in the spatial dimension. This creates a fundamental misalignment: while an image may
be globally preferred, it can contain locally inferior instances. Applying the same positive
preference to these areas thus unfairly credits distracting regions while penalizing informative
ones, leading to suboptimal performance and inefficient learning. To resolve this issue, we propose
IAPO, an Instance-Aware Preference Optimization that introduces instance-level credit assignment to
advance alignment from image-level to instance-level. We first construct a high-quality
instance-level preference dataset by automatically identifying and relabeling corresponding
instances in image pairs using vision-language models and object detection models. Leveraging this
fine-grained dataset, we design a novel instance alignment loss with a dynamic reweighting mask that
modulates instance-level loss within annotated bounding boxes, suppressing distractors to enforce
fine-grained human preference alignment. Extensive experiments demonstrate that our method not only
achieves state-of-the-art performance in multiple benchmarks but also attains higher training
efficiency due to fine-grained instance-level preference labels.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1416 - Towards Fine-Grained Attribution - Instance-Aware Preference Optimization for Aligning Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Jiayang, Wang, Pin, Wang, Hongbo, Liu, Xinyue, Huang, Huaibo, He, Ran

