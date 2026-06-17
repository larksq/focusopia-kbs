---
doc_type: short
full_text: sources/1766 - CARE-Edit - Condition-Aware Routing of Experts for Contextual Image Editing.md
---

# 1766. CARE-Edit: Condition-Aware Routing of Experts for Contextual Image Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** CARE-Edit: Condition-Aware Routing of Experts for Contextual Image Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_CARE-Edit_Condition-Aware_Routing_of_Experts_for_Contextual_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_CARE-Edit_Condition-Aware_Routing_of_Experts_for_Contextual_Image_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Unified diffusion editors often rely on a fixed, shared backbone for diverse tasks, suffering from
task interference and poor adaptation to heterogeneous demands (e.g., local vs global, semantic vs
photometric). In particular, prevalent ControlNet and OmniControl variants combine multiple
conditioning signals (e.g., text, mask, reference) via static concatenation or additive adapters
which cannot dynamically prioritize or suppress conflicting modalities, thus resulting in artifacts
like color bleeding across mask boundaries, identity or style drift, and unpredictable behavior
under multi-condition inputs. To address this, we propose Condition-Aware Routing of Experts
(CARE-Edit) that aligns model computation with specific editing competencies. At its core, a
lightweight latent-attention router assigns encoded diffusion tokens to four specialized
experts--Text, Mask, Reference, and Base--based on multi-modal conditions and diffusion timesteps:
(i) a Mask Repaint module first refines coarse user-defined masks for precise spatial guidance; (ii)
the router applies sparse top-K selection to dynamically allocate computation to the most relevant
experts; (iii) a Latent Mixture module subsequently fuses expert outputs, coherently integrating
semantic, spatial, and stylistic information to the base images. Experiments validate CARE-Edit's
strong performance on contextual editing tasks, including erasure, replacement, text-driven edits,
and style transfer. Empirical analysis further reveals task-specific behavior of specialized
experts, showcasing the importance of dynamic, condition-aware processing to mitigate
multi-condition conflicts. The source code, models, and dataset will be publicly available.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/1766 - CARE-Edit - Condition-Aware Routing of Experts for Contextual Image Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yucheng, Wang, Zedong, Wu, Yuetong, Ma, Yue, Xu, Dan

