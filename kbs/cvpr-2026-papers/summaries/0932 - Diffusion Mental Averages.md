---
doc_type: short
full_text: sources/0932 - Diffusion Mental Averages.md
---

# 0932. Diffusion Mental Averages

**Source type:** CVPR 2026 accepted paper
**Paper title:** Diffusion Mental Averages
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Thawatdamrongkit_Diffusion_Mental_Averages_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Thawatdamrongkit_Diffusion_Mental_Averages_CVPR_2026_paper.pdf

## Abstract-backed summary

Can a diffusion model produce its own "mental average" of a concept--one that is as sharp and
realistic as a typical sample? We introduce Diffusion Mental Averages (DMA), a model-centric answer
to this question. While prior methods aim to average image collections, they produce blurry results
when applied to diffusion samples from the same prompt. These data-centric techniques operate
outside the model, ignoring the generative process. In contrast, DMA averages within the diffusion
model's semantic space, as discovered by recent studies. Since this space evolves across timesteps
and lacks a direct decoder, we cast averaging as trajectory alignment: optimize multiple noise
latents so their denoising trajectories progressively converge toward shared coarse-to-fine
semantics, yielding a single sharp prototype. We extend our approach to multimodal concepts (e.g.,
dogs with many breeds) by clustering samples in semantically-rich spaces such as CLIP and applying
Textual Inversion or LoRA to bridge CLIP clusters into diffusion space. This is, to our knowledge,
the first approach that delivers consistent, realistic averages, even for abstract concepts, serving
as a concrete visual summary and a lens into model biases and concept representation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0932 - Diffusion Mental Averages]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Thawatdamrongkit, Phonphrm, Seripanitkarn, Sukit, Suwajanakorn, Supasorn

