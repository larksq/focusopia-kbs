---
doc_type: short
full_text: sources/1461 - POCA - Pareto-Optimal Curriculum Alignment for Visual Text Generation.md
---

# 1461. POCA: Pareto-Optimal Curriculum Alignment for Visual Text Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** POCA: Pareto-Optimal Curriculum Alignment for Visual Text Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_POCA_Pareto-Optimal_Curriculum_Alignment_for_Visual_Text_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_POCA_Pareto-Optimal_Curriculum_Alignment_for_Visual_Text_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Current visual text generation models struggle with the trade-off between text accuracy and overall
image coherence. We find that achieving high text accuracy can reduce aesthetic quality and
instruction-following capability. Although reinforcement learning approaches can alleviate the
problem through aligning with multiple rewards, they are often unstable for text generation, as
existing approaches normally optimize multiple rewards in a weighted-sum way. In addition, it is
difficult to balance the weight of each reward. Moreover, reinforcement learning requires a set of
training instructions. A large number of prompts require more training time and computing resources,
while a small set leads to poor performance. Hence, how to select the prompts for efficient training
is an unsolved problem. In this study, we propose Pareto-Optimal Curriculum Alignment (POCA), a
framework that addresses this issue as a multi-objective problem by: 1) identifying the
Pareto-optimal set to avoid simple scalarization and 2) designing an adaptive curriculum alignment
strategy to manage a learning sequence of a multi-reward dataset using automatic difficulty
assessment, which is crucial for optimal convergence as RL methods explore in a limited data
environment. In synergy, POCA finds the Pareto-optimal set in a unified reward space, which
eliminates inconsistent signals to find the best trade-off solution from different rewards under an
easy-to-hard optimization landscape. The experimental results show that POCA significantly improves
all metrics such as CLIP, HPS scores and sentence accuracy.

## Key concepts

- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1461 - POCA - Pareto-Optimal Curriculum Alignment for Visual Text Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fan, Yaohou, Wang, Qingzhong, Huang, Yongsong, Liu, Junyi, Miyazaki, Tomo, Omachi, Shinichiro

