---
doc_type: short
full_text: sources/3001 - Towards Realistic and Consistent Orbital Video Generation via 3D Foundation Priors.md
---

# 3001. Towards Realistic and Consistent Orbital Video Generation via 3D Foundation Priors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Realistic and Consistent Orbital Video Generation via 3D Foundation Priors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Towards_Realistic_and_Consistent_Orbital_Video_Generation_via_3D_Foundation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Towards_Realistic_and_Consistent_Orbital_Video_Generation_via_3D_Foundation_CVPR_2026_paper.pdf

## Abstract-backed summary

We present a novel method for generating geometrically realistic and consistent orbital videos from
a single image of an object. Existing video generation works mostly rely on pixel-wise attention to
enforce view consistency across frames. However, such mechanism does not impose sufficient
constraints for long-range extrapolation, e.g. rear-view synthesis, in which pixel correspondences
to the input image are limited. Consequently, these works often fail to produce results with a
plausible and coherent structure. To tackle this issue, we propose to leverage rich shape priors
from a 3D foundational generative model as an auxiliary constraint, motivated by its capability of
modeling realistic object shape distributions learned from large 3D asset corpora. Specifically, we
prompt the video generation with two scales of latent features encoded by the 3D foundation model:
(i) a denoised global latent vector as an overall structural guidance, and (ii) a set of latent
images projected from volumetric features to provide view-dependent and fine-grained geometry
details. In contrast to commonly used 2.5D representations such as depth or normal maps, these
compact features can model complete object shapes, and help to improve inference efficiency by
avoiding explicit mesh extraction. To achieve effective shape conditioning, we introduce a
multi-scale 3D adapter to inject feature tokens to the base video model via cross-attention, which
retains its capabilities from general video pretraining and enables a simple and model-agonistic
fine-tuning process. Extensive experiments on multiple benchmarks show that our method achieves
superior visual quality, shape realism and multi-view consistency compared to state-of-the-art
methods, and robustly generalizes to complex camera trajectories and in-the-wild images.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3001 - Towards Realistic and Consistent Orbital Video Generation via 3D Foundation Priors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Rong, Zha, Ruyi, Cheng, Ziang, Yang, Jiayu, Purkait, Pulak, Li, Hongdong

