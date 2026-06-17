---
doc_type: source
venue: CVPR 2026
paper_index: 652
---

# 0652. Streaming Video Instruction Tuning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xia_Streaming_Video_Instruction_Tuning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xia_Streaming_Video_Instruction_Tuning_CVPR_2026_paper.pdf
- Authors: Xia, Jiaer, Chen, Peixian, Zhang, Mengdan, Sun, Xing, Zhou, Kaiyang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0652 - Streaming Video Instruction Tuning]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

We present Streamo, a real-time streaming video LLM that serves as a general-purpose interactive
assistant. Unlike existing online video models that focus narrowly on question answering or
captioning, Streamo performs a broad spectrum of streaming video tasks, including real-time
narration, action understanding, event captioning, temporal event grounding, and time-sensitive
question answering. To develop such versatility, we construct Streamo-Instruct-465K, a large-scale
instruction-following dataset tailored for streaming video understanding. The dataset covers diverse
temporal contexts and multi-task supervision, enabling unified training across heterogeneous
streaming tasks. After training end-to-end on the instruction-following dataset through a
streamlined pipeline, Streamo exhibits strong temporal reasoning, responsive interaction, and broad
generalization across a variety of streaming benchmarks. Extensive experiments show that Streamo
bridges the gap between offline video perception models and real-time multimodal assistants, making
a step toward unified, intelligent video understanding in continuous video streams.

