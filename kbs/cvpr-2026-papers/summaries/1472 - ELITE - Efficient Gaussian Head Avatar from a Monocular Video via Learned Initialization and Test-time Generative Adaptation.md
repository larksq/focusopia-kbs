---
doc_type: short
full_text: sources/1472 - ELITE - Efficient Gaussian Head Avatar from a Monocular Video via Learned Initialization and Test-time Generative Adaptation.md
---

# 1472. ELITE: Efficient Gaussian Head Avatar from a Monocular Video via Learned Initialization and Test-time Generative Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ELITE: Efficient Gaussian Head Avatar from a Monocular Video via Learned Initialization and Test-time Generative Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Youwang_ELITE_Efficient_Gaussian_Head_Avatar_from_a_Monocular_Video_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Youwang_ELITE_Efficient_Gaussian_Head_Avatar_from_a_Monocular_Video_via_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce ELITE, an Efficient Gaussian head avatar synthesis from a monocular video via Learned
Initialization and TEst-time generative adaptation. Prior works rely either on a 3D data prior or a
2D generative prior to compensate for missing visual cues in monocular videos. However, 3D data
prior methods often struggle to generalize in-the-wild, while 2D generative prior methods are
computationally heavy and prone to identity hallucination. We identify a complementary synergy
between these two priors and design an efficient system that achieves high-fidelity animatable
avatar synthesis with strong in-the-wild generalization. Specifically, we introduce a feed-forward
Mesh2Gaussian Prior Model (MGPM) that enables fast initialization of a Gaussian avatar. To further
bridge the domain gap at test time, we design a test-time generative adaptation stage, leveraging
both real and synthetic images as supervision. Unlike previous full diffusion denoising strategies
that are slow and hallucination-prone, we propose a rendering-guided single-step diffusion enhancer
that restores missing visual details, grounded on Gaussian avatar renderings. Our experiments
demonstrate that ELITE produces visually superior avatars to prior works, even for challenging
expressions, while achieving 60x faster synthesis than the 2D generative prior method.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/avatar-generation|Avatar Generation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/1472 - ELITE - Efficient Gaussian Head Avatar from a Monocular Video via Learned Initialization and Test-time Generative Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Youwang, Kim, Hyoseok, Lee, Subin, Park, Pons-Moll, Gerard, Oh, Tae-Hyun

