---
doc_type: short
full_text: sources/2880 - Detect Anything via Next Point Prediction.md
---

# 2880. Detect Anything via Next Point Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Detect Anything via Next Point Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Detect_Anything_via_Next_Point_Prediction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Detect_Anything_via_Next_Point_Prediction_CVPR_2026_paper.pdf

## Abstract-backed summary

Object detection has long been dominated by traditional coordinate regression-based models, such as
YOLO, DETR, and Grounding DINO. Although recent efforts have attempted to leverage MLLMs to tackle
this task, they face challenges like low recall rate, duplicate predictions, coordinate
misalignment, etc. In this work, we bridge this gap and propose Rex-Omni, a 3B-scale MLLM that
achieves state-of-the-art object perception performance. On benchmarks like COCO and LVIS, Rex-Omni
attains performance comparable to or exceeding regression-based models (e.g., DINO, Grounding DINO)
in a zero-shot setting. This is enabled by three key designs: 1) Task Formulation: we use special
tokens to represent quantized coordinates from 0 to 999, reducing the model's learning difficulty
and improving token efficiency for coordinate prediction; 2) Data Engines: we construct multiple
data engines to generate high-quality grounding, referring, and pointing data, providing
semantically rich supervision for training; 3) Training Pipelines: we employ a two-stage training
process, combining supervised fine-tuning on 22 million data with GRPO-based reinforcement
post-training. This RL post-training leverages geometry-aware rewards to effectively bridge the
discrete-to-continuous coordinate prediction gap, improve box accuracy, and mitigate undesirable
behaviors like duplicate predictions that stem from the teacher-guided nature of the initial SFT
stage. Beyond conventional detection, Rex-Omni's inherent language understanding enables versatile
capabilities such as object referring, pointing, visual prompting, GUI grounding, spatial referring,
OCR and key-pointing, all systematically evaluated on dedicated benchmarks. We believe that Rex-Omni
paves the way for more versatile and language-aware visual perception systems.

## Key concepts

- [[concepts/gui-grounding|GUI Grounding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/2880 - Detect Anything via Next Point Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Qing, Huo, Junan, Chen, Xingyu, Xiong, Yuda, Zeng, Zhaoyang, Chen, Yihao, Ren, Tianhe, Yu, Junzhi, Zhang, Lei

