---
doc_type: short
full_text: sources/2970 - SAGE - Training Smart Any-Horizon Agents for Long Video Reasoning with Reinforcement Learning.md
---

# 2970. SAGE: Training Smart Any-Horizon Agents for Long Video Reasoning with Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAGE: Training Smart Any-Horizon Agents for Long Video Reasoning with Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jain_SAGE_Training_Smart_Any-Horizon_Agents_for_Long_Video_Reasoning_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jain_SAGE_Training_Smart_Any-Horizon_Agents_for_Long_Video_Reasoning_with_CVPR_2026_paper.pdf

## Abstract-backed summary

As humans, we are natural any-horizon reasoners, i.e., we can decide whether to iteratively skim
long videos or watch short ones in full when necessary for a given task. With this in mind, one
would expect video reasoning models to reason flexibly across different durations. However, SOTA
models are still trained to predict answers in a single turn while processing a large number of
frames, akin to watching an entire long video, requiring significant resources. This raises the
question: Is it possible to develop performant any-horizon video reasoning systems? Inspired by
human behavior, we first propose SAGE, an agent system that performs multi-turn reasoning on long
videos while handling simpler problems in a single turn. Secondly, we introduce an easy synthetic
data generation pipeline using Gemini-2.5-Flash to train the orchestrator, SAGE-MM, which lies at
the core of SAGE. We further propose an effective RL post-training recipe essential for instilling
any-horizon reasoning ability in SAGE-MM. Thirdly, we curate SAGE-Bench with an average duration of
greater than 700 seconds for evaluating video reasoning ability in real-world entertainment use
cases. Lastly, we empirically validate the effectiveness of our system, data, and RL recipe,
observing notable improvements of up to 6.1% on open-ended video reasoning tasks, as well as an
impressive 8.2% improvement on videos longer than 10 minutes. We will open-source our system code,
data, and checkpoints upon publication.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/2970 - SAGE - Training Smart Any-Horizon Agents for Long Video Reasoning with Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jain, Jitesh, blank, Allen AI, Li, Jialuo, Ma, Zixian, Zhang, Jieyu, Kim, Chris Dongjoo, Lee, Sangho, Tripathi, Rohun, Gupta, Tanmay, Clark, Christopher, Shi, Humphrey

