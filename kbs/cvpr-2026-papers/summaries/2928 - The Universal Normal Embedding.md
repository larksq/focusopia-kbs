---
doc_type: short
full_text: sources/2928 - The Universal Normal Embedding.md
---

# 2928. The Universal Normal Embedding

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Universal Normal Embedding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tasker_The_Universal_Normal_Embedding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tasker_The_Universal_Normal_Embedding_CVPR_2026_paper.pdf

## Abstract-backed summary

Generative models and vision encoders have largely advanced on separate tracks, optimized for
different goals and grounded in different mathematical principles. Yet, they share a fundamental
property: latent space Gaussianity. Generative models map Gaussian noise to images, while encoders
map images to semantic embeddings whose coordinates empirically behave as Gaussian. We hypothesize
that both are views of a shared latent source, the Universal Normal Embedding (UNE): an
approximately Gaussian latent space from which encoder embeddings and DDIM-inverted noise arise as
noisy linear projections. To test our hypothesis, we introduce NoiseZoo, a dataset of per-image
latents comprising DDIM-inverted diffusion noise and matching encoder representations (CLIP, DINO).
On CelebA, linear probes in both spaces yield strong, aligned attribute predictions, indicating that
generative noise encodes meaningful semantics along linear directions. These directions further
enable faithful, controllable edits (e.g., smile, gender, age) without architectural changes, where
simple orthogonalization mitigates spurious entanglements. Taken together, our results provide
empirical support for the UNE hypothesis and reveal a shared Gaussian-like latent geometry that
concretely links encoding and generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2928 - The Universal Normal Embedding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tasker, Chen, Betser, Roy, Gofer, Eyal, Levi, Meir Yossef, Gilboa, Guy

