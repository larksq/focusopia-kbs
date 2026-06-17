---
doc_type: short
full_text: sources/3408 - Convexity-Aware Noise Calibration - A Self-Supervised Framework for Noise-Level-Unknown Image Denoising.md
---

# 3408. Convexity-Aware Noise Calibration: A Self-Supervised Framework for Noise-Level-Unknown Image Denoising

**Source type:** CVPR 2026 accepted paper
**Paper title:** Convexity-Aware Noise Calibration: A Self-Supervised Framework for Noise-Level-Unknown Image Denoising
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Convexity-Aware_Noise_Calibration_A_Self-Supervised_Framework_for_Noise-Level-Unknown_Image_Denoising_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Convexity-Aware_Noise_Calibration_A_Self-Supervised_Framework_for_Noise-Level-Unknown_Image_Denoising_CVPR_2026_paper.pdf

## Abstract-backed summary

Image denoising is a fundamental task in computer vision aimed at recovering clean images from
noise-corrupted observations. While supervised deep learning methods achieve remarkable performance
when trained on paired data with known noise levels, their real-world applicability is limited as
noise characteristics are often unknown. Existing unsupervised techniques, such as blind-spot
networks or methods based on statistical estimation, either compromise performance due to
information loss or suffer from inaccuracies in noise level estimation. To address these challenges,
we propose a novel two-stage self-supervised denoising framework that first accurately estimates the
noise level directly from noisy images, without requiring clean references or prior noise knowledge.
Building upon theoretical insights from Noisier2Noise, we rigorously derive a relationship between
the noise level and the variance of the denoised image, enabling robust estimation via a deep
learning model and a ternary search strategy. The estimated noise level is then used to synthesize
training pairs for supervised denoising. Experiments demonstrate that our method outperforms
existing unsupervised approaches and traditional noise estimation techniques, achieving performance
competitive with--and in some cases surpassing--supervised methods trained with known noise levels.
The proposed framework effectively overcomes the training data pair limitations of supervised
approaches for unknown additive white Gaussian noise. Our code is available at
https://github.com/zhanzhanblue/CANC.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/3408 - Convexity-Aware Noise Calibration - A Self-Supervised Framework for Noise-Level-Unknown Image Denoising]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zhan, Wang, Leiquan, Wu, Chunlei, Meng, Yu

