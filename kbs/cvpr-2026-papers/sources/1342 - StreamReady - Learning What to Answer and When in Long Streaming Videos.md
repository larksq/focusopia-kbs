---
doc_type: source
venue: CVPR 2026
paper_index: 1342
---

# 1342. StreamReady: Learning What to Answer and When in Long Streaming Videos

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Azad_StreamReady_Learning_What_to_Answer_and_When_in_Long_Streaming_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Azad_StreamReady_Learning_What_to_Answer_and_When_in_Long_Streaming_CVPR_2026_paper.pdf
- Authors: Azad, Shehreen, Vineet, Vibhav, Rawat, Yogesh S
- Local PDF: not downloaded

## Linked summary

- [[summaries/1342 - StreamReady - Learning What to Answer and When in Long Streaming Videos]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

Streaming video understanding often involves time-sensitive scenarios where models need to answer
exactly when the supporting visual evidence appears: answering before the evidence reflects
speculation, answering after it has passed reduces real-time utility. To capture this behavior, we
introduce a readiness-aware formulation of streaming video understanding with the **Answer Readiness
Score (ARS)**, a timing-aware objective with asymmetric early and late penalties. When combined with
correctness, ARS defines an effective accuracy that measures not just whether a model is right, but
whether it answers at the appropriate moment. Building on this formulation, we introduce
**StreamReady**, a framework to unify temporal reasoning with on-time answering through a
lightweight readiness mechanism that decides if sufficient evidence has been observed before
responding. To evaluate this capability, we further introduce **ProReady-QA**, a benchmark with
annotated answer evidence windows and proactive multi-turn questions across local and global
contexts. StreamReady achieves superior performance on ProReady-QA, and consistently outperforms
prior methods across eight additional streaming and offline long-video benchmarks, demonstrating
robust and broadly generalizable video understanding capability.

