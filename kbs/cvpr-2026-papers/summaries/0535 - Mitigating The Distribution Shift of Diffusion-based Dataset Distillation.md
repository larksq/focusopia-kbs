---
doc_type: short
full_text: sources/0535 - Mitigating The Distribution Shift of Diffusion-based Dataset Distillation.md
---

# 0535. Mitigating The Distribution Shift of Diffusion-based Dataset Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mitigating The Distribution Shift of Diffusion-based Dataset Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Mitigating_The_Distribution_Shift_of_Diffusion-based_Dataset_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Mitigating_The_Distribution_Shift_of_Diffusion-based_Dataset_Distillation_CVPR_2026_paper.pdf

## Abstract-backed summary

Dataset Distillation (DD) seeks to create small, synthetic datasets for efficient model training.
While diffusion models are powerful generators, their use in DD is hampered by distribution shifts
between synthetic and ideal distilled data, leading to suboptimal performance. We identify two
critical shifts. First, considering the small capacity of the synthetic data, an optimal synthetic
distribution for DD should be a simplification of the real data distribution, rather than
replicating the original data's complexity. Second, there is a hazardous empirical deviation in the
synthetic dataset from this learned distribution due to the data sampling process. To address these,
we introduce a two-stage approach. During diffusion training time, we mitigate the distribution
shift by employing an L1 sparsity regularizer, compelling the diffusion model to learn a compact and
semantically sparse manifold. Then, during sampling time, we abandon the flawed sequential sampling
paradigm and instead synchronously denoises the entire synthetic dataset with distribution
regularizers. This framework systematically mitigates both identified distribution shifts.
Experiments show our method achieves state-of-the-art performance with superior computational
efficiency.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]

## Source note

- [[sources/0535 - Mitigating The Distribution Shift of Diffusion-based Dataset Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Yue, Hu, Chenyu, An, Pengyu, Li, Yong-Lu

