---
doc_type: short
full_text: sources/2030 - Discovering Adaptive Task Dependencies for Efficient Multi-Task Representation Compression.md
---

# 2030. Discovering Adaptive Task Dependencies for Efficient Multi-Task Representation Compression

**Source type:** CVPR 2026 accepted paper
**Paper title:** Discovering Adaptive Task Dependencies for Efficient Multi-Task Representation Compression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Discovering_Adaptive_Task_Dependencies_for_Efficient_Multi-Task_Representation_Compression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Discovering_Adaptive_Task_Dependencies_for_Efficient_Multi-Task_Representation_Compression_CVPR_2026_paper.pdf

## Abstract-backed summary

Traditional image compression prioritizes pixel fidelity but often preserves details irrelevant to
downstream vision tasks. Compressing task-specific representations instead better aligns with task
semantics, yet redundant information persists across correlated tasks. Existing multi-task
compression methods typically rely on static dependency structures, leading to redundant bit
allocation across correlated tasks and suboptimal rate-distortion performance. We present Adaptive
Task Dependency Compression (ATDC), a framework that models per-image task relationships and encodes
representations following an adaptive directed acyclic graph (DAG). ATDC infers pairwise task
predictability via a learned correlation matrix, constructs a dynamic DAG to determine the optimal
compression order, and encodes each task conditionally on its predecessors, achieving predictive
redundancy removal and asymmetric information sharing across tasks. Experiments on the Taskonomy
dataset demonstrate consistent gains in rate-distortion efficiency and task accuracy over both
human-oriented codecs and state-of-the-art multi-task compression methods.The learned DAGs reveal
interpretable, content-dependent task hierarchies, establishing adaptive dependency modeling as a
principled paradigm for multi-task representation compression.

## Key concepts

- [[concepts/image-compression|Image Compression]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/learned-image-compression|Learned Image Compression]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/2030 - Discovering Adaptive Task Dependencies for Efficient Multi-Task Representation Compression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Zhimeng, Yuan, Rongao, Gao, Junlong, Mao, Qi, Ma, Siwei, Gao, Wen, Jia, Chuanmin

