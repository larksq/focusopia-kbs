---
doc_type: source
venue: CVPR 2026
paper_index: 3115
---

# 3115. HoloCine: Holistic Generation of Cinematic Multi-Shot Long Video Narratives

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Meng_HoloCine_Holistic_Generation_of_Cinematic_Multi-Shot_Long_Video_Narratives_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Meng_HoloCine_Holistic_Generation_of_Cinematic_Multi-Shot_Long_Video_Narratives_CVPR_2026_paper.pdf
- Authors: Meng, Yihao, Ouyang, Hao, Yu, Yue, Wang, Qiuyu, Wang, Wen, Cheng, Ka Leong, Wang, Hanlin, Ma, Shuailei, Li, Yixuan, Chen, Cheng, Zeng, Yanhong, Zhu, Xing, Shen, Yujun, Qu, Huamin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3115 - HoloCine - Holistic Generation of Cinematic Multi-Shot Long Video Narratives]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-reasoning|Video Reasoning]]

## Abstract

State-of-the-art text-to-video models excel at generating isolated clips but fall short of creating
the coherent, multi-shot narratives, which are the essence of storytelling. We bridge this
"narrative gap" with HoloCine, a model that generates entire scenes holistically to ensure global
consistency from the first shot to the last. Our architecture achieves precise directorial control
through a Window Cross-Attention mechanism that localizes text prompts to specific shots, while a
Sparse Inter-Shot Self-Attention pattern (dense within shots but sparse between them) ensures the
efficiency required for minute-scale generation. Beyond setting a new state-of-the-art in narrative
coherence, HoloCine develops remarkable emergent abilities: a persistent memory for characters and
scenes, and an intuitive grasp of cinematic techniques. Our work marks a pivotal shift from clip
synthesis towards automated filmmaking, making end-to-end cinematic creation a tangible future.

