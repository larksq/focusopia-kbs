---
doc_type: short
full_text: sources/3272 - DialogueVPR - Towards Conversational Visual Place Recognition.md
---

# 3272. DialogueVPR: Towards Conversational Visual Place Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** DialogueVPR: Towards Conversational Visual Place Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_DialogueVPR_Towards_Conversational_Visual_Place_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_DialogueVPR_Towards_Conversational_Visual_Place_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Inspired by how humans communicate spatial information, language-guided geo-localization has gained
significant traction for its intuitive and practical value. Despite this progress, most methods
still rely on a static, one-shot retrieval paradigm, which fails to handle the ambiguity and
incompleteness inherent in real-world natural language descriptions. We propose a paradigm shift to
reasoning retrieval and introduce Dialogue Place Recognition (DlgPR), which casts localization as an
interactive, dialogue-driven reasoning process. To support this new task, we present
DlgQuest-Cities, the first large-scale dialogue-based benchmark for place recognition, and a unified
reasoning framework that couples a cross-modal multi-level retriever with an intelligent questioner,
DQ-pilot. DQ-pilot is trained in a curriculum: supervised fine-tuning on a curated DQ-cities-20k
subset followed by reinforcement refinement on a harder DQ-cities-10k split via GRPO. Two
task-aligned metrics guide learning: a Discriminative Difficulty Index (DDI) for curriculum sampling
and a Positional Retrieval Gain (PRG) reward that directly measures retrieval improvement induced by
a question. Experiments show this reasoning-based approach significantly outperforms baselines. The
code will be made publicly available upon acceptance.

## Key concepts

- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/geolocalization|Geolocalization]]
- [[concepts/visual-localization|Visual Localization]]

## Source note

- [[sources/3272 - DialogueVPR - Towards Conversational Visual Place Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Yukun, Wang, Changwei, Pei, Xingtian, Xu, Shibiao, Xu, Wenhao, Chen, Shunpeng, Zhang, Yu, Zhang, Ke, Xu, Rongtao, Feng, Xuxiang, Wang, Pengyang

