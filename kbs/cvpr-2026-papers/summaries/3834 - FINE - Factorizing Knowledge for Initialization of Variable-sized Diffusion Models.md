---
doc_type: short
full_text: sources/3834 - FINE - Factorizing Knowledge for Initialization of Variable-sized Diffusion Models.md
---

# 3834. FINE: Factorizing Knowledge for Initialization of Variable-sized Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** FINE: Factorizing Knowledge for Initialization of Variable-sized Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_FINE_Factorizing_Knowledge_for_Initialization_of_Variable-sized_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_FINE_Factorizing_Knowledge_for_Initialization_of_Variable-sized_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

The training of diffusion models is computationally intensive, making effective pre-training
essential. However, real-world deployments often demand models of variable sizes due to diverse
memory and computational constraints, posing challenges when corresponding pre-trained versions are
unavailable.To address this, we propose FINE, a novel pre-training method whose resulting model can
flexibly factorize its knowledge into fundamental components, termed learngenes, enabling direct
initialization of models of various sizes and eliminating the need for repeated pre-training.Rather
than optimizing a conventional full-parameter model, FINE represents each layer's weights as the
product of U_ \star , \Sigma_ \star ^ (l) , and V_ \star ^\top, where U_ \star and V_ \star serve as
size-agnostic learngenes shared across layers, while \Sigma_ \star ^ (l) remains layer-specific.By
jointly training these components, FINE forms a decomposable and transferable knowledge structure
that allows efficient initialization through flexible recombination of learngenes, requiring only
light retraining of \Sigma_ \star ^ (l) on limited data.Extensive experiments demonstrate the
efficiency of FINE, achieving state-of-the-art performance in initializing variable-sized models
across diverse resource-constrained deployments. Furthermore, models initialized by FINE effectively
adapt to diverse tasks, showcasing the task-agnostic versatility of learngenes.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3834 - FINE - Factorizing Knowledge for Initialization of Variable-sized Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Yucheng, Feng, Fu, Shi, Ruixiao, Shen, Jianlu, Wang, Jing, Rui, Yong, Geng, Xin

