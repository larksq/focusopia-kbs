---
doc_type: short
full_text: sources/0709 - A Multi-Agent Perception-Action Alliance for Efficient Long Video Reasoning.md
---

# 0709. A Multi-Agent Perception-Action Alliance for Efficient Long Video Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Multi-Agent Perception-Action Alliance for Efficient Long Video Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_A_Multi-Agent_Perception-Action_Alliance_for_Efficient_Long_Video_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_A_Multi-Agent_Perception-Action_Alliance_for_Efficient_Long_Video_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper presents a multi-agent perception-action exploration alliance, dubbed A4VL, for efficient
long-video reasoning. A4VL operates in a multi-round perception-action exploration loop with a
selection of VLM agents. In each round, the team of agents performs video question-answer (VideoQA)
via perception exploration followed by action exploration. During perception exploration, each agent
learns to extract query-specific perception clue(s) from a few sampled frames and performs
clue-based alignment to find the video block(s) that are most relevant to the query-specific event.
During action exploration, A4VL performs video reasoning in three steps: (1) each agent produces its
initial answer with rational, (2) all agents collaboratively scores one another through
cross-reviews and relevance ranking, and (3) based on whether a satisfactory consensus is reached,
the decision is made either to start a new round of perception-action deliberation by pruning (e.g.,
filtering out the lowest performing agent) and re-staging (e.g., new-clue and matching block based
perception-action exploration), or to conclude by producing its final answer. The integration of the
multi-agent alliance through multi-round perception-action exploration, coupled with event-driven
partitioning and cue-guided block alignment, enables A4VL to effectively scale to real world long
videos while preserving high quality video reasoning. Evaluation Results on five popular VideoQA
benchmarks show that A4VL outperforms 18 existing representative VLMs and 11 recent methods
optimized for long-video reasoning, while achieving significantly lower inference latency. Our code
is released at https://github.com/git-disl/A4VL.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/0709 - A Multi-Agent Perception-Action Alliance for Efficient Long Video Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Yichang, Liu, Gaowen, Kompella, Ramana Rao, Huang, Tiansheng, Hu, Sihao, Ilhan, Fatih, Tekin, Selim Furkan, Yahn, Zachary, Liu, Ling

