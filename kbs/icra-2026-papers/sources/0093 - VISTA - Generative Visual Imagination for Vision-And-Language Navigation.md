---
doc_type: source
venue: ICRA 2026
paper_index: 93
---

# 0093. VISTA: Generative Visual Imagination for Vision-And-Language Navigation

## Provenance

- arXiv: http://arxiv.org/abs/2505.07868v2
- PDF: https://arxiv.org/pdf/2505.07868v2
- Authors: Yanjia Huang, Mingyang Wu, Renjie Li, Zhengzhong Tu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0093 - VISTA - Generative Visual Imagination for Vision-And-Language Navigation]]

## Concepts

- [[concepts/language-action|Language Action]]
- [[concepts/language-instructions|Language Instructions]]
- [[concepts/natural-language|Natural Language]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]

## Abstract

Vision-and-Language Navigation (VLN) tasks agents with locating specific objects in unseen
environments using natural language instructions and visual cues. Many existing VLN approaches
typically follow an 'observe-and-reason' schema, that is, agents observe the environment and decide
on the next action to take based on the visual observations of their surroundings. They often face
challenges in long-horizon scenarios due to limitations in immediate observation and vision-language
modality gaps. To overcome this, we present VISTA, a novel framework that employs an
'imagine-and-align' navigation strategy. Specifically, we leverage the generative prior of
pre-trained diffusion models for dynamic visual imagination conditioned on both local observations
and high-level language instructions. A Perceptual Alignment Filter module then grounds these goal
imaginations against current observations, guiding an interpretable and structured reasoning process
for action selection. Experiments show that VISTA sets new state-of-the-art results on Room-to-Room
(R2R) and RoboTHOR benchmarks, e.g.,+3.6% increase in Success Rate on R2R. Extensive ablation
analysis underscores the value of integrating forward-looking imagination, perceptual alignment, and
structured reasoning for robust navigation in long-horizon environments.

