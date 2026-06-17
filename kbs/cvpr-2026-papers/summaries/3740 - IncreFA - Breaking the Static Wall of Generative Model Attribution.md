---
doc_type: short
full_text: sources/3740 - IncreFA - Breaking the Static Wall of Generative Model Attribution.md
---

# 3740. IncreFA: Breaking the Static Wall of Generative Model Attribution

**Source type:** CVPR 2026 accepted paper
**Paper title:** IncreFA: Breaking the Static Wall of Generative Model Attribution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_IncreFA_Breaking_the_Static_Wall_of_Generative_Model_Attribution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_IncreFA_Breaking_the_Static_Wall_of_Generative_Model_Attribution_CVPR_2026_paper.pdf

## Abstract-backed summary

As AI generative models evolve at unprecedented speed, image attribution has become a moving target.
New diffusion, adversarial and autoregressive generators appear almost monthly, making existing
watermark, classifier and inversion methods obsolete upon release. The core problem lies not in
model recognition, but in the inability to adapt attribution itself.We introduce IncreFA, a
framework that redefines attribution as a structured incremental learning problem, allowing the
system to learn continuously as new generative models emerge. IncreFA departs from conventional
incremental learning by exploiting the hierarchical relationships among generative architectures and
coupling them with continual adaptation. It integrates two mutually reinforcing mechanisms: (1)
Hierarchical Constraints, which encode architectural hierarchies through learnable orthogonal priors
to disentangle family-level invariants from model-specific idiosyncrasies; and (2) a Latent Memory
Bank, which replays compact latent exemplars and mixes them to generate pseudo-unseen samples,
stabilising representation drift and enhancing open-set awareness.On the newly constructed
Incremental Attribution Benchmark (IABench) covering 28 generative models released between 2022 and
2025, IncreFA achieves state-of-the-art attribution accuracy and 98.9% unseen detection under a
temporally ordered open-set protocol.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/continual-learning|Continual Learning]]
- [[concepts/generative-model-attribution|Generative Model Attribution]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Source note

- [[sources/3740 - IncreFA - Breaking the Static Wall of Generative Model Attribution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qin, Haotian, Chang, Dongliang, Gao, Yueying, Tan, Yuexuan, Chen, Lei, Ma, Zhanyu

