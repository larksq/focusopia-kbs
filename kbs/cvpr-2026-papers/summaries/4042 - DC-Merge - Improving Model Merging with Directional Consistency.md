---
doc_type: short
full_text: sources/4042 - DC-Merge - Improving Model Merging with Directional Consistency.md
---

# 4042. DC-Merge: Improving Model Merging with Directional Consistency

**Source type:** CVPR 2026 accepted paper
**Paper title:** DC-Merge: Improving Model Merging with Directional Consistency
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_DC-Merge_Improving_Model_Merging_with_Directional_Consistency_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_DC-Merge_Improving_Model_Merging_with_Directional_Consistency_CVPR_2026_paper.pdf

## Abstract-backed summary

Model merging aims to integrate multiple task-adapted models into a unified model that preserves the
knowledge of each task. In this paper, we identify that the key to this knowledge retention lies in
maintaining the directional consistency of singular spaces between merged multi-task vector and
individual task vectors. However, this consistency is frequently compromised by two issues: i) an
imbalanced energy distribution within task vectors, where a small fraction of singular values
dominate the total energy, leading to the neglect of semantically important but weaker components
upon merging, and ii) the geometric inconsistency of task vectors in parameter space, which causes
direct merging to distort their underlying directional geometry. To address these challenges, we
propose DC-Merge, a method for directional-consistent model merging. It first balances the energy
distribution of each task vector by smoothing its singular values, ensuring all knowledge components
are adequately represented. These energy-balanced vectors are then projected onto a shared
orthogonal subspace to align their directional geometries with minimal reconstruction error.
Finally, the aligned vectors are aggregated in the shared orthogonal subspace and projected back to
the original parameter space. Extensive experiments on vision and vision-language benchmarks show
that DC-Merge consistently achieves state-of-the-art performance in both full fine-tuning and LoRA
settings. The implementation code is available at https://github.com/Tobeginwith/DC-Merge.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/4042 - DC-Merge - Improving Model Merging with Directional Consistency]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Han-Chen, Zhou, Zi-Hao, Luo, Mao-Lin, Di, Shimin, Zhang, Min-Ling, Wei, Tong

