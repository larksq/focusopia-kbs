---
doc_type: short
full_text: sources/1204 - SparVAR - Exploring Sparsity in Visual AutoRegressive Modeling for Training-Free Acceleration.md
---

# 1204. SparVAR: Exploring Sparsity in Visual AutoRegressive Modeling for Training-Free Acceleration

**Source type:** CVPR 2026 accepted paper
**Paper title:** SparVAR: Exploring Sparsity in Visual AutoRegressive Modeling for Training-Free Acceleration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SparVAR_Exploring_Sparsity_in_Visual_AutoRegressive_Modeling_for_Training-Free_Acceleration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SparVAR_Exploring_Sparsity_in_Visual_AutoRegressive_Modeling_for_Training-Free_Acceleration_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual AutoRegressive (VAR) modeling has garnered significant attention for its innovative
next-scale prediction paradigm. However, mainstream VAR paradigms attend to all tokens across
historical scales at each autoregressive step. As the next scale resolution grows, the computational
complexity of attention increases quartically with resolution, causing substantial latency. Prior
accelerations often skip high-resolution scales, which speeds up inference but discards
high-frequency details and harms image quality. To address these problems, we present SparVAR, a
training-free acceleration framework that exploits three properties of VAR attention: (i) strong
attention sinks, (ii) cross-scale activation similarity, and (iii) pronounced locality.
Specifically, we dynamically predict the sparse attention pattern of later high-resolution scales
from a sparse decision scale, and construct scale self-similar sparse attention via an efficient
index-mapping mechanism, enabling high-efficiency sparse attention computation at large scales.
Furthermore, we propose cross-scale local sparse attention and implement an efficient block-wise
sparse kernel, which achieves > 5xfaster forward speed than FlashAttention. Extensive experiments
demonstrate that the proposed SparVAR can reduce the generation time of an 8B model producing
1024x1024 high-resolution images to the 1s, without skipping the last scales. Compared with the VAR
baseline accelerated by FlashAttention, our method achieves a 1.57xspeed-up while preserving almost
all high-frequency details. When combined with existing scale-skipping strategies, SparVAR attains
up to a 2.28xacceleration, while maintaining competitive visual generation quality.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/1204 - SparVAR - Exploring Sparsity in Visual AutoRegressive Modeling for Training-Free Acceleration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zekun, Wang, Ning, Bai, Tongxin, Mei, Changwang, Wang, Peisong, Qiu, Shuang, Cheng, Jian

