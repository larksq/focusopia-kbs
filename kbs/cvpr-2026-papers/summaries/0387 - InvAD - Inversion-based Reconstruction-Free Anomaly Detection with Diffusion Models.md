---
doc_type: short
full_text: sources/0387 - InvAD - Inversion-based Reconstruction-Free Anomaly Detection with Diffusion Models.md
---

# 0387. InvAD: Inversion-based Reconstruction-Free Anomaly Detection with Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** InvAD: Inversion-based Reconstruction-Free Anomaly Detection with Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sakai_InvAD_Inversion-based_Reconstruction-Free_Anomaly_Detection_with_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sakai_InvAD_Inversion-based_Reconstruction-Free_Anomaly_Detection_with_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the remarkable success, recent reconstruction-based anomaly detection (AD) methods via
diffusion modeling still involve fine-grained noise-strength tuning and computationally expensive
multi-step denoising, leading to a fundamental tension between fidelity and efficiency. In this
paper, we propose InvAD, a novel inversion-based anomaly detection approach for detection via
noising in latent space, which circumvents explicit reconstruction. Importantly, we contend that the
limitations of prior reconstruction-based methods originate from the prevailing "detection via
denoising in RGB space" paradigm. To address this, we model AD under a reconstruction-free
formulation that directly infers the final latent variable corresponding to the input image via DDIM
inversion and then measures the deviation based on the known prior distribution for anomaly scoring.
Specifically, when approximating the original probability flow ODE using the Euler method, we use
only a few inversion steps to noise the clean image and improve inference efficiency. As the added
noise is adaptively derived from the learned diffusion model, the original features of the clean
test image can still be leveraged to yield high detection accuracy. We perform extensive experiments
and detailed analysis across four widely used AD benchmarks under the unsupervised unified setting
to demonstrate the effectiveness of our model, achieving state-of-the-art AD performance and about a
twofold inference-time speedup without diffusion distillation.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/0387 - InvAD - Inversion-based Reconstruction-Free Anomaly Detection with Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sakai, Shunsuke, He, Xiangteng, Gu, Chunzhi, Sigal, Leonid, Hasegawa, Tatsuhito

