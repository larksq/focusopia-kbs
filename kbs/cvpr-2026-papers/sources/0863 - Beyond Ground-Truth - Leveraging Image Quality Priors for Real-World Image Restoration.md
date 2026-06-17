---
doc_type: source
venue: CVPR 2026
paper_index: 863
---

# 0863. Beyond Ground-Truth: Leveraging Image Quality Priors for Real-World Image Restoration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_Beyond_Ground-Truth_Leveraging_Image_Quality_Priors_for_Real-World_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_Beyond_Ground-Truth_Leveraging_Image_Quality_Priors_for_Real-World_Image_Restoration_CVPR_2026_paper.pdf
- Authors: Xiao, Fengyang, Hu, Peng, Xu, Lei, Guo, XingE, Qin, Guanyi, Shen, Yuqi, Fang, Chengyu, Zhang, Rihan, He, Chunming, Farsiu, Sina
- Local PDF: not downloaded

## Linked summary

- [[summaries/0863 - Beyond Ground-Truth - Leveraging Image Quality Priors for Real-World Image Restoration]]

## Concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/image-restoration|Image Restoration]]

## Abstract

Real-world image restoration aims to restore high-quality (HQ) images from degraded low-quality (LQ)
inputs captured under uncontrolled conditions. Existing methods typically depend on ground-truth
(GT) supervision, assuming that GT provides perfect reference quality. However, GT can still contain
images with inconsistent perceptual fidelity, causing models to converge to the average quality
level of the training data rather than achieving the highest perceptual quality attainable. To
address these problems, we propose a novel framework, termed IQPIR, that introduces an Image Quality
Prior (IQP)--extracted from pre-trained No-Reference Image Quality Assessment (NR-IQA) models--to
guide the restoration process toward perceptually optimal outputs explicitly. Our approach
synergistically integrates IQP with a learned codebook prior through three key mechanisms:(1) a
quality-conditioned Transformer, where NR-IQA-derived scores serve as conditioning signals to steer
the predicted representation toward maximal perceptual quality. This design provides a plug-and-play
enhancement compatible with existing restoration architectures without structural modification;
and(2) a dual-branch codebook structure, which disentangles common and HQ-specific features,
ensuring a comprehensive representation of both generic structural information and quality-sensitive
attributes; and (3) a discrete representation-based quality optimization strategy, which mitigates
over-optimization effects commonly observed in continuous latent spaces. Extensive experiments on
real-world image restoration demonstrate that our method not only surpasses cutting-edge methods but
also serves as a generalizable quality-guided enhancement strategy for existing methods. The code is
available at https://github.com/fengyang1399-pixel/IQPIR.

