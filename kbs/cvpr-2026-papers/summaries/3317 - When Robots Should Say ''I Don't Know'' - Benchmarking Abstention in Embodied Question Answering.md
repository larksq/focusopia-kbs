---
doc_type: short
full_text: sources/3317 - When Robots Should Say ''I Don't Know'' - Benchmarking Abstention in Embodied Question Answering.md
---

# 3317. When Robots Should Say ''I Don't Know'': Benchmarking Abstention in Embodied Question Answering

**Source type:** CVPR 2026 accepted paper
**Paper title:** When Robots Should Say ''I Don't Know'': Benchmarking Abstention in Embodied Question Answering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_When_Robots_Should_Say_I_Dont_Know_Benchmarking_Abstention_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_When_Robots_Should_Say_I_Dont_Know_Benchmarking_Abstention_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Embodied Question Answering (EQA) requires an agent to interpret language, perceive its environment,
and navigate within 3D scenes to produce responses. Existing EQA benchmarks assume that every
question must be answered, but embodied agents should know when they do not have sufficient
information to answer. In this work, we focus on a minimal requirement for EQA agents, abstention:
knowing when to withhold an answer. From an initial study of 500 human queries, we find that 32.4%
contain missing or underspecified context. Drawing on this initial study and cognitive theories of
human communication errors, we derive five representative categories requiring abstention:
actionability limitation, referential underspecification, preference dependence, information
unavailability, and false presupposition. We augment OpenEQA by having annotators transform
well-posed questions into ambiguous variants outlined by these categories. The resulting dataset,
AbstainEQA, comprises 1,636 annotated abstention cases paired with 1,636 original OpenEQA instances
for balanced evaluation. Evaluating on AbstainEQA, we find that even the best frontier model only
attains 42.79% abstention recall, while humans achieve 91.17%. We also find that scaling, prompting,
and reasoning only yield marginal gains, and that fine-tuned models overfit to textual cues.
Together, these results position abstention as a fundamental prerequisite for reliable interaction
in embodied settings and as a necessary basis for effective clarification.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]

## Source note

- [[sources/3317 - When Robots Should Say ''I Don't Know'' - Benchmarking Abstention in Embodied Question Answering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Tao, Zhou, Chuhao, Zhao, Guangyu, Cao, Haozhi, Pu, Yewen, Yang, Jianfei

