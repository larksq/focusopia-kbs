---
doc_type: short
full_text: sources/3418 - FrankenMotion - Part-level Human Motion Generation and Composition.md
---

# 3418. FrankenMotion: Part-level Human Motion Generation and Composition

**Source type:** CVPR 2026 accepted paper
**Paper title:** FrankenMotion: Part-level Human Motion Generation and Composition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_FrankenMotion_Part-level_Human_Motion_Generation_and_Composition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_FrankenMotion_Part-level_Human_Motion_Generation_and_Composition_CVPR_2026_paper.pdf

## Abstract-backed summary

Human motion generation from text prompts has made remarkable progress in recent years. However,
existing methods primarily rely on either sequence-level or action-level descriptions due to the
absence of fine-grained, part-level motion annotations. This limits their controllability over
individual body parts. In this work, we construct a high-quality motion dataset with atomic,
temporally-aware part-level annotations, leveraging the reasoning capabilities of large language
models (LLMs). Unlike prior datasets that either provide synchronized part captions with fixed time
segments or rely solely on global sequence labels, our dataset captures asynchronous and
semantically distinct part movements at fine temporal resolution. Based on this dataset, we
introduce a diffusion-based part-aware motion generation framework, namely FrankenMotion, where each
body part is guided by its own temporally-structured textual prompt. This is, to our knowledge, the
first work to provide atomic, temporally-aware part-level motion annotations and have a model that
allows motion generation with both spatial (body part) and temporal (atomic action) control.
Experiments demonstrate that FrankenMotion outperforms all previous baseline models adapted and
retrained for our setting, and our model can compose motions unseen during training. Our code and
dataset will be publicly available upon publication.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3418 - FrankenMotion - Part-level Human Motion Generation and Composition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Chuqiao, Xie, Xianghui, Cao, Yong, Geiger, Andreas, Pons-Moll, Gerard

