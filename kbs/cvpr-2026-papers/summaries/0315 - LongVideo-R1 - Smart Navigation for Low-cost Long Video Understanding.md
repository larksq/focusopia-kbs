---
doc_type: short
full_text: sources/0315 - LongVideo-R1 - Smart Navigation for Low-cost Long Video Understanding.md
---

# 0315. LongVideo-R1: Smart Navigation for Low-cost Long Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** LongVideo-R1: Smart Navigation for Low-cost Long Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qiu_LongVideo-R1_Smart_Navigation_for_Low-cost_Long_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qiu_LongVideo-R1_Smart_Navigation_for_Low-cost_Long_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper addresses the critical and underexplored challenge of long video understanding with low
computational budgets.We propose LongVideo-R1, an active, reasoning-equipped multimodal large
language model (MLLM) agent designed for efficient video context navigation, avoiding the redundancy
of exhaustive search.At the core of LongVideo-R1 lies a reasoning module that leverages high-level
visual cues to infer the most informative video clip for subsequent processing.During inference, the
agent initiates traversal from top-level visual summaries and iteratively refines its focus,
immediately halting the exploration process upon acquiring sufficient knowledge to answer the
query.To facilitate training, we first extract hierarchical video captions from CGBench, a video
corpus with grounding annotations, and guide GPT-5 to generate 33K high-quality
chain-of-thought-with-tool trajectories. The LongVideo-R1 agent is fine-tuned upon the Qwen-3-8B
model through a two-stage paradigm: supervised fine-tuning (SFT) followed by reinforcement learning
(RL), where RL employs a specifically designed reward function to maximize selective and efficient
clip navigation.Experiments on multiple long video benchmarks validate the effectiveness of name,
which enjoys superior tradeoff between QA accuracy and efficiency. All curated data and source code
are provided in the supplementary material and will be made publicly available.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Source note

- [[sources/0315 - LongVideo-R1 - Smart Navigation for Low-cost Long Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qiu, Jihao, Xie, Lingxi, Huo, Xinyue, Tian, Qi, Ye, Qixiang

