---
doc_type: short
full_text: sources/1986 - Learning to Refuse - Refusal-Aware Reinforcement Fine-Tuning for Hard-Irrelevant Queries in Video Temporal Grounding.md
---

# 1986. Learning to Refuse: Refusal-Aware Reinforcement Fine-Tuning for Hard-Irrelevant Queries in Video Temporal Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to Refuse: Refusal-Aware Reinforcement Fine-Tuning for Hard-Irrelevant Queries in Video Temporal Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Learning_to_Refuse_Refusal-Aware_Reinforcement_Fine-Tuning_for_Hard-Irrelevant_Queries_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Learning_to_Refuse_Refusal-Aware_Reinforcement_Fine-Tuning_for_Hard-Irrelevant_Queries_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Video Temporal Grounding (VTG) aims to localize a temporal segment in a video corresponding to a
natural language query. However, existing VTG models assume that a relevant segment always exists,
causing them to always predict a target segment even when the query is irrelevant to the video.
While recent approaches attempt to handle irrelevant queries, they can only reject those that are
entirely unrelated to the video and still fail to handle hard-irrelevant queries that are
semantically similar but not actually relevant.To address this, we propose Refusal-Aware
Reinforcement Fine-Tuning (RA-RFT) to effectively refuse hard-irrelevant queries in VTG.Our method
is based on the Group Relative Policy Optimization (GRPO) framework and integrates four reward
objectives--format, refuse-IoU, explain, and query correction--to improve both relevance
discrimination and fine-grained semantic reasoning.In addition, to effectively support RA-RFT, we
construct a Hard-Irrelevant VTG (HI-VTG) dataset, which includes hard-irrelevant queries and their
refusal answers.We demonstrate the effectiveness of our method across various relevance-aware VTG
scenarios, including hard-irrelevant VTG, simply-shuffled RA-VTG, and human-annotated RA-VTG
settings. We also show that the proposed method is scalable by applying it to various LVLM-based VTG
models.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/1986 - Learning to Refuse - Refusal-Aware Reinforcement Fine-Tuning for Hard-Irrelevant Queries in Video Temporal Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Jin-Seop, Lee, SungJoon, Jung, SeongJun, Li, Boyang, Lee, Jee-Hyong

