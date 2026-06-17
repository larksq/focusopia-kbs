---
doc_type: short
full_text: sources/0636 - From Failure to Feedback - Group Revision Unlocks Hard Cases in Object-Level Grounding.md
---

# 0636. From Failure to Feedback: Group Revision Unlocks Hard Cases in Object-Level Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Failure to Feedback: Group Revision Unlocks Hard Cases in Object-Level Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_From_Failure_to_Feedback_Group_Revision_Unlocks_Hard_Cases_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_From_Failure_to_Feedback_Group_Revision_Unlocks_Hard_Cases_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Finetuning Large Vision-Language Models with reinforcement learning has emerged as a promising
approach to enhance their capability in object-level grounding. However, existing methods, mainly
based on GRPO, assign rewards at the response level. Such sparse reward leads to minimal learning
signals when all candidate responses are failed in challenging scenarios.In this work, we propose a
group-revision optimisation paradigm that enhances learning on hard cases. It begins with a sampled
initial response and generates a set of revised candidates to explore improved grounding outcomes.
Inspired by reward shaping, we introduce a consolidation process that quantifies each candidate's
improvement over the initial attempt and converts it into informative shaping signals.These signals
are used to both refine the reward and modulate the advantage, amplifying the influence of
high-quality revisions.Our method achieves consistent gains across referring and reasoning
segmentation, REC, and counting benchmarks compared with prior GRPO-based models. Code is available
at https://github.com/yyliu01/GroupRevision.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/reasoning-segmentation|Reasoning Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0636 - From Failure to Feedback - Group Revision Unlocks Hard Cases in Object-Level Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yuyuan, Ji, Yiping, Le, Anjie, Zhu, Jiayuan, Pan, Jiazhen, Peng, Can, Deng, Jiajun, Liu, Fengbei, Wu, Junde

