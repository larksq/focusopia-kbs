---
doc_type: short
full_text: sources/1152 - OneHOI - Unifying Human-Object Interaction Generation and Editing.md
---

# 1152. OneHOI: Unifying Human-Object Interaction Generation and Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** OneHOI: Unifying Human-Object Interaction Generation and Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hoe_OneHOI_Unifying_Human-Object_Interaction_Generation_and_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hoe_OneHOI_Unifying_Human-Object_Interaction_Generation_and_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Human-Object Interaction (HOI) modelling captures how humans act upon and relate to objects,
typically expressed as <person, action, object> triplets. Existing approaches split into two
disjoint families: HOI generation synthesises scenes from structured triplets and layout, but fails
to integrate mixed conditions like HOI and object-only entities; and HOI editing modifies
interactions via text, yet struggles to decouple pose from physical contact and scale to multiple
interactions. We introduce OneHOI, a unified diffusion transformer framework that consolidates HOI
generation and editing into a single conditional denoising process driven by shared structured
interaction representations. At its core, the Relational Diffusion Transformer (R-DiT) models
verb-mediated relations through role- and instance-aware HOI tokens, layout-based spatial Action
Grounding, a Structured HOI Attention to enforce interaction topology, and HOI RoPE to disentangle
multi-HOI scenes. Trained jointly with modality dropout on our HOI-Edit-44K, along with HOI and
object-centric datasets, OneHOI supports layout-guided, layout-free, arbitrary-mask, and
mixed-condition control, achieving state-of-the-art results across both HOI generation and editing.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1152 - OneHOI - Unifying Human-Object Interaction Generation and Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hoe, Jiun Tian, Hu, Weipeng, Jiang, Xudong, Tan, Yap-Peng, Chan, Chee Seng

