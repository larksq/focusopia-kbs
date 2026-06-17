---
doc_type: short
full_text: sources/3297 - WOD-E2E - Waymo Open Dataset for End-to-End Driving in Challenging Long-tail Scenarios.md
---

# 3297. WOD-E2E: Waymo Open Dataset for End-to-End Driving in Challenging Long-tail Scenarios

**Source type:** CVPR 2026 accepted paper
**Paper title:** WOD-E2E: Waymo Open Dataset for End-to-End Driving in Challenging Long-tail Scenarios
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_WOD-E2E_Waymo_Open_Dataset_for_End-to-End_Driving_in_Challenging_Long-tail_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_WOD-E2E_Waymo_Open_Dataset_for_End-to-End_Driving_in_Challenging_Long-tail_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-based end-to-end (E2E) driving has garnered interest in the research community due to its
scalability and synergy with multimodal large language models (MLLMs). However, current E2E driving
benchmarks primarily feature nominal scenarios paired with existing open-loop evaluation metrics
that fall short in capturing the multimodal nature of driving or effectively evaluating performance
in long-tail scenarios. To address these gaps, we introduce the Waymo Open Dataset for End-to-End
Driving (WOD-E2E). WOD-E2E contains 4,021 driving segments (approximately 12 hours), specifically
curated for challenging long-tail scenarios that are rare in daily life with an occurring frequency
of less than 0.03%. Each segment in WOD-E2E includes the high-level routing information, ego states,
and 360-degree camera views from 8 surrounding cameras. To evaluate E2E driving performance on these
long-tail situations, we propose a novel open-loop evaluation metric: Rater Feedback Score (RFS).
Unlike conventional distance-based metrics, RFS measures how closely a predicted trajectory matches
rater-annotated trajectory preference labels. WOD-E2E includes rater preference labels for
validation, and a separate held out test set is used for the 2025 WOD-E2E Challenge benchmark
leaderboard.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/continual-learning|Continual Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/3297 - WOD-E2E - Waymo Open Dataset for End-to-End Driving in Challenging Long-tail Scenarios]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Runsheng, Lin, Hubert, Jeon, Wonseok, Feng, Hao, Zou, Yuliang, Sun, Liting, Gorman, John, Tolstaya, Kate, Tang, Sarah, White, Brandyn, Sapp, Ben, Tan, Mingxing, Hwang, Jyh-Jing, Anguelov, Dragomir

