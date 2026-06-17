---
doc_type: short
full_text: sources/2005 - Curvature-Aware Zeroth-Order Optimization for Memory-Efficient Test-Time Adaptation.md
---

# 2005. Curvature-Aware Zeroth-Order Optimization for Memory-Efficient Test-Time Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Curvature-Aware Zeroth-Order Optimization for Memory-Efficient Test-Time Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Curvature-Aware_Zeroth-Order_Optimization_for_Memory-Efficient_Test-Time_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Curvature-Aware_Zeroth-Order_Optimization_for_Memory-Efficient_Test-Time_Adaptation_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-time adaptation (TTA) aims to enhance the cross-domain performance of pre-trained models by
adapting to unlabeled test data.While most existing TTA methods rely on backpropagation (BP) for
finetuning, BP-free methods such as zeroth-order (ZO) methods are more desired in practical
on-device scenarios. ZO methods rely only on forward computation, which can largely reduce the
complexity and memory overhead of on-device deployment.However, ZO methods suffer from much higher
variance compared with first-order methods in estimating the gradient.To address this, we propose an
improved ZO method to substantially boost the performance of ZO optimization based TTA.First, we
provide an observation to reveal the persistent low-rank Hessian structure of the loss during the
adaptation process. Based on this insight, we then propose a loss-landscape curvature-aware
zeroth-order (CAZO) method, which leverages a sliding-average estimation of the diagonal Hessian to
construct a covariance matrix for anisotropic perturbation sampling. CAZO operates by freezing
pretrained weights and optimizing minimal adapter parameters via forward-only passes based gradient
estimation, which can substantially reduce the memory overhead compared to BP-based methods.
Extensive experiments demonstrate that CAZO significantly outperforms existing TTA methods,
achieving state-of-the-art performance while maintaining an excellent balance between accuracy and
memory efficiency. Code is available at https://github.com/Hollyming/CAZO.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/2005 - Curvature-Aware Zeroth-Order Optimization for Memory-Efficient Test-Time Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Junming, Yin, Shuyu, Liu, Peilin, Ying, Rendong, Wen, Fei

