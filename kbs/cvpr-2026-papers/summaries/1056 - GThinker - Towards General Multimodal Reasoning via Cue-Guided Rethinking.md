---
doc_type: short
full_text: sources/1056 - GThinker - Towards General Multimodal Reasoning via Cue-Guided Rethinking.md
---

# 1056. GThinker: Towards General Multimodal Reasoning via Cue-Guided Rethinking

**Source type:** CVPR 2026 accepted paper
**Paper title:** GThinker: Towards General Multimodal Reasoning via Cue-Guided Rethinking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhan_GThinker_Towards_General_Multimodal_Reasoning_via_Cue-Guided_Rethinking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhan_GThinker_Towards_General_Multimodal_Reasoning_via_Cue-Guided_Rethinking_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite recent advances in multimodal reasoning, Multimodal Large Language Models (MLLMs) still
struggle on complex tasks where initial visual perceptions can be misleading. This performance gap
stems from a critical reasoning flaw we term Visual Inertia: while MLLMs excel at iterative
reflection in textual contexts, they tend to uncritically commit to their initial visual
interpretations and rarely revise them. To overcome this limitation, we introduce GThinker, an MLLM
equipped with a novel adaptive visual rethinking capability. GThinker leverages Cue-Rethinking, a
flexible reasoning pattern that not only grounds reasoning in visual cues but also strategically
triggers a re-examination of these cues to resolve inconsistencies. To instill this capability, we
introduce a novel two-stage training framework. It begins with a pattern-guided cold start, enhanced
by a judge-guided selective mechanism to learn from failure cases, followed by incentive
reinforcement learning. We further curate the GThinker-11K dataset to power the training with an
iterative multimodal annotation pipeline. Extensive experiments demonstrate that GThinker
significantly mitigates visual inertia during reasoning, achieving a leading 81.5% on the M3CoT
benchmark, which is rich in such challenges, surpassing the powerful o4-mini model. Furthermore,
GThinker shows consistent improvements across a range of multimodal reasoning benchmarks with an
average gain of 2.1%, showcasing the broad benefits of equipping MLLMs with the ability to rethink
both what they see and how they think. Data, model, and code are available at
https://github.com/jefferyZhan/GThinker.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]

## Source note

- [[sources/1056 - GThinker - Towards General Multimodal Reasoning via Cue-Guided Rethinking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhan, Yufei, Wu, Ziheng, Zhu, Yousong, Xue, Rongkun, Zhou, Guanghao, Luo, Ruipu, Chen, Zhenghao, Zhang, Can, Li, Yifan, He, Zhentao, Yang, Zheming, Tang, Ming, Qiu, Minghui, Wang, Jinqiao

