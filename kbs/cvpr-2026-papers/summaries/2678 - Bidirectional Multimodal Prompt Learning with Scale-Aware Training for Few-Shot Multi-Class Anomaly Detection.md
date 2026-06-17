---
doc_type: short
full_text: sources/2678 - Bidirectional Multimodal Prompt Learning with Scale-Aware Training for Few-Shot Multi-Class Anomaly Detection.md
---

# 2678. Bidirectional Multimodal Prompt Learning with Scale-Aware Training for Few-Shot Multi-Class Anomaly Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bidirectional Multimodal Prompt Learning with Scale-Aware Training for Few-Shot Multi-Class Anomaly Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Bidirectional_Multimodal_Prompt_Learning_with_Scale-Aware_Training_for_Few-Shot_Multi-Class_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Bidirectional_Multimodal_Prompt_Learning_with_Scale-Aware_Training_for_Few-Shot_Multi-Class_CVPR_2026_paper.pdf

## Abstract-backed summary

Few-shot multi-class anomaly detection is crucial in real industrial settings, where only a few
normal samples are available while numerous object types must be inspected. This setting is
challenging as defect patterns vary widely across categories while normal samples remain scarce.
Existing vision-language model-based approaches typically depend on class-specific anomaly
descriptions or auxiliary modules, limiting both scalability and computational efficiency. In this
work, we propose AnoPLe, a lightweight multimodal prompt learning framework that removes reliance on
anomaly-type textual descriptions and avoids any external modules. AnoPLe employs bidirectional
interactions between textual and visual prompts, allowing class semantics and instance-level cues to
refine one another and form class-conditioned representations that capture shared normal patterns
across categories. To enhance localization, we design a scale-aware prefix trained on both global
and local views, enabling the prompts to capture both global context and fine-grained details. In
addition, alignment loss propagates local anomaly evidence to global features, strengthening the
consistency between pixel- and image-level predictions. Despite its simplicity, AnoPLe achieves
strong performance on MVTec-AD, VisA, and Real-IAD under the few-shot multi-class setting,
surpassing prior approaches while remaining efficient and free from expert-crafted anomaly
descriptions. Moreover, AnoPLe generalizes well to unseen anomalies and extends effectively to the
medical domain.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/2678 - Bidirectional Multimodal Prompt Learning with Scale-Aware Training for Few-Shot Multi-Class Anomaly Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Yujin, Kim, Sewon, Moon, Daeun, Jang, Seoyoon, Yoon, Hyunsoo

