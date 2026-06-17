---
doc_type: short
full_text: sources/0117 - Boosting Quantitive and Spatial Awareness for Zero-Shot Object Counting.md
---

# 0117. Boosting Quantitive and Spatial Awareness for Zero-Shot Object Counting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Boosting Quantitive and Spatial Awareness for Zero-Shot Object Counting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Boosting_Quantitive_and_Spatial_Awareness_for_Zero-Shot_Object_Counting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Boosting_Quantitive_and_Spatial_Awareness_for_Zero-Shot_Object_Counting_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-shot object counting (ZSOC) aims to enumerate objects of arbitrary categories specified by text
descriptions without requiring visual exemplars. However, existing methods often treat counting as a
coarse retrieval task, suffering from a lack of fine-grained quantity awareness. Furthermore, they
frequently exhibit spatial insensitivity and degraded generalization due to feature space distortion
during model adaptation. To address these challenges, we present QICA, a novel framework that
synergizes quantity perception with robust spatial cast aggregation. Specifically, we introduce a
Synergistic Prompting Strategy (SPS) that adapts vision and language encoders through numerically
conditioned prompts, bridging the gap between semantic recognition and quantitative reasoning. To
mitigate feature distortion, we propose a Cost Aggregation Decoder (CAD) that operates directly on
vision-text similarity maps. By refining these maps through spatial aggregation, CAD prevents
overfitting while preserving zero-shot transferability. Additionally, a multi-level quantity
alignment loss (\mathcal L _ MQA ) is employed to enforce numerical consistency across the entire
pipeline. Extensive experiments on FSC-147 demonstrate competitive performance, while zero-shot
evaluation on CARPK and ShanghaiTech-A validates superior generalization to unseen domains.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/temporal-action-localization|Temporal Action Localization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0117 - Boosting Quantitive and Spatial Awareness for Zero-Shot Object Counting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Da, Li, Bingyu, Wang, Feiyu, Zhao, Zhiyuan, Gao, Junyu

