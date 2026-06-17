---
doc_type: short
full_text: sources/2245 - Why Does RL Generalize Better Than SFT? A Data-Centric Perspective on VLM Post-Training.md
---

# 2245. Why Does RL Generalize Better Than SFT? A Data-Centric Perspective on VLM Post-Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** Why Does RL Generalize Better Than SFT? A Data-Centric Perspective on VLM Post-Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_Why_Does_RL_Generalize_Better_Than_SFT_A_Data-Centric_Perspective_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_Why_Does_RL_Generalize_Better_Than_SFT_A_Data-Centric_Perspective_CVPR_2026_paper.pdf

## Abstract-backed summary

Post-training of large-scale Vision-Language Models (VLMs) reveals a pronounced generalization gap:
models fine-tuned with Reinforcement Learning (RL) consistently achieve superior out-of-distribution
(OOD) performance compared to those trained with Supervised Fine-Tuning (SFT). This paper posits a
data-centric explanation for this phenomenon, contending that RL's generalization advantage arises
from an implicit data filtering mechanism that inherently prioritizes medium-difficulty training
samples. To test this hypothesis, we systematically evaluate the OOD generalization of SFT models
across training datasets of varying difficulty levels. Our results confirm that data difficulty is a
critical factor, revealing that training on hard samples significantly degrades OOD performance.
Motivated by this finding, we introduce Difficulty-Curated SFT (DC-SFT), a straightforward method
that explicitly filters the training set based on sample difficulty. Experiments show that DC-SFT
not only substantially enhances OOD generalization over standard SFT, but also surpasses the
performance of RL-based training, all while providing greater stability and computational
efficiency. This work offers a data-centric account of the OOD generalization gap in VLMs and
establishes a more efficient pathway to achieving robust generalization. Code is available at
https://github.com/byyx666/DC-SFT.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2245 - Why Does RL Generalize Better Than SFT? A Data-Centric Perspective on VLM Post-Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Aojun, Feng, Tao, Yuan, Hangjie, Li, Wei, Sun, Yanan

