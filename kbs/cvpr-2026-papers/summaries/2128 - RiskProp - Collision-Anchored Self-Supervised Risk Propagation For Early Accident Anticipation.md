---
doc_type: short
full_text: sources/2128 - RiskProp - Collision-Anchored Self-Supervised Risk Propagation For Early Accident Anticipation.md
---

# 2128. RiskProp: Collision-Anchored Self-Supervised Risk Propagation For Early Accident Anticipation

**Source type:** CVPR 2026 accepted paper
**Paper title:** RiskProp: Collision-Anchored Self-Supervised Risk Propagation For Early Accident Anticipation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zou_RiskProp_Collision-Anchored_Self-Supervised_Risk_Propagation_For_Early_Accident_Anticipation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zou_RiskProp_Collision-Anchored_Self-Supervised_Risk_Propagation_For_Early_Accident_Anticipation_CVPR_2026_paper.pdf

## Abstract-backed summary

Accident anticipation aims to predict impending collisions from dashcam videos and trigger early
alerts. Existing methods rely on binary supervision with manually annotated "anomaly onset" frames,
which are subjective and inconsistent, leading to inaccurate risk estimation. In contrast, we
propose RiskProp, a novel collision-anchored self-supervised risk propagation paradigm for early
accident anticipation, which removes the need for anomaly onset annotations and leverages only the
reliably annotated collision frame. RiskProp models temporal risk evolution through two
observation-driven losses. First, since future frames contain more definitive evidence of an
impending accident, we introduce a future-frame regularization loss that uses the model's next-frame
prediction as a soft target to supervise the current frame, enabling backward propagation of risk
signals. Second, inspired by the empirical trend of rising risk before accidents, we design an
adaptive monotonic constraint to encourage a non-decreasing progression over time. Experiments on
CAP-DATA and Nexar demonstrate that RiskProp achieves state-of-the-art performance and produces
smoother, more discriminative risk curves, improving both early anticipation and interpretability.

## Key concepts

- [[concepts/multimodal-safety|Multimodal Safety]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/2128 - RiskProp - Collision-Anchored Self-Supervised Risk Propagation For Early Accident Anticipation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zou, Yiyang, Zhao, Tianhao, Xiao, Peilun, Jin, Hongyu, Qi, Longyu, Li, Yuxuan, Liang, Liyin, Qian, Yifeng, Lai, Chunbo, Lin, Yutian, Li, Zhihui, Wu, Yu

