---
doc_type: short
full_text: sources/0423 - FARMER - Flow AutoRegressive Transformer over Pixels.md
---

# 0423. FARMER: Flow AutoRegressive Transformer over Pixels

**Source type:** CVPR 2026 accepted paper
**Paper title:** FARMER: Flow AutoRegressive Transformer over Pixels
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_FARMER_Flow_AutoRegressive_Transformer_over_Pixels_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_FARMER_Flow_AutoRegressive_Transformer_over_Pixels_CVPR_2026_paper.pdf

## Abstract-backed summary

Directly modeling the explicit likelihood of the raw data distribution is a key topic in the machine
learning area, which achieves the scaling success in Large Language Models by autoregressive
modeling. However, continuous AR modeling over visual pixel data suffers from extremely long
sequences and high-dimensional spaces. In this paper, we present FARMER, a novel end-to-end
generative framework that unifies Normalizing Flows (NFs) and Autoregressive (AR) models for
tractable likelihood estimation and high-quality image synthesis directly from raw pixels. FARMER
employs an invertible autoregressive flow to transform images into latent sequences, whose
distribution is implicitly modeled by an autoregressive model. To address the redundancy and
complexity in pixel-level modeling, we propose a self-supervised dimension reduction scheme that
partitions NF latent channels into informative and redundant groups, enabling more effective and
efficient AR modeling. Furthermore, we design a one-step distillation scheme to significantly
accelerate inference speed and introduce a resampling-based classifier-free guidance algorithm to
boost image generation quality. Extensive experiments demonstrate that FARMER achieves competitive
performance compared to existing pixel-based generative models while providing exact likelihoods and
scalable training.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/0423 - FARMER - Flow AutoRegressive Transformer over Pixels]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Guangting, Zhao, Qinyu, Yang, Tao, Xiao, Fei, Lin, Zhijie, Wu, Jie, Deng, Jiajun, Zhang, Yanyong, Zhu, Rui

