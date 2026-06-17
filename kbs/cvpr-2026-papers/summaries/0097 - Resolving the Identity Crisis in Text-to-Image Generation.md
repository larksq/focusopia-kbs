---
doc_type: short
full_text: sources/0097 - Resolving the Identity Crisis in Text-to-Image Generation.md
---

# 0097. Resolving the Identity Crisis in Text-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Resolving the Identity Crisis in Text-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Borse_Resolving_the_Identity_Crisis_in_Text-to-Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Borse_Resolving_the_Identity_Crisis_in_Text-to-Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

State-of-the-art text-to-image models suffer from a persistent identity crisis when generating
scenes with multiple humans: producing duplicate faces, merging identities, and miscounting
individuals. We present DisCo (Reinforcement with Diversity Constraints), a reinforcement learning
framework that directly optimizes identity diversity both within images and across groups of
generated samples. DisCo fine-tunes flow-matching models using Group-Relative Policy Optimization
(GRPO), guided by a compositional reward that: (i) penalizes facial similarity within images, (ii)
discourages identity repetition across samples, (iii) enforces accurate person counts, and (iv)
preserves visual fidelity and prompt alignment via human preference scores. A single-stage
curriculum stabilizes training as prompt complexity increases. Importantly, this method does not
require any real data. On the DiverseHumans Testset, DisCo achieves 98.6% Unique Face Accuracy and
near-perfect Global Identity Spread, outperforming open-source and proprietary models (e.g., Gemini,
GPT-Image) while maintaining perceptual quality. Our results establish cross-sample diversity as a
critical axis for resolving identity collapse, positioning DisCo as a scalable, annotation-free
solution for multi-human image synthesis. Project page:
https://qualcomm-ai-research.github.io/disco/.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0097 - Resolving the Identity Crisis in Text-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Borse, Shubhankar, Farhadzadeh, Farzad, Hayat, Munawar, Porikli, Fatih

