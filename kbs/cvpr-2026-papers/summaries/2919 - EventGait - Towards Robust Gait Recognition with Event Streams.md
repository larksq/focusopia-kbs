---
doc_type: short
full_text: sources/2919 - EventGait - Towards Robust Gait Recognition with Event Streams.md
---

# 2919. EventGait: Towards Robust Gait Recognition with Event Streams

**Source type:** CVPR 2026 accepted paper
**Paper title:** EventGait: Towards Robust Gait Recognition with Event Streams
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_EventGait_Towards_Robust_Gait_Recognition_with_Event_Streams_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_EventGait_Towards_Robust_Gait_Recognition_with_Event_Streams_CVPR_2026_paper.pdf

## Abstract-backed summary

Gait recognition enables non-intrusive, privacy-preserving identification but suffers in
uncontrolled environments due to illumination and motion sensitivity in conventional cameras. In
this work, we explore gait recognition using event cameras, which offer microsecond temporal
resolution and high dynamic range, naturally capturing robust dynamic cues and suppressing static
noise. Existing event-based approaches typically aggregate event streams into event images over long
time windows, thereby discarding fine-grained motion dynamics critical for gait recognition.
Therefore, we propose EventGait, an end-to-end dual-stream framework that separately models motion
and shape while preserving the advantages of events. Our dynamic stream leverages a Mixture of
Spiking Experts (MoSE) with diverse neuron constants for robust dynamic perception across complex
motion and illumination scenes, while the static stream learns dense shape representations via
Cross-modal Structural Alignment (CroSA) with large vision foundation models. To address the absence
of large-scale event-based gait datasets, we introduce a synthesis pipeline and release two new
benchmarks: SUSTech1K-E and CCGR-Mini-E. Extensive experiments have shown that event-based gait
recognition not only achieves results comparable to camera-based gait recognition under normal
conditions but also significantly outperforms it in low-light scenarios. Our approach sets a new
state of the art on both synthesized and real-world event-based gait benchmarks, highlighting the
robustness and potential of event-driven gait analysis. The code and datasets are released at
https://github.com/QUEAHREN/EventGait.

## Key concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2919 - EventGait - Towards Robust Gait Recognition with Event Streams]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Senyan, Chen, Shuai, Shen, Chuanfu, Liu, Kean, Sun, Zhijing, Cao, Chengzhi, Fu, Xueyang

