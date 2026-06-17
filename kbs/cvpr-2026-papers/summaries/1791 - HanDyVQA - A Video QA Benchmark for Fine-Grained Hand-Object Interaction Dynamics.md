---
doc_type: short
full_text: sources/1791 - HanDyVQA - A Video QA Benchmark for Fine-Grained Hand-Object Interaction Dynamics.md
---

# 1791. HanDyVQA: A Video QA Benchmark for Fine-Grained Hand-Object Interaction Dynamics

**Source type:** CVPR 2026 accepted paper
**Paper title:** HanDyVQA: A Video QA Benchmark for Fine-Grained Hand-Object Interaction Dynamics
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tateno_HanDyVQA_A_Video_QA_Benchmark_for_Fine-Grained_Hand-Object_Interaction_Dynamics_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tateno_HanDyVQA_A_Video_QA_Benchmark_for_Fine-Grained_Hand-Object_Interaction_Dynamics_CVPR_2026_paper.pdf

## Abstract-backed summary

Hand-object interaction (HOI) involves dynamics where human manipulations produce spatio-temporal
effects on objects. However, existing semantic HOI benchmarks focus on either manipulation or
effects at a coarse level, lacking fine-grained spatio-temporal reasoning to capture HOI dynamics.
We introduce HanDyVQA, a fine-grained video QA benchmark that comprehensively covers both the
manipulation and effect aspects of HOI. HanDyVQA comprises six complementary question types (Action,
Process, Objects, Location, State Change, and Object Parts), totaling 11.1K multiple-choice QA
pairs. Collected QA pairs require recognizing manipulation styles, hand/object motions, and
part-level state changes. HanDyVQA also includes 10.3K segmentation masks for Objects and Object
Parts, enabling the evaluation of object/part-level reasoning in video object segmentation. We
evaluated recent video foundation models on our benchmark and found that even the best,
Gemini-2.5-Pro, achieved only 73% accuracy, well below human performance (97%). Further analysis
shows the remaining challenges in spatial relationships, motion, and part-level geometric
understanding. We also found that incorporating explicit HOI cues into visual features improves
performance, providing insights for future HOI-aware models.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1791 - HanDyVQA - A Video QA Benchmark for Fine-Grained Hand-Object Interaction Dynamics]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tateno, Masatoshi, Kato, Gido, Kataoka, Hirokatsu, Sato, Yoichi, Yagi, Takuma

