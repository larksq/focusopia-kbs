---
doc_type: short
full_text: sources/3146 - Label-Free Cross-Task LoRA Merging with Null-Space Compression.md
---

# 3146. Label-Free Cross-Task LoRA Merging with Null-Space Compression

**Source type:** CVPR 2026 accepted paper
**Paper title:** Label-Free Cross-Task LoRA Merging with Null-Space Compression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Label-Free_Cross-Task_LoRA_Merging_with_Null-Space_Compression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Label-Free_Cross-Task_LoRA_Merging_with_Null-Space_Compression_CVPR_2026_paper.pdf

## Abstract-backed summary

Model merging combines independently fine-tuned checkpoints without joint multi-task training. In
the era of foundation-model, fine-tuning with Low-Rank Adaptation (LoRA) is prevalent, making LoRA
merging a promising target. Existing approaches can work in homogeneous settings where all target
tasks are classification but often fail when tasks span classification and regression. Approaches
using entropy-based surrogates do not apply to regression and are costly for large language models
due to long token sequences. We introduce Null-Space Compression (NSC) Merging, a label-free,
output-agnostic method that sets merge weights from adapter geometry. Our key observation is that
during LoRA finetuning the down-projection factor (A) in (\Delta W = BA) compresses its null space,
and the compression correlates with performance. NSC uses this as an optimization signal for merging
that can generalize across classification, regression, and sequence generation. NSC achieves
state-of-the-art performance across twenty heterogeneous vision tasks with balanced gains where
prior methods overfit subsets of tasks. It also outperforms baselines on six NLI benchmarks and on
vision-language evaluations for VQA and image captioning, demonstrating scalability and
effectiveness. Our code is available at https://github.com/wonyoung01/nsc_merging.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/3146 - Label-Free Cross-Task LoRA Merging with Null-Space Compression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Wonyoung, Jeong, Wooseong, Yoon, Kuk-Jin

