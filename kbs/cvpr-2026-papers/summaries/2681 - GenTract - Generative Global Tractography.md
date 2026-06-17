---
doc_type: short
full_text: sources/2681 - GenTract - Generative Global Tractography.md
---

# 2681. GenTract: Generative Global Tractography

**Source type:** CVPR 2026 accepted paper
**Paper title:** GenTract: Generative Global Tractography
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sargood_GenTract_Generative_Global_Tractography_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sargood_GenTract_Generative_Global_Tractography_CVPR_2026_paper.pdf

## Abstract-backed summary

Tractography is the process of inferring the trajectories of white-matter pathways in the brain from
diffusion magnetic resonance imaging (dMRI). Local tractography methods, which construct streamlines
by following local fiber orientation estimates stepwise through an image, are prone to error
accumulation and high false positive rates, particularly on noisy or low-resolution data. In
contrast, global methods, which attempt to optimize a collection of streamlines to maximize
compatibility with underlying fiber orientation estimates, are computationally expensive. To address
these challenges, we introduce GenTract, the first generative model for global tractography. We
frame tractography as a generative task, learning a direct mapping from dMRI to complete,
anatomically plausible streamlines. We compare both diffusion-based and flow matching paradigms and
evaluate GenTract's performance against state-of-the-art baselines. Notably, GenTract achieves
precision 1.8x and 2.1x higher than the next-best methods, DDTracking and TractOracle, respectively.
This advantage becomes even more pronounced in challenging low-resolution and noisy settings, where
it outperforms the closest competitor by a factor of 3.5. By producing tractograms with high
precision on research-grade data while also maintaining reliability on imperfect, lower-resolution
data, GenTract represents a promising solution for global tractography.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]

## Source note

- [[sources/2681 - GenTract - Generative Global Tractography]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sargood, Alec, Puglisi, Lemuel, Thompson, Elinor, Musolesi, Mirco, Alexander, Daniel C.

