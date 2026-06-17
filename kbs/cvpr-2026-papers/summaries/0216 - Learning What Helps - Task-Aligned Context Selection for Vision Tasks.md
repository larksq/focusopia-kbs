---
doc_type: short
full_text: sources/0216 - Learning What Helps - Task-Aligned Context Selection for Vision Tasks.md
---

# 0216. Learning What Helps: Task-Aligned Context Selection for Vision Tasks

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning What Helps: Task-Aligned Context Selection for Vision Tasks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_Learning_What_Helps_Task-Aligned_Context_Selection_for_Vision_Tasks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Learning_What_Helps_Task-Aligned_Context_Selection_for_Vision_Tasks_CVPR_2026_paper.pdf

## Abstract-backed summary

Humans often resolve visual uncertainty by comparing an image with relevant examples, but ViTs lack
the ability to identify which examples would improve their predictions. We present Task-Aligned
Context Selection (TACS), a framework that learns to select paired examples which truly improve task
performance rather than those that merely appear similar. TACS jointly trains a selector network
with the task model through a hybrid optimization scheme combining gradient-based supervision and
reinforcement learning, making retrieval part of the learning objective. By aligning selection with
task rewards, TACS enables discriminative models to discover which contextual examples genuinely
help. Across 18 datasets covering fine-grained recognition, medical image classification, and
medical image segmentation, TACS consistently outperforms similarity-based retrieval, particularly
in challenging or data-limited settings.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]

## Source note

- [[sources/0216 - Learning What Helps - Task-Aligned Context Selection for Vision Tasks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Jingyu, Konuk, Emir, Strand, Fredrik, Matsoukas, Christos, Smith, Kevin

