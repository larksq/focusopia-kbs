---
doc_type: short
full_text: sources/3121 - Color When It Counts - Grayscale-Guided Online Triggering for Always-On Streaming Video Sensing.md
---

# 3121. Color When It Counts: Grayscale-Guided Online Triggering for Always-On Streaming Video Sensing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Color When It Counts: Grayscale-Guided Online Triggering for Always-On Streaming Video Sensing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Color_When_It_Counts_Grayscale-Guided_Online_Triggering_for_Always-On_Streaming_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Color_When_It_Counts_Grayscale-Guided_Online_Triggering_for_Always-On_Streaming_CVPR_2026_paper.pdf

## Abstract-backed summary

Always-on sensing is essential for next-generation edge/wearable AI systems, yet continuous
high-fidelity RGB video capture remains prohibitively expensive for resource-constrained mobile and
edge platforms. We present a new paradigm for efficient streaming video understanding:
grayscale-always, color-on-demand. Through preliminary studies, we discover that color is not always
necessary. Sparse RGB frames suffice for comparable performance when temporal structure is preserved
via continuous grayscale streams. Building on this insight, we propose ColorTrigger, an online
training-free trigger that selectively activates color capture based on windowed grayscale affinity
analysis. Designed for real-time edge deployment, ColorTrigger uses lightweight quadratic
programming to detect chromatic redundancy causally, coupled with credit-budgeted control and
dynamic token routing to jointly reduce sensing and inference costs. On streaming video
understanding benchmarks, ColorTrigger achieves 91.6% of full-color baseline performance while using
only 8.1% RGB frames, demonstrating substantial color redundancy in natural videos and enabling
practical always-on video sensing on resource-constrained devices.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/3121 - Color When It Counts - Grayscale-Guided Online Triggering for Always-On Streaming Video Sensing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Weitong, Zhang, Hang, Huang, Yukai, Sun, Shitong, Deng, Jiankang, Xu, Songcen, Song, Jifei, Zhang, Zhensong

