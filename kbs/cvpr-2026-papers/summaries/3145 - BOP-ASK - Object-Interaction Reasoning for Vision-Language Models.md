---
doc_type: short
full_text: sources/3145 - BOP-ASK - Object-Interaction Reasoning for Vision-Language Models.md
---

# 3145. BOP-ASK: Object-Interaction Reasoning for Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** BOP-ASK: Object-Interaction Reasoning for Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bhat_BOP-ASK_Object-Interaction_Reasoning_for_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bhat_BOP-ASK_Object-Interaction_Reasoning_for_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) have achieved impressive performance on spatial reasoning benchmarks,
yet these evaluations mask critical weaknesses in understanding object interactions. Current
benchmarks test high-level relationships ("left of," "behind", etc.) but ignore fine-grained spatial
understanding needed for real-world applications: precise 3D localization, physical compatibility
between objects, object affordances and multi-step spatial planning. In this work, we present
BOP-ASK, a novel large-scale dataset for object-interaction reasoning for both training and
benchmarking. Our data generation pipeline leverages 6D object poses from the Benchmark for Object
Pose Estimation (BOP) datasets from which we derive fine-grained annotations such as grasp poses,
referred object poses, path planning trajectories, relative spatial and depth relationships, and
object-to-object relationships. BOP-ASK comprises over 150k images and 33M question-answer pairs
spanning six tasks (four novel), providing a rich resource for training and evaluating VLMs. We
evaluate proprietary and open-sourced VLMs, and conduct human evaluations on BOP-ASK-core, a
contributed test benchmark. We also release BOP-ASK-lab, an out-of-distribution benchmark with
images not sourced from BOP, enabling testing of generalization. Our experiments demonstrate that
models trained on BOP-ASK outperform baselines and exhibit emergent capabilities such as precise
object and grasp pose estimation, trajectory planning, and fine-grained object-centric spatial
reasoning in cluttered environments. Project website: https://bop-ask.github.io/

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3145 - BOP-ASK - Object-Interaction Reasoning for Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bhat, Vineet, Kim, Sungsu, Blukis, Valts, Heinrich, Greg, Krishnamurthy, Prashanth, Karri, Ramesh, Birchfield, Stan, Khorrami, Farshad, Tremblay, Jonathan

