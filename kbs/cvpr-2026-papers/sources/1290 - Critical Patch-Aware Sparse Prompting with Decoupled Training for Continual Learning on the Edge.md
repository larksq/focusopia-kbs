---
doc_type: source
venue: CVPR 2026
paper_index: 1290
---

# 1290. Critical Patch-Aware Sparse Prompting with Decoupled Training for Continual Learning on the Edge

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lim_Critical_Patch-Aware_Sparse_Prompting_with_Decoupled_Training_for_Continual_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lim_Critical_Patch-Aware_Sparse_Prompting_with_Decoupled_Training_for_Continual_Learning_CVPR_2026_paper.pdf
- Authors: Lim, Wonseon, Lee, Jaesung, Kim, Dae-Won
- Local PDF: not downloaded

## Linked summary

- [[summaries/1290 - Critical Patch-Aware Sparse Prompting with Decoupled Training for Continual Learning on the Edge]]

## Concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/token-compression|Token Compression]]

## Abstract

Continual learning (CL) on edge devices requires not only high accuracy but also training-time
efficiency to support on-device adaptation under strict memory and computational constraints. While
prompt-based continual learning (PCL) is parameter-efficient and achieves competitive accuracy,
prior work has focused mainly on accuracy or inference-time performance, often overlooking the
memory and computational costs of on-device training. In this paper, we propose CPS-Prompt, a
critical patch-aware sparse prompting framework that explicitly targets training-time memory usage
and computational cost by integrating critical patch sampling (CPS) for task-aware token reduction
and decoupled prompt and classifier training (DPCT) to reduce backpropagation overhead. Experiments
on three public benchmarks and real edge hardware show that CPS-Prompt improves peak memory,
training time, and energy efficiency by about 1.6x over the balanced CODA-Prompt baseline, while
maintaining accuracy within 2% of the state-of-the-art C-Prompt on average and remaining competitive
with CODA-Prompt in accuracy. The code is available at https://github.com/laymond1/cpsprompt.

