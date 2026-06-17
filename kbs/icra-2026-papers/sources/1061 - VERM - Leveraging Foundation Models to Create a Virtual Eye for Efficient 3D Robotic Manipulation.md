---
doc_type: source
venue: ICRA 2026
paper_index: 1061
---

# 1061. VERM: Leveraging Foundation Models to Create a Virtual Eye for Efficient 3D Robotic Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2512.16724v1
- PDF: https://arxiv.org/pdf/2512.16724v1
- Authors: Yixiang Chen, Yan Huang, Keji He, Peiyan Li, Liang Wang
- Local PDF: not downloaded

## Linked summary

- [[summaries/1061 - VERM - Leveraging Foundation Models to Create a Virtual Eye for Efficient 3D Robotic Manipulation]]

## Concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/point-cloud|Point Cloud]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

When performing 3D manipulation tasks, robots have to execute action planning based on perceptions
from multiple fixed cameras. The multi-camera setup introduces substantial redundancy and irrelevant
information, which increases computational costs and forces the model to spend extra training time
extracting crucial task-relevant details. To filter out redundant information and accurately extract
task-relevant features, we propose the VERM (Virtual Eye for Robotic Manipulation) method,
leveraging the knowledge in foundation models to imagine a virtual task-adaptive view from the
constructed 3D point cloud, which efficiently captures necessary information and mitigates
occlusion. To facilitate 3D action planning and fine-grained manipulation, we further design a
depth-aware module and a dynamic coarse-to-fine procedure. Extensive experimental results on both
simulation benchmark RLBench and real-world evaluations demonstrate the effectiveness of our method,
surpassing previous state-of-the-art methods while achieving 1.89x speedup in training time and
1.54x speedup in inference speed. More results can be found on our project website at
https://verm-ral.github.io .

