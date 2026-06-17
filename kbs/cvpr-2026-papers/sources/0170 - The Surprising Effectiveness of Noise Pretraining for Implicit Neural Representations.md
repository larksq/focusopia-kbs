---
doc_type: source
venue: CVPR 2026
paper_index: 170
---

# 0170. The Surprising Effectiveness of Noise Pretraining for Implicit Neural Representations

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Vyas_The_Surprising_Effectiveness_of_Noise_Pretraining_for_Implicit_Neural_Representations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Vyas_The_Surprising_Effectiveness_of_Noise_Pretraining_for_Implicit_Neural_Representations_CVPR_2026_paper.pdf
- Authors: Vyas, Kushal, Kayabasi, Alper, Kim, Daniel, Saragadam, Vishwanath, Veeraraghavan, Ashok, Balakrishnan, Guha
- Local PDF: not downloaded

## Linked summary

- [[summaries/0170 - The Surprising Effectiveness of Noise Pretraining for Implicit Neural Representations]]

## Concepts

- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

The approximation and convergence properties of implicit neural representations (INRs) are known to
be highly sensitive to parameter initialization strategies. While several data-driven initialization
methods demonstrate significant improvements over standard random sampling, the reasons for their
success -- specifically, whether they encode classical statistical signal priors or more complex
features -- remain poorly understood. In this study, we explore this phenomenon through a series of
experimental analyses leveraging noise pretraining. We pretrain INRs on diverse noise classes (e.g.,
Gaussian, Dead Leaves, Spectral) and measure their ability to both fit unseen signals and encode
priors for an inverse imaging task (denoising). Our analyses on image and video data reveal a
surprising finding: simply pretraining on unstructured noise (Uniform, Gaussian) dramatically
improves signal fitting capacity compared to all other baselines. However, unstructured noise also
yields poor deep image priors for denoising. In contrast, we also find that noise with the classic
1/|f^\alpha| spectral structure of natural images achieves an excellent balance of signal fitting
and inverse imaging capabilities, performing on par with the best data-driven initialization
methods. This finding enables more efficient INR training in applications lacking sufficient prior
domain-specific data.

