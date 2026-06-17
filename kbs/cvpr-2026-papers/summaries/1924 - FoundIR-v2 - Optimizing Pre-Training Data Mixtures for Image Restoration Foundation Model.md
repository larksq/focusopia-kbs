---
doc_type: short
full_text: sources/1924 - FoundIR-v2 - Optimizing Pre-Training Data Mixtures for Image Restoration Foundation Model.md
---

# 1924. FoundIR-v2: Optimizing Pre-Training Data Mixtures for Image Restoration Foundation Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** FoundIR-v2: Optimizing Pre-Training Data Mixtures for Image Restoration Foundation Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_FoundIR-v2_Optimizing_Pre-Training_Data_Mixtures_for_Image_Restoration_Foundation_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_FoundIR-v2_Optimizing_Pre-Training_Data_Mixtures_for_Image_Restoration_Foundation_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent studies have witnessed significant advances in image restoration foundation models driven by
improvements in the scale and quality of pre-training data. In this work, we find that the data
mixture proportions from different restoration tasks are also a critical factor directly determining
the overall performance of all-in-one image restoration models. To this end, we propose a
high-capacity diffusion-based image restoration foundation model, FoundIR-v2, which adopts a data
equilibrium scheduling paradigm to dynamically optimize the proportions of mixed training datasets
from different tasks. By leveraging the data mixing law, our method ensures a balanced dataset
composition, enabling the model to achieve consistent generalization and comprehensive performance
across diverse tasks. Furthermore, we introduce an effective Mixture-of-Experts (MoE)-driven
scheduler into generative pre-training to flexibly allocate task-adaptive diffusion priors for each
restoration task, accounting for the distinct degradation forms and levels exhibited by different
tasks. Extensive experiments demonstrate that our method can address over 50 sub-tasks across a
broader scope of real-world scenarios and achieves favorable performance against state-of-the-art
approaches.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1924 - FoundIR-v2 - Optimizing Pre-Training Data Mixtures for Image Restoration Foundation Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Xiang, Pan, Jinshan, Dong, Jiangxin, Yang, Jian, Tang, Jinhui

