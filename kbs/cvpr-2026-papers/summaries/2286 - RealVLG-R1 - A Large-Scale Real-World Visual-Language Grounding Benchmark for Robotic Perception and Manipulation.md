---
doc_type: short
full_text: sources/2286 - RealVLG-R1 - A Large-Scale Real-World Visual-Language Grounding Benchmark for Robotic Perception and Manipulation.md
---

# 2286. RealVLG-R1: A Large-Scale Real-World Visual-Language Grounding Benchmark for Robotic Perception and Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** RealVLG-R1: A Large-Scale Real-World Visual-Language Grounding Benchmark for Robotic Perception and Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_RealVLG-R1_A_Large-Scale_Real-World_Visual-Language_Grounding_Benchmark_for_Robotic_Perception_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_RealVLG-R1_A_Large-Scale_Real-World_Visual-Language_Grounding_Benchmark_for_Robotic_Perception_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual-language grounding aims to establish semantic correspondences between natural language and
visual entities, enabling models to accurately identify and localize target objects based on textual
instructions. Existing VLG approaches focus on coarse-grained, object-level localization, while
traditional robotic grasping methods rely predominantly on geometric cues and lack language
guidance, which limits their applicability in language-driven manipulation scenarios. To address
these limitations, we propose the RealVLG framework, which integrates the RealVLG-11B dataset and
the RealVLG-R1 model to unify real-world visual-language grounding and grasping tasks. RealVLG-11B
dataset provides multi-granularity annotations including bounding boxes, segmentation masks, grasp
poses, contact points, and human-verified fine-grained language descriptions, covering approximately
165,000 images, over 800 object instances, 1.3 million segmentation, detection, and language
annotations, and roughly 11 billion grasping examples. Building on this dataset, RealVLG-R1 employs
Reinforcement Fine-tuning on pretrained large-scale vision-language models to predict bounding
boxes, segmentation masks, grasp poses, and contact points in a unified manner given natural
language instructions. Experimental results demonstrate that RealVLG supports zero-shot perception
and manipulation in real-world unseen environments, establishing a unified semantic-visual
multimodal benchmark that provides a comprehensive data and evaluation platform for language-driven
robotic perception and grasping policy learning. All data and code are publicly available at
https://github.com/lif314/RealVLG-R1.

## Key concepts

- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/2286 - RealVLG-R1 - A Large-Scale Real-World Visual-Language Grounding Benchmark for Robotic Perception and Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Linfei, Zhang, Lin, Shen, Ying

