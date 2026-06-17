---
doc_type: short
full_text: sources/0142 - DreamFlow - Local Navigation Beyond Observation Via Conditional Flow Matching in the Latent Space.md
---

# 0142. DreamFlow: Local Navigation Beyond Observation Via Conditional Flow Matching in the Latent Space

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DreamFlow: Local Navigation Beyond Observation Via Conditional Flow Matching in the Latent Space
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.02976v2
- PDF: https://arxiv.org/pdf/2603.02976v2

## Abstract-backed summary

Local navigation in cluttered environments often suffers from dense obstacles and frequent local
minima. Conventional local planners rely on heuristics and are prone to failure, while deep
reinforcement learning(DRL)based approaches provide adaptability but are constrained by limited
onboard sensing. These limitations lead to navigation failures because the robot cannot perceive
structures outside its field of view. In this paper, we propose DreamFlow, a DRL-based local
navigation framework that extends the robot's perceptual horizon through conditional flow
matching(CFM). The proposed CFM based prediction module learns probabilistic mapping between local
height map latent representation and broader spatial representation conditioned on navigation
context. This enables the navigation policy to predict unobserved environmental features and
proactively avoid potential local minima. Experimental results demonstrate that DreamFlow
outperforms existing methods in terms of latent prediction accuracy and navigation performance in
simulation. The proposed method was further validated in cluttered real world environments with a
quadrupedal robot. The project page is available at https://dreamflow-icra.github.io.

## Key concepts

- [[concepts/adaptability-but|Adaptability But]]
- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/robot-navigation|Robot Navigation]]

## Source note

- [[sources/0142 - DreamFlow - Local Navigation Beyond Observation Via Conditional Flow Matching in the Latent Space]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiwon Park, Dongkyu Lee, I Made Aswin Nahrendra, Jaeyoung Lim, Hyun Myung

