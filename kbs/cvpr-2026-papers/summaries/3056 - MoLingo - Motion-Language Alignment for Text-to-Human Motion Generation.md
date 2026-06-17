---
doc_type: short
full_text: sources/3056 - MoLingo - Motion-Language Alignment for Text-to-Human Motion Generation.md
---

# 3056. MoLingo: Motion-Language Alignment for Text-to-Human Motion Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MoLingo: Motion-Language Alignment for Text-to-Human Motion Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_MoLingo_Motion-Language_Alignment_for_Text-to-Human_Motion_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_MoLingo_Motion-Language_Alignment_for_Text-to-Human_Motion_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce MoLingo, a text-to-motion (T2M) model that generates realistic, lifelike human motion
by denoising in a continuous latent space. Recent works perform latent space diffusion, either on
the whole latent at once or auto-regressively over multiple latents. In this paper, we study how to
make diffusion on continuous motion latents work best. We focus on two questions: (1) how to build a
semantically aligned latent space so diffusion becomes more effective, and (2) how to best inject
text conditioning so the motion follows the description closely. We propose a semantic-aligned
motion encoder trained with frame-level text labels so that latents with similar text meaning stay
close, which makes the latent space more diffusion-friendly. We also compare single-token
conditioning with a multi-token cross-attention scheme and find that cross-attention gives better
motion realism and text-motion alignment. With semantically aligned latents, auto-regressive
generation, and cross-attention text conditioning, our model sets a new state-of-the-art in human
motion generation on standard metrics and in a user study. We will release our code and models for
further research and downstream usage.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3056 - MoLingo - Motion-Language Alignment for Text-to-Human Motion Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Yannan, Tiwari, Garvita, Zhang, Xiaohan, Bora, Pankaj, Birdal, Tolga, Lenssen, Jan Eric, Pons-Moll, Gerard

