---
doc_type: source
venue: CVPR 2026
paper_index: 2952
---

# 2952. Seeing the Scene Matters: Revealing Forgetting in Video Understanding Models with a Scene-Aware Long-Video Benchmark

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Seeing_the_Scene_Matters_Revealing_Forgetting_in_Video_Understanding_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Seeing_the_Scene_Matters_Revealing_Forgetting_in_Video_Understanding_Models_CVPR_2026_paper.pdf
- Authors: Chen, Seng Nam, Chen, Hao, Ho, Chenglam, Mao, Xinyu, Wang, Jinping, Zhang, Yu, Li, Chao
- Local PDF: not downloaded

## Linked summary

- [[summaries/2952 - Seeing the Scene Matters - Revealing Forgetting in Video Understanding Models with a Scene-Aware Long-Video Benchmark]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Long video understanding (LVU) remains a core challenge in multimodal learning. Although recent
vision-language models (VLMs) have made notable progress, existing benchmarks mainly focus on either
fine-grained perception or coarse summarization, offering limited insight into temporal
understanding over long contexts. In this work, we define a scene as a coherent segment of a video
in which both visual and semantic contexts remain consistent, aligning with human perception. This
leads us to a key question: Can current VLMs reason effectively over long, scene-level contexts? To
answer this, we introduce a new benchmark, SceneBench, designed to provide scene-level challenges.
Our evaluation reveals a sharp drop in accuracy when VLMs attempt to answer scene-level questions,
indicating significant forgetting of long-range context. To further validate these findings, we
propose Scene Retrieval-Augmented Generation (Scene-RAG), which constructs a dynamic scene memory by
retrieving and integrating relevant context across scenes. Scene-RAG improves VLM performance by
+2.50%, confirming that current models still struggle with long-context retention. We hope
SceneBench will encourage future research toward VLMs with more robust, human-like video
comprehension.

