---
doc_type: short
full_text: sources/1258 - Next-Scale Prediction - A Self-Supervised Approach for Real-World Image Denoising.md
---

# 1258. Next-Scale Prediction: A Self-Supervised Approach for Real-World Image Denoising

**Source type:** CVPR 2026 accepted paper
**Paper title:** Next-Scale Prediction: A Self-Supervised Approach for Real-World Image Denoising
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shan_Next-Scale_Prediction_A_Self-Supervised_Approach_for_Real-World_Image_Denoising_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shan_Next-Scale_Prediction_A_Self-Supervised_Approach_for_Real-World_Image_Denoising_CVPR_2026_paper.pdf

## Abstract-backed summary

Self-supervised real-world image denoising remains a fundamental challenge, arising from the
antagonistic trade-off between decorrelating spatially structured noise and preserving
high-frequency details. Existing blind-spot network (BSN) methods rely on pixel-shuffle downsampling
(PD) to decorrelate noise, but aggressive downsampling fragments fine structures, while milder
downsampling fails to remove correlated noise. To address this, we introduce Next-Scale Prediction
(NSP), a novel self-supervised paradigm that decouples noise decorrelation from detail preservation.
NSP constructs cross-scale training pairs, where BSN takes low-resolution, fully decorrelated
sub-images as input to predict high-resolution targets that retain fine details. As a by-product,
NSP naturally supports super-resolution of noisy images without retraining or modification.
Extensive experiments demonstrate that NSP achieves state-of-the-art self-supervised denoising
performance on real-world benchmarks, significantly alleviating the long-standing conflict between
noise decorrelation and detail preservation. The code is available at
https://github.com/XLearning-SCU/2026-CVPR-NSP.

## Key concepts

- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/1258 - Next-Scale Prediction - A Self-Supervised Approach for Real-World Image Denoising]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shan, Yiwen, Zhao, Haiyu, Hu, Peng, Peng, Xi, Gou, Yuanbiao

