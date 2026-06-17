---
doc_type: short
full_text: sources/1001 - B$^3$-Seg - Camera-Free, Training-Free 3DGS Segmentation via Analytic EIG and Beta-Bernoulli Bayesian Updates.md
---

# 1001. B$^3$-Seg: Camera-Free, Training-Free 3DGS Segmentation via Analytic EIG and Beta-Bernoulli Bayesian Updates

**Source type:** CVPR 2026 accepted paper
**Paper title:** B$^3$-Seg: Camera-Free, Training-Free 3DGS Segmentation via Analytic EIG and Beta-Bernoulli Bayesian Updates
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kamata_B3-Seg_Camera-Free_Training-Free_3DGS_Segmentation_via_Analytic_EIG_and_Beta-Bernoulli_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kamata_B3-Seg_Camera-Free_Training-Free_3DGS_Segmentation_via_Analytic_EIG_and_Beta-Bernoulli_CVPR_2026_paper.pdf

## Abstract-backed summary

Interactive 3D Gaussian Splatting (3DGS) segmentation is essential for real-time editing of
pre-reconstructed assets in film and game production.However, existing methods rely on predefined
camera viewpoints, ground-truth labels, or costly retraining, making them impractical for
low-latency use.We propose B^3-Seg (Beta--Bernoulli Bayesian Segmentation for 3DGS), a fast and
theoretically grounded method for open-vocabulary 3DGS segmentation under camera-free and
training-free conditions.Our approach reformulates segmentation as sequential Beta-Bernoulli
Bayesian updates and actively selects the next view via analytic Expected Information Gain
(EIG).This Bayesian formulation guarantees the adaptive monotonicity and submodularity of EIG, which
produces a greedy (1-1/e) approximation to the optimal view sampling policy.Experiments on multiple
datasets show that B^3-Seg achieves competitive results to high-cost supervised methods while
operating end-to-end segmentation within a few seconds.The results demonstrate that B^3-Seg enables
practical, interactive 3DGS segmentation with provable information efficiency.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1001 - B$^3$-Seg - Camera-Free, Training-Free 3DGS Segmentation via Analytic EIG and Beta-Bernoulli Bayesian Updates]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kamata, Hiromichi, Munro, Samuel Arthur, Homma, Fuminori

