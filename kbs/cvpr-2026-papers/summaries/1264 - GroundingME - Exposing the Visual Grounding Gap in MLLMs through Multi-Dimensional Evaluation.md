---
doc_type: short
full_text: sources/1264 - GroundingME - Exposing the Visual Grounding Gap in MLLMs through Multi-Dimensional Evaluation.md
---

# 1264. GroundingME: Exposing the Visual Grounding Gap in MLLMs through Multi-Dimensional Evaluation

**Source type:** CVPR 2026 accepted paper
**Paper title:** GroundingME: Exposing the Visual Grounding Gap in MLLMs through Multi-Dimensional Evaluation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_GroundingME_Exposing_the_Visual_Grounding_Gap_in_MLLMs_through_Multi-Dimensional_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_GroundingME_Exposing_the_Visual_Grounding_Gap_in_MLLMs_through_Multi-Dimensional_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual grounding, localizing objects from natural language descriptions, represents a critical
bridge between language and vision understanding. While multimodal large language models (MLLMs)
achieve impressive scores on existing benchmarks, a fundamental question remains: can MLLMs truly
visually ground with human-like sophistication, or are they merely pattern-matching on simplified
datasets? Current benchmarks fail to capture real-world complexity where humans effortlessly
navigate intricate references and recognize when grounding is impossible. To rigorously assess
MLLMs' true capabilities, we introduce GroundingME, a benchmark that systematically challenges
models across four critical dimensions: (1) Discriminative: distinguishing highly similar objects,
(2) Spatial: understanding complex relational descriptions, (3) Limited: handling occlusions or tiny
objects, and (4) Rejection: recognizing ungroundable queries. Through careful curation combining
automated generation with human verification, we create 1,005 challenging examples mirroring
real-world complexity. Evaluating 25 state-of-the-art MLLMs reveals a profound capability gap: the
best model achieves only 45.1% accuracy, while most score 0% on rejection tasks. We explore two
strategies for improvements: (1) test-time scaling selects optimal response by thinking trajectory
to improve overall performance by up to 4.5%, and (2) data-mixture training boosts rejection
accuracy from 0% to 27.9%. GroundingME thus serves as both a diagnostic tool revealing current
limitations in MLLMs and a roadmap toward human-level visual grounding. Project page:
https://groundingme.github.io

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/1264 - GroundingME - Exposing the Visual Grounding Gap in MLLMs through Multi-Dimensional Evaluation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Rang, Li, Lei, Ren, Shuhuai, Tian, Hao, Gu, Shuhao, Li, Shicheng, Yue, Zihao, Wang, Yudong, Ma, Wenhan, Yang, Zhe, Ma, Jingyuan, Sui, Zhifang, Luo, Fuli

