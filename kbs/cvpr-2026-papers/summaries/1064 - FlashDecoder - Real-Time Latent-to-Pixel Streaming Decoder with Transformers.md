---
doc_type: short
full_text: sources/1064 - FlashDecoder - Real-Time Latent-to-Pixel Streaming Decoder with Transformers.md
---

# 1064. FlashDecoder: Real-Time Latent-to-Pixel Streaming Decoder with Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlashDecoder: Real-Time Latent-to-Pixel Streaming Decoder with Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_FlashDecoder_Real-Time_Latent-to-Pixel_Streaming_Decoder_with_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_FlashDecoder_Real-Time_Latent-to-Pixel_Streaming_Decoder_with_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Real-time video generation demands fast decoding as much as fast denoising, yet current latent video
diffusion models rely on 3D convolutional decoders that are slow and memory-intensive at high
resolutions or for long video. We introduce FlashDecoder, a fast, memory-efficient pure-Transformer
video decoder that decodes latents to pixels frame by frame. At each step, the current frame attends
only to a fixed-size window of past frames through a rolling KV cache. The fixed temporal window
keeps decoding fast and memory bounded regardless of video length, enabling constant-latency
streaming. Because frames are processed sequentially, temporal causality is enforced without
explicit attention masks, enabling training at resolutions up to 1080p and matching the
reconstruction quality of convolutional decoders. On the Wan2.1 and Wan2.2 latent spaces,
FlashDecoder matches each convolutional decoder in reconstruction quality (e.g., 41.55 vs. 41.49 dB
PSNR at 1080p) while decoding 3.6x-4.7x faster with up to 11x less memory on a single H100 GPU. With
architecture-aware inference optimizations, the speedup widens to 12x.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1064 - FlashDecoder - Real-Time Latent-to-Pixel Streaming Decoder with Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Minguk, Kwak, Suha

