---
doc_type: short
full_text: sources/1815 - Guiding Token-Sparse Diffusion Models.md
---

# 1815. Guiding Token-Sparse Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Guiding Token-Sparse Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Krause_Guiding_Token-Sparse_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Krause_Guiding_Token-Sparse_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models deliver high quality in image synthesis but remain expensive during training and
inference. Recent works have leveraged the inherent redundancy in visual content to make training
more affordable by training only on a subset of visual information. While these methods were
successful in providing cheaper and more effective training, sparsely trained diffusion models
struggle in inference. This is due to their lacking response to Classifier-free Guidance (CFG)
leading to underwhelming performance during inference. To overcome this, we propose Sparse Guidance
(SG). Instead of using conditional dropout as a signal to guide diffusion models, SG uses
token-level sparsity. As a result, SG preserves the high-variance of the conditional prediction
better, achieving good quality and high variance outputs. Leveraging token-level sparsity at
inference, SG improves fidelity at lower compute, achieving 1.58 FID on the commonly used
ImageNet-256 benchmark with 25% fewer FLOPs, and yields up to 58% FLOP savings at matched baseline
quality. To demonstrate the effectiveness of Sparse Guidance, we train a 2.5B text-to-image
diffusion model using training time sparsity and leverage SG during inference. SG achieves
improvements in composition and human preference score while increasing throughput at the same time.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1815 - Guiding Token-Sparse Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Krause, Felix, Baumann, Stefan Andreas, Schusterbauer, Johannes, Grebenkova, Olga, Gui, Ming, Hu, Vincent Tao, Ommer, Björn

