---
doc_type: short
full_text: sources/3868 - VISTA - A Test-Time Self-Improving Video Generation Agent.md
---

# 3868. VISTA: A Test-Time Self-Improving Video Generation Agent

**Source type:** CVPR 2026 accepted paper
**Paper title:** VISTA: A Test-Time Self-Improving Video Generation Agent
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Long_VISTA_A_Test-Time_Self-Improving_Video_Generation_Agent_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Long_VISTA_A_Test-Time_Self-Improving_Video_Generation_Agent_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite rapid advances in text-to-video synthesis, generated video quality remains critically
dependent on precise user prompts. Existing test-time optimization methods, successful in other
domains, struggle with the multi-faceted nature of video. In this work, we introduce VISTA (Video
Iterative Self-improvemenT Agent), a novel multi-agent system that autonomously improves video
generation through refining prompts in an iterative loop. VISTA first decomposes a user's idea into
a structured temporal plan. After generation, the best video is identified through a robust pairwise
tournament. This winning video is then critiqued by a trio of specialized agents focusing on visual,
audio, and contextual fidelity. Finally, a reasoning agent synthesizes this feedback to
introspectively rewrite and enhance the prompt for the next generation cycle. Experiments on single-
and multi-scene video generation scenarios show that while prior methods yield inconsistent gains,
VISTA consistently improves video quality and alignment with user intent, achieving up to 60%
pairwise win rate against state-of-the-art baselines. Human evaluators concur, preferring VISTA's
outputs in 66.4% of comparisons.

## Key concepts

- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3868 - VISTA - A Test-Time Self-Improving Video Generation Agent]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Long, Do Xuan, Wan, Xingchen, Nakhost, Hootan, Lee, Chen-Yu, Pfister, Tomas, Arik, Sercan Ö.

