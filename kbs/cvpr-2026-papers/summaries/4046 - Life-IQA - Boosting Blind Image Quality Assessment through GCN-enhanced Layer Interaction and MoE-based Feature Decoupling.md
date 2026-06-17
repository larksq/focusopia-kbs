---
doc_type: short
full_text: sources/4046 - Life-IQA - Boosting Blind Image Quality Assessment through GCN-enhanced Layer Interaction and MoE-based Feature Decoupling.md
---

# 4046. Life-IQA: Boosting Blind Image Quality Assessment through GCN-enhanced Layer Interaction and MoE-based Feature Decoupling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Life-IQA: Boosting Blind Image Quality Assessment through GCN-enhanced Layer Interaction and MoE-based Feature Decoupling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Life-IQA_Boosting_Blind_Image_Quality_Assessment_through_GCN-enhanced_Layer_Interaction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Life-IQA_Boosting_Blind_Image_Quality_Assessment_through_GCN-enhanced_Layer_Interaction_CVPR_2026_paper.pdf

## Abstract-backed summary

Blind image quality assessment (BIQA) plays a crucial role in evaluating and optimizing visual
experience. Most existing BIQA approaches fuse shallow and deep features extracted from backbone
networks, while overlooking the unequal contributions to quality prediction. Moreover, while various
vision encoder backbones are widely adopted in BIQA, the effective quality decoding architectures
remain underexplored. To address these limitations, this paper investigates the contributions of
shallow and deep features to BIQA, and proposes a effective quality feature decoding framework via
GCN-enhanced \underline l ayer\underline i nteraction and MoE-based \underline f eature d\underline
e coupling, termed (Life-IQA). Specifically, the GCN-enhanced layer interaction module utilizes the
GCN-enhanced deepest-layer features as query and the penultimate-layer features as key, value, then
performs cross-attention to achieve feature interaction. Moreover, a MoE-based feature decoupling
module is proposed to decouple fused representations though different experts specialized for
specific distortion types or quality dimensions. Extensive experiments demonstrate that Life-IQA
shows more favorable balance between accuracy and cost than a vanilla Transformer decoder and
achieves state-of-the-art performance on multiple BIQA benchmarks.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/image-quality-assessment|Image Quality Assessment]]

## Source note

- [[sources/4046 - Life-IQA - Boosting Blind Image Quality Assessment through GCN-enhanced Layer Interaction and MoE-based Feature Decoupling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Long, Duan, Huiyu, Zheng, Guoquan, Zhang, Jianbo, Hao, Jie, Yuan, Liang

