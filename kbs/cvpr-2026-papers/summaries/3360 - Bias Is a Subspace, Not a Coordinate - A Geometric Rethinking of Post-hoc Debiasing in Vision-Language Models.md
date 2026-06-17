---
doc_type: short
full_text: sources/3360 - Bias Is a Subspace, Not a Coordinate - A Geometric Rethinking of Post-hoc Debiasing in Vision-Language Models.md
---

# 3360. Bias Is a Subspace, Not a Coordinate: A Geometric Rethinking of Post-hoc Debiasing in Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bias Is a Subspace, Not a Coordinate: A Geometric Rethinking of Post-hoc Debiasing in Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Bias_Is_a_Subspace_Not_a_Coordinate_A_Geometric_Rethinking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Bias_Is_a_Subspace_Not_a_Coordinate_A_Geometric_Rethinking_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) have become indispensable for multimodal reasoning, yet their
representations often encode and amplify demographic biases, resulting in biased associations and
misaligned predictions in downstream tasks. Such behavior undermines fairness and distorts the
intended alignment between vision and language. Recent post-hoc approaches attempt to mitigate bias
by replacing the most attribute-correlated embedding coordinates with neutral values. However, our
systematic analysis reveals three critical limitations of this coordinate-wise approach: feature
entanglement, poor cross-dataset generalization, and incomplete bias removal. We find that bias is
not localized to a few coordinates but is instead distributed across a few linear subspaces. To
address these limitations, we propose Subspace Projection Debiasing (SPD), a geometrically
principled framework that identifies and removes the entire subspace of linearly decodable bias
while reinserting a neutral mean component to preserve semantic fidelity. Extensive experiments
across zero-shot classification, text-to-image retrieval, and image generation validate the
effectiveness of SPD: our method achieves more robust debiasing with an average improvement of 18.5%
across four fairness metrics, while maintaining minimal loss in task performance compared to the
best debiasing baseline.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3360 - Bias Is a Subspace, Not a Coordinate - A Geometric Rethinking of Post-hoc Debiasing in Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Dachuan, Li, Weiyue, Shen, Zhenda, Qiu, Yushu, Xu, Bowen, Chen, Haoyu, Chen, Yongchao

