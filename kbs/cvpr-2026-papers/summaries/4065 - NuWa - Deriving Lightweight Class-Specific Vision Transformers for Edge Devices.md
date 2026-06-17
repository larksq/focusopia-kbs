---
doc_type: short
full_text: sources/4065 - NuWa - Deriving Lightweight Class-Specific Vision Transformers for Edge Devices.md
---

# 4065. NuWa: Deriving Lightweight Class-Specific Vision Transformers for Edge Devices

**Source type:** CVPR 2026 accepted paper
**Paper title:** NuWa: Deriving Lightweight Class-Specific Vision Transformers for Edge Devices
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wei_NuWa_Deriving_Lightweight_Class-Specific_Vision_Transformers_for_Edge_Devices_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wei_NuWa_Deriving_Lightweight_Class-Specific_Vision_Transformers_for_Edge_Devices_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Transformers (ViTs) often need to be compressed for deployment on resource-constrained edge
devices like drones and smart vehicles. However, existing model compression methods ignore that many
edge devices only require the knowledge of specific classes for their applications. As a result, the
derived all-class ViTs retain redundant knowledge and perform suboptimally on these classes. We
discovered that simply replacing the calibration dataset with class-specific data does not suffice
to address this issue, as these methods face two fundamental limitations. First, they overlook the
existence of class-detrimental weights, which interfere with specialization, while removing them can
improve class-specific performance. Second, the diversity of target classes and resource constraints
on edge devices demand numerous customized models. Existing methods are time-consuming and
computationally expensive, thus unscalable. In this work, we present NuWa, a cost-efficient method
that addresses these challenges by deriving small ViTs from base ViTs for edge devices with specific
class requirements. NuWa performs self-knowledge purification to prune class-detrimental weights and
efficiently derives compact ViTs through closed-form optimization. Without post-pruning retraining,
the derived edge ViTs surpass the base ViT in class-specific accuracy and accelerate inference.
Comprehensive experiments demonstrate that NuWa outperforms state-of-the-art training-free pruning
methods on class-specific tasks by up to 29.00% in accuracy. Compared with the best-performing
training-dependent pruning method, NuWa achieves a 33.69x pruning speedup and reduces pruning cost
by up to 99.83%, with only a 0.61% average accuracy loss.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/post-training-quantization|Post-Training Quantization]]

## Source note

- [[sources/4065 - NuWa - Deriving Lightweight Class-Specific Vision Transformers for Edge Devices]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wei, Ziteng, He, Qiang, Li, Bing, Chen, Feifei, Jin, Hai, Yang, Yun

