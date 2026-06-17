---
doc_type: short
full_text: sources/1349 - 3D Space as a Scratchpad for Editable Text-to-Image Generation.md
---

# 1349. 3D Space as a Scratchpad for Editable Text-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** 3D Space as a Scratchpad for Editable Text-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Saha_3D_Space_as_a_Scratchpad_for_Editable_Text-to-Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Saha_3D_Space_as_a_Scratchpad_for_Editable_Text-to-Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent progress in large language models (LLMs) has shown that reasoning improves when intermediate
thoughts are externalized into explicit workspaces, such as chain-of-thought traces or
tool-augmented reasoning. Yet, visual language models (VLMs) lack an analogous mechanism for spatial
reasoning, limiting their ability to generate images that accurately reflect geometric relations,
object identities, and compositional intent. We introduce the concept of a spatial scratchpad -- a
3D reasoning substrate that bridges linguistic intent and image synthesis. Given a text prompt, our
framework parses subjects and background elements, instantiates them as editable 3D meshes, and
employs agentic scene planning for placement, orientation, and viewpoint selection. The resulting 3D
arrangement is rendered back into the image domain with identity-preserving cues, enabling the VLM
to generate spatially consistent and visually coherent outputs. Unlike prior 2D layout-based
methods, our approach supports intuitive 3D edits that propagate reliably into final images.
Empirically, it achieves a 32% improvement in text alignment on GenAI-Bench, demonstrating the
benefit of explicit 3D reasoning for precise, controllable image generation. Our results highlight a
new paradigm for vision-language models that deliberate not only in language, but also in space.
Code and visualizations at https://oindrilasaha.github.io/3DScratchpad/

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1349 - 3D Space as a Scratchpad for Editable Text-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Saha, Oindrila, Krs, Vojtech, Mech, Radomir, Maji, Subhransu, Gadelha, Matheus, Blackburn-Matzen, Kevin

