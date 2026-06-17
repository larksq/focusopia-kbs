---
doc_type: source
venue: CVPR 2026
paper_index: 2954
---

# 2954. Obstruction Reasoning for Robotic Grasping

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiao_Obstruction_Reasoning_for_Robotic_Grasping_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiao_Obstruction_Reasoning_for_Robotic_Grasping_CVPR_2026_paper.pdf
- Authors: Jiao, Runyu, Bortolon, Matteo, Giuliari, Francesco, Fasoli, Alice, Povoli, Sergio, Mei, Guofeng, Wang, Yiming, Poiesi, Fabio
- Local PDF: not downloaded

## Linked summary

- [[summaries/2954 - Obstruction Reasoning for Robotic Grasping]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Successful robotic grasping in cluttered environments not only requires a model to visually ground a
target object but also to reason about obstructions that must be cleared beforehand. While current
vision-language embodied reasoning models show emergent spatial understanding, they remain limited
in terms of obstruction reasoning and accessibility planning. To bridge this gap, we present
UNOGrasp, a learning-based vision-language model capable of performing visually-grounded obstruction
reasoning to infer the sequence of actions needed to unobstruct the path and grasp the target
object. We devise a novel multi-step reasoning process based on obstruction paths originated by the
target object. We anchor each reasoning step with obstruction-aware visual cues to incentivize
reasoning capability. UNOGrasp combines supervised and reinforcement finetuning through verifiable
reasoning rewards. Moreover, we construct UNOBench, a large-scale dataset for both training and
benchmarking, based on MetaGraspNetV2, with over 100k obstruction paths annotated by humans with
obstruction ratios, contact points, and natural-language instructions. Extensive experiments and
real-robot evaluations show that UNOGrasp significantly improves obstruction reasoning and grasp
success across both synthetic and real-world environments, outperforming generalist and proprietary
alternatives.

