---
doc_type: short
full_text: sources/0718 - From Rays to Projections - Better Inputs for Feed-Forward View Synthesis.md
---

# 0718. From Rays to Projections: Better Inputs for Feed-Forward View Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Rays to Projections: Better Inputs for Feed-Forward View Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_From_Rays_to_Projections_Better_Inputs_for_Feed-Forward_View_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_From_Rays_to_Projections_Better_Inputs_for_Feed-Forward_View_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Feed-forward view synthesis models predict a novel view in a single pass with minimal 3D inductive
bias. Existing works encode cameras as Plucker ray maps, which tie predictions to the arbitrary
world coordinate gauge and make them sensitive to small camera transformations, thereby undermining
geometric consistency. In this paper, we ask what inputs best condition a model for robust and
consistent view synthesis. We propose projective conditioning, which replaces raw camera parameters
with a target-view projective cue that provides a stable 2D input. This reframes the task from a
brittle geometric regression problem in ray space to a well-conditioned target-view image-to-image
translation problem. Additionally, we introduce a masked autoencoding pretraining strategy tailored
to this cue, enabling the use of large-scale uncalibrated data for pretraining. Our method shows
improved fidelity and stronger cross-view consistency compared to ray-conditioned baselines on our
view-consistency benchmark. It also achieves state-of-the-art quality on standard novel view
synthesis benchmarks.

## Key concepts

- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0718 - From Rays to Projections - Better Inputs for Feed-Forward View Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Zirui, Jiang, Zeren, Oswald, Martin R., Song, Jie

