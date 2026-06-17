---
doc_type: short
full_text: sources/2523 - Relightable Holoported Characters - Capturing and Relighting Dynamic Human Performance from Sparse Views.md
---

# 2523. Relightable Holoported Characters: Capturing and Relighting Dynamic Human Performance from Sparse Views

**Source type:** CVPR 2026 accepted paper
**Paper title:** Relightable Holoported Characters: Capturing and Relighting Dynamic Human Performance from Sparse Views
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Singh_Relightable_Holoported_Characters_Capturing_and_Relighting_Dynamic_Human_Performance_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Singh_Relightable_Holoported_Characters_Capturing_and_Relighting_Dynamic_Human_Performance_from_CVPR_2026_paper.pdf

## Abstract-backed summary

We present _Relightable Holoported Characters_ (RHC), a novel person-specific method for free-view
rendering and relighting of full-body and highly dynamic humans solely observed from sparse-view RGB
videos at inference. In contrast to classical one-light-at-a-time (OLAT)-based human relighting, our
transformer-based RelightNet predicts relit appearance within a single network pass, avoiding costly
OLAT-basis capture and generation. For training such a model, we introduce a new capture strategy
and dataset recorded in a multi-view lightstage, where we alternate frames lit by random environment
maps with uniformly lit tracking frames, simultaneously enabling accurate motion tracking and
diverse illumination as well as dynamics coverage. Inspired by the rendering equation, we derive
physics-informed features that encode geometry, albedo, shading, and the virtual camera view from a
coarse human mesh proxy and the input views. Our RelightNet then takes these features as input and
cross-attends them with a novel lighting condition, and regresses the relit appearance in the form
of texel-aligned 3D Gaussian splats attached to the coarse mesh proxy. Consequently, our RelightNet
implicitly learns to efficiently compute the rendering equation for novel lighting conditions within
a single feed-forward pass. Experiments demonstrate our method's superior visual fidelity and
lighting reproduction compared to state-of-the-art approaches.

## Key concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2523 - Relightable Holoported Characters - Capturing and Relighting Dynamic Human Performance from Sparse Views]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Singh, Kunwar Maheep, Chen, Jianchun, Golyanik, Vladislav, Garbin, Stephan J., Beeler, Thabo, Dabral, Rishabh, Habermann, Marc, Theobalt, Christian

