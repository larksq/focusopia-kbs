---
doc_type: short
full_text: sources/3377 - SketchDeco - Training-Free Latent Composition for Precise Sketch Colourisation.md
---

# 3377. SketchDeco: Training-Free Latent Composition for Precise Sketch Colourisation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SketchDeco: Training-Free Latent Composition for Precise Sketch Colourisation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Utintu_SketchDeco_Training-Free_Latent_Composition_for_Precise_Sketch_Colourisation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Utintu_SketchDeco_Training-Free_Latent_Composition_for_Precise_Sketch_Colourisation_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce SketchDeco, a training-free approach to sketch colourisation that bridges the gap
between professional design needs and intuitive, region-based control. Our method empowers artists
to use simple masks and colour palettes for precise spatial and chromatic specification, avoiding
both the tediousness of manual assignment and the ambiguity of text-based prompts. We reformulate
this task as a novel, training-free composition problem. Our core technical contribution is a guided
latent-space blending process: we first leverage diffusion inversion to precisely "paint"
user-defined colours into specified regions, and then use a custom self-attention mechanism to
harmoniously blend these local edits with a globally consistent base image. This ensures both local
colour fidelity and global harmony without requiring any model fine-tuning. Our system produces
high-quality results in 15--20 inference steps on consumer GPUs, making professional-quality,
controllable colourisation accessible.

## Key concepts

- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]

## Source note

- [[sources/3377 - SketchDeco - Training-Free Latent Composition for Precise Sketch Colourisation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Utintu, Chaitat, Song, Yi-Zhe

