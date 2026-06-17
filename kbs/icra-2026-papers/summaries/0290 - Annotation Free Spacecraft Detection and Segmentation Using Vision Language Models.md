---
doc_type: short
full_text: sources/0290 - Annotation Free Spacecraft Detection and Segmentation Using Vision Language Models.md
---

# 0290. Annotation Free Spacecraft Detection and Segmentation Using Vision Language Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Annotation Free Spacecraft Detection and Segmentation Using Vision Language Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.04699v1
- PDF: https://arxiv.org/pdf/2602.04699v1

## Abstract-backed summary

Vision Language Models (VLMs) have demonstrated remarkable performance in open-world zero-shot
visual recognition. However, their potential in space-related applications remains largely
unexplored. In the space domain, accurate manual annotation is particularly challenging due to
factors such as low visibility, illumination variations, and object blending with planetary
backgrounds. Developing methods that can detect and segment spacecraft and orbital targets without
requiring extensive manual labeling is therefore of critical importance. In this work, we propose an
annotation-free detection and segmentation pipeline for space targets using VLMs. Our approach
begins by automatically generating pseudo-labels for a small subset of unlabeled real data with a
pre-trained VLM. These pseudo-labels are then leveraged in a teacher-student label distillation
framework to train lightweight models. Despite the inherent noise in the pseudo-labels, the
distillation process leads to substantial performance gains over direct zero-shot VLM inference.
Experimental evaluations on the SPARK-2024, SPEED+, and TANGO datasets on segmentation tasks
demonstrate consistent improvements in average precision (AP) by up to 10 points. Code and models
are available at https://github.com/giddyyupp/annotation-free-spacecraft-segmentation.

## Key concepts

- [[concepts/challenging-due|Challenging Due]]
- [[concepts/have-demonstrated|Have Demonstrated]]
- [[concepts/open-world|Open World]]
- [[concepts/particularly-challenging|Particularly Challenging]]

## Source note

- [[sources/0290 - Annotation Free Spacecraft Detection and Segmentation Using Vision Language Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Samet Hicsonmez, Jose Sosa, Dan Pineau, Inder Pal Singh, Arunkumar Rathinam, Abd El Rahman Shabayek, Djamila Aouada

