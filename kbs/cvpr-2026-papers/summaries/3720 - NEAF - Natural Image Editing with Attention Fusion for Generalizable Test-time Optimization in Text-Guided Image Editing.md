---
doc_type: short
full_text: sources/3720 - NEAF - Natural Image Editing with Attention Fusion for Generalizable Test-time Optimization in Text-Guided Image Editing.md
---

# 3720. NEAF: Natural Image Editing with Attention Fusion for Generalizable Test-time Optimization in Text-Guided Image Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** NEAF: Natural Image Editing with Attention Fusion for Generalizable Test-time Optimization in Text-Guided Image Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_NEAF_Natural_Image_Editing_with_Attention_Fusion_for_Generalizable_Test-time_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_NEAF_Natural_Image_Editing_with_Attention_Fusion_for_Generalizable_Test-time_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based text-to-image (T2I) models have enabled remarkable generative capabilities, yet
precise text-based image editing that preserves the original's structural and perceptual fidelity
remains non-trivial. Existing approaches either rely on retraining with large bespoke datasets,
incurring significant computational and curation costs, or adopt lightweight fine-tuning strategies
that still require optimization and often fail in fine-grained or semantically complex edits. We
propose NEAF (Natural image Editing with Attention Fusion), a novel zero-shot, universal tuning-free
framework for arbitrary T2I models, obviating the need for dataset curation or retraining. NEAF
introduces a lightweight, learnable XA-Conductor module that dynamically identifies salient
cross-attention contributions pertinent to the edit. This module optimizes a weight vector to
orchestrate an adaptive fusion of cross-attention maps derived from the source, edited, and
reconstruction branches. This triadic-feedback optimization strategy ensures the precise
instantiation of user directives while rigorously preserving the fidelity of quiescent regions.
Extensive experiments validate NEAF as a flexible and general framework that consistently surpasses
existing methods across diverse editing tasks, demonstrating particular dominance in complex,
non-rigid editing scenarios where other approaches falter.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3720 - NEAF - Natural Image Editing with Attention Fusion for Generalizable Test-time Optimization in Text-Guided Image Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Jisoo, Oh, Heeseok

