---
doc_type: short
full_text: sources/1309 - WeaveTime - Streaming from Earlier Frames into Emergent Memory in VideoLLMs.md
---

# 1309. WeaveTime: Streaming from Earlier Frames into Emergent Memory in VideoLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** WeaveTime: Streaming from Earlier Frames into Emergent Memory in VideoLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_WeaveTime_Streaming_from_Earlier_Frames_into_Emergent_Memory_in_VideoLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_WeaveTime_Streaming_from_Earlier_Frames_into_Emergent_Memory_in_VideoLLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in Multimodal Large Language Models have greatly improved visual understanding and
reasoning, yet their quadratic attention and offline training protocols make them ill-suited for
streaming settings where frames arrive sequentially and future observations are inaccessible. We
diagnose a core limitation of current Video-LLMs, namely Time-Agnosticism, in which videos are
treated as an unordered bag of evidence rather than a causally ordered sequence, yielding two
failures in streams: temporal order ambiguity, in which the model cannot follow or reason over the
correct chronological order, and past-current focus blindness where it fails to distinguish present
observations from accumulated history. We present WeaveTime, a simple, efficient, and model-agnostic
framework that first teaches order and then uses order. We introduce a lightweight Temporal
Reconstruction objective--our Streaming Order Perception enhancement--that instills order-aware
representations with minimal finetuning and no specialized streaming data. At inference, a
Past-Current Dynamic Focus Cache performs uncertainty-triggered, coarse-to-fine retrieval, expanding
history only when needed. Plugged into exsiting Video-LLM without architectural changes, WeaveTime
delivers consistent gains on representative streaming benchmarks, improving accuracy while reducing
latency. These results establish WeaveTime as a practical path toward time-aware stream Video-LLMs
under strict online, time-causal constraints. Code and weights will be made publicly available.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]

## Source note

- [[sources/1309 - WeaveTime - Streaming from Earlier Frames into Emergent Memory in VideoLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yulin, Shi, Cheng, Yang, Sibei

