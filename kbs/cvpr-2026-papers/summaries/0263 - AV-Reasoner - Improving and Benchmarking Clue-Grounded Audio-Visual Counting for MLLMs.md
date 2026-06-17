---
doc_type: short
full_text: sources/0263 - AV-Reasoner - Improving and Benchmarking Clue-Grounded Audio-Visual Counting for MLLMs.md
---

# 0263. AV-Reasoner: Improving and Benchmarking Clue-Grounded Audio-Visual Counting for MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** AV-Reasoner: Improving and Benchmarking Clue-Grounded Audio-Visual Counting for MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_AV-Reasoner_Improving_and_Benchmarking_Clue-Grounded_Audio-Visual_Counting_for_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_AV-Reasoner_Improving_and_Benchmarking_Clue-Grounded_Audio-Visual_Counting_for_MLLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite progress in video understanding, current MLLMs struggle with counting tasks. Existing
benchmarks are limited by short videos, close-set queries, lack of clue annotations, and weak
multimodal coverage. In this paper, we introduce CG-AV-Counting, a manually-annotated clue-grounded
counting benchmark with 1,027 multimodal questions and 5,845 annotated clues over 497 long videos.
It supports both black-box and white-box evaluation, serving as a comprehensive testbed for both
end-to-end and reasoning-based counting. To explore ways to improve model's counting capability, we
propose AV-Reasoner, a model trained with GRPO and curriculum learning to generalize counting
ability from related tasks. AV-Reasoner achieves SOTA results across multiple benchmarks,
demonstrating the effectiveness of reinforcement learning. However, experiments reveal that on
out-of-domain benchmarks, reasoning in the language space offers limited performance gains,
suggesting the need for more robust cross-domain reasoning mechanisms.

## Key concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/0263 - AV-Reasoner - Improving and Benchmarking Clue-Grounded Audio-Visual Counting for MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Lidong, Chen, Guo, Wei, Zhu, Li, Zhiqi, Liu, Yicheng, Lu, Tong

