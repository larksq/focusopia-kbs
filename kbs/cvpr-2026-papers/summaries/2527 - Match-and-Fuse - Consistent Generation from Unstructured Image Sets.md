---
doc_type: short
full_text: sources/2527 - Match-and-Fuse - Consistent Generation from Unstructured Image Sets.md
---

# 2527. Match-and-Fuse: Consistent Generation from Unstructured Image Sets

**Source type:** CVPR 2026 accepted paper
**Paper title:** Match-and-Fuse: Consistent Generation from Unstructured Image Sets
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feingold_Match-and-Fuse_Consistent_Generation_from_Unstructured_Image_Sets_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feingold_Match-and-Fuse_Consistent_Generation_from_Unstructured_Image_Sets_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Match-and-Fuse - a zero-shot, training-free method for consistent controlled generation
of unstructured image sets - collections that share a common visual element, yet differ in
viewpoint, time of capture, and surrounding content. Unlike existing methods that operate on
individual images or densely sampled videos, our framework performs set-to-set generation: given a
source set and user prompts, it produces a new set that preserves cross-image consistency of shared
content. Our key idea is to model the task as a graph, where each node corresponds to an image and
each edge triggers a joint generation of image pairs. This formulation consolidates all pairwise
generations into a unified framework, enforcing local consistency while ensuring global coherence
across the entire set. This is achieved by fusing internal features across image pairs, guided by
dense input correspondences, without requiring masks or manual supervision, and by leveraging an
emergent prior in text-to-image models that encourages coherent generation when multiple views share
a single canvas. Match-and-Fuse achieves state-of-the-art consistency and visual quality, and
unlocks new capabilities for content creation from image collections.

## Key concepts

- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2527 - Match-and-Fuse - Consistent Generation from Unstructured Image Sets]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Feingold, Kate, Kaduri, Omri, Dekel, Tali

