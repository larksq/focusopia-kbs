---
doc_type: short
full_text: sources/1235 - Where, What, Why - Toward Explainable 3D-GS Watermarking.md
---

# 1235. Where, What, Why: Toward Explainable 3D-GS Watermarking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Where, What, Why: Toward Explainable 3D-GS Watermarking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Where_What_Why_Toward_Explainable_3D-GS_Watermarking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Where_What_Why_Toward_Explainable_3D-GS_Watermarking_CVPR_2026_paper.pdf

## Abstract-backed summary

As 3D Gaussian Splatting becomes the de facto representation for interactive 3D assets, robust yet
imperceptible watermarking is critical. We present a representation-native framework that separates
where to write from how to preserve quality. A Trio-Experts module operates directly on Gaussian
primitives to derive priors for carrier selection, while a Safety and Budget Aware Gate (SBAG)
allocates Gaussians to watermark carriers--optimized for bit resilience under perturbation and
bitrate budgets--and to visual compensators that are insulated from watermark loss. To maintain
fidelity, we introduce a channel-wise group mask that controls gradient propagation for carriers and
compensators, thereby limiting Gaussian parameter updates, repairing local artifacts, and preserving
high-frequency details without increasing runtime. Our design yields view-consistent watermark
persistence and strong robustness against common image distortions such as compression and noise,
while achieving a favorable robustness-quality trade-off compared with prior methods. In addition,
the decoupled finetuning provides per-Gaussian attributions that reveal where the message is carried
and why those carriers are selected, enabling auditable explainability. Compared with
state-of-the-art methods, our approach achieves a PSNR improvement of +0.83 dB and a bit-accuracy
gain of +1.24%.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/watermarking|Watermarking]]

## Source note

- [[sources/1235 - Where, What, Why - Toward Explainable 3D-GS Watermarking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Mingshu, Li, Jiajun, Yoshie, Osamu, Ieiri, Yuya, Li, Yixuan

