---
doc_type: short
full_text: sources/3366 - PET-DINO - Unifying Visual Cues into Grounding DINO with Prompt-Enriched Training.md
---

# 3366. PET-DINO: Unifying Visual Cues into Grounding DINO with Prompt-Enriched Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** PET-DINO: Unifying Visual Cues into Grounding DINO with Prompt-Enriched Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fu_PET-DINO_Unifying_Visual_Cues_into_Grounding_DINO_with_Prompt-Enriched_Training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fu_PET-DINO_Unifying_Visual_Cues_into_Grounding_DINO_with_Prompt-Enriched_Training_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-Set Object Detection (OSOD) enables recognition of novel categories beyond fixed classes but
faces challenges in aligning text representations with complex visual concepts and the scarcity of
image-text pairs for rare categories. This results in suboptimal performance in specialized domains
or with complex objects. Recent visual-prompted methods partially address these issues but often
involve complex multi-modal designs and multi-stage optimizations, prolonging the development cycle.
Additionally, effective training strategies for data-driven OSOD models remain largely unexplored.
To address these challenges, we propose PET-DINO, a universal detector supporting both text and
visual prompts. Our Alignment-Friendly Visual Prompt Generation (AFVPG) module builds upon an
advanced text-prompted detector, addressing the limitations of text representation guidance and
reducing the development cycle. We introduce two prompt-enriched training strategies: Intra-Batch
Parallel Prompting (IBP) at the iteration level and Dynamic Memory-Driven Prompting (DMD) at the
overall training level. These strategies enable simultaneous modeling of multiple prompt routes,
facilitating parallel alignment with diverse real-world usage scenarios. Comprehensive experiments
demonstrate that PET-DINO exhibits competitive zero-shot object detection capabilities across
various prompt-based detection protocols. These strengths can be attributed to inheritance-based
philosophy and prompt-enriched training strategies, which play a critical role in building an
effective generic object detector. Project page: https://fuweifuvtoo.github.io/pet-dino.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3366 - PET-DINO - Unifying Visual Cues into Grounding DINO with Prompt-Enriched Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fu, Weifu, Li, Jinyang, Gao, Bin-Bin, Li, Jialin, Lin, Yuhuan, Deng, Hanqiu, Tao, Wenbing, Liu, Yong, Wang, Chengjie

