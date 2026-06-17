---
doc_type: short
full_text: sources/3620 - PortraitDirector - A Hierarchical Disentanglement Framework for Controllable and Real-time Facial Reenactment.md
---

# 3620. PortraitDirector: A Hierarchical Disentanglement Framework for Controllable and Real-time Facial Reenactment

**Source type:** CVPR 2026 accepted paper
**Paper title:** PortraitDirector: A Hierarchical Disentanglement Framework for Controllable and Real-time Facial Reenactment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ji_PortraitDirector_A_Hierarchical_Disentanglement_Framework_for_Controllable_and_Real-time_Facial_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ji_PortraitDirector_A_Hierarchical_Disentanglement_Framework_for_Controllable_and_Real-time_Facial_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing facial reenactment methods struggle with a trade-off between expressiveness and
fine-grained controllability. Holistic facial reenactment models often sacrifice granular control
for expressiveness, while methods designed for control may struggle with fidelity and robust
disentanglement. Instead of treating facial motion as a monolithic signal, we explore an alternative
compositional perspective. In this paper, we introduce PortraitDirector, a novel framework that
formulates face reenactment as a hierarchical composition task, achieving high-fidelity and
controllable results. We employ a Hierarchical Motion Disentanglement and Composition strategy,
deconstructing facial motion into a Spatial Layer for physical movements and a Semantic Layer for
emotional content. The Spatial Layer comprises: (i) global head pose, managed via a dedicated
representation and injection pathway; (ii) spatially separated local facial expressions, distilled
from cropped facial regions and purged of emotional cues via Emotion-Filtering Module leveraging an
information bottleneck. The Semantic Layer contains a derived global emotion. The disentangled
components are then recomposed into an expressive motion latent. Furthermore, we engineer the
framework for real-time performance through a suite of optimizations, including diffusion
distillation, causal attention and VAE acceleration. PortraitDirector achieves streaming,
high-fidelity, controllable 512 x 512 face reenactment at 20 FPS with a end-to-end 800 ms latency on
a single 5090 GPU.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/human-avatars|Human Avatars]]

## Source note

- [[sources/3620 - PortraitDirector - A Hierarchical Disentanglement Framework for Controllable and Real-time Facial Reenactment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ji, Chaonan, Qi, Jinwei, Xu, Sheng, Zhang, Peng, Zhang, Bang

