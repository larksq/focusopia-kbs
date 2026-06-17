---
doc_type: short
full_text: sources/1458 - InstructMix2Mix - Consistent Sparse-View Editing Through Multi-View Model Personalization.md
---

# 1458. InstructMix2Mix: Consistent Sparse-View Editing Through Multi-View Model Personalization

**Source type:** CVPR 2026 accepted paper
**Paper title:** InstructMix2Mix: Consistent Sparse-View Editing Through Multi-View Model Personalization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gilo_InstructMix2Mix_Consistent_Sparse-View_Editing_Through_Multi-View_Model_Personalization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gilo_InstructMix2Mix_Consistent_Sparse-View_Editing_Through_Multi-View_Model_Personalization_CVPR_2026_paper.pdf

## Abstract-backed summary

We address the task of multi-view image editing from sparse input views, where the inputs can be
seen as a mix of images capturing the scene from different viewpoints. The goal is to modify the
scene according to a textual instruction while preserving consistency across all views. Existing
methods, based on per-scene neural fields or temporal attention mechanisms, struggle in this
setting, often producing artifacts and incoherent edits. We propose InstructMix2Mix (I-Mix2Mix), a
framework that distills the editing capabilities of a 2D diffusion model into a pretrained
multi-view diffusion model, leveraging its data-driven 3D prior for cross-view consistency. A key
contribution is replacing the conventional neural field consolidator in Score Distillation Sampling
(SDS) with a multi-view diffusion student, which requires novel adaptations: incremental student
updates across timesteps, a specialized teacher noise scheduler to prevent degeneration, and an
attention modification that enhances cross-view coherence without additional cost. Experiments
demonstrate that I-Mix2Mix significantly improves multi-view consistency while maintaining high
per-frame edit quality.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/1458 - InstructMix2Mix - Consistent Sparse-View Editing Through Multi-View Model Personalization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gilo, Daniel, Litany, Or

