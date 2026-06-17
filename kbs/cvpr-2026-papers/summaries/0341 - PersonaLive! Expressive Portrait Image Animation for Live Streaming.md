---
doc_type: short
full_text: sources/0341 - PersonaLive! Expressive Portrait Image Animation for Live Streaming.md
---

# 0341. PersonaLive! Expressive Portrait Image Animation for Live Streaming

**Source type:** CVPR 2026 accepted paper
**Paper title:** PersonaLive! Expressive Portrait Image Animation for Live Streaming
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_PersonaLive_Expressive_Portrait_Image_Animation_for_Live_Streaming_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_PersonaLive_Expressive_Portrait_Image_Animation_for_Live_Streaming_CVPR_2026_paper.pdf

## Abstract-backed summary

Current diffusion-based portrait animation models predominantly focus on enhancing visual quality
and expression realism, while overlooking generation latency and real-time performance, which
restricts their application range in the live streaming scenario. We propose PersonaLive, a novel
diffusion-based framework towards streaming real-time portrait animation with multi-stage training
recipes. Specifically, we first adopt hybrid implicit signals, namely implicit facial
representations and 3D implicit keypoints, to achieve expressive image-level motion control. Then, a
fewer-step appearance distillation strategy is proposed to eliminate appearance redundancy in the
denoising process, greatly improving inference efficiency. Finally, we introduce an autoregressive
micro-chunk streaming generation paradigm equipped with a sliding training strategy and a historical
keyframe mechanism to enable low-latency and stable long-term video generation. Extensive
experiments demonstrate that PersonaLive achieves state-of-the-art performance with up to
**7-22**xspeedup over prior diffusion-based portrait animation models. The code will be publicly
available.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0341 - PersonaLive! Expressive Portrait Image Animation for Live Streaming]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zhiyuan, Pun, Chi-Man, Fang, Chen, Wang, Jue, Cun, Xiaodong

