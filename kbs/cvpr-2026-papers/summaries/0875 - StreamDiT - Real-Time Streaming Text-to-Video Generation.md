---
doc_type: short
full_text: sources/0875 - StreamDiT - Real-Time Streaming Text-to-Video Generation.md
---

# 0875. StreamDiT: Real-Time Streaming Text-to-Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** StreamDiT: Real-Time Streaming Text-to-Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kodaira_StreamDiT_Real-Time_Streaming_Text-to-Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kodaira_StreamDiT_Real-Time_Streaming_Text-to-Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, great progress has been achieved in text-to-video (T2V) generation by scaling
transformer-based diffusion models to billions of parameters, which can generate high-quality
videos. However, existing models typically produce only short clips offline, restricting their use
cases in interactive and real-time applications. This paper addresses these challenges by proposing
StreamDiT, a streaming video generation model. StreamDiT training is based on flow matching by
adding a moving buffer. We design mixed training with different partitioning schemes of buffered
frames to boost both content consistency and visual quality. StreamDiT modeling is based on adaLN
DiT with varying time embedding and window attention. To practice the proposed method, we train a
StreamDiT model with 4B parameters. In addition, we propose a multistep distillation method tailored
for StreamDiT. Sampling distillation is performed in each segment of a chosen partitioning scheme.
After distillation, the total number of function evaluations (NFEs) is reduced to the number of
chunks in a buffer. Finally, our distilled model reaches real-time performance at 16 FPS on one GPU,
which can generate video streams at 512p resolution. We evaluate our method through both
quantitative metrics and human evaluation. Our model enables real-time applications, e.g. streaming
generation, interactive generation, and video-to-video.

## Key concepts

- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0875 - StreamDiT - Real-Time Streaming Text-to-Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kodaira, Akio, Hou, Tingbo, Hou, Ji, Georgopoulos, Markos, Juefei-Xu, Felix, Tomizuka, Masayoshi, Zhao, Yue

