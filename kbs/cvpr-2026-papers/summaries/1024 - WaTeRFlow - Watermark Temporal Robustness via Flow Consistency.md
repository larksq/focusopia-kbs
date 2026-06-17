---
doc_type: short
full_text: sources/1024 - WaTeRFlow - Watermark Temporal Robustness via Flow Consistency.md
---

# 1024. WaTeRFlow: Watermark Temporal Robustness via Flow Consistency

**Source type:** CVPR 2026 accepted paper
**Paper title:** WaTeRFlow: Watermark Temporal Robustness via Flow Consistency
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_WaTeRFlow_Watermark_Temporal_Robustness_via_Flow_Consistency_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeong_WaTeRFlow_Watermark_Temporal_Robustness_via_Flow_Consistency_CVPR_2026_paper.pdf

## Abstract-backed summary

Image watermarking supports authenticity and provenance, yet many schemes are still easy to bypass
with various distortions and powerful generative edits. Deep learning-based watermarking has
improved robustness to diffusion-based image editing, but a gap remains when a watermarked image is
converted to video by image-to-video (I2V), in which per-frame watermark detection weakens. I2V has
quickly advanced from short, jittery clips to multi-second, temporally coherent scenes, and it now
serves not only content creation but also world-modeling and simulation workflows, making
cross-modal watermark recovery crucial. We present WaTeRFlow, a framework tailored for robustness
under I2V. It consists of (i) FUSE (Flow-guided Unified Synthesis Engine), which exposes the
encoder-decoder to realistic distortions via instruction-driven edits and a fast video diffusion
proxy during training, (ii) optical-flow warping with a Temporal Consistency Loss (TCL) that
stabilizes per-frame predictions, and (iii) a semantic preservation loss that maintains the
conditioning signal. Experiments across representative I2V models show accurate watermark recovery
from frames, with higher first-frame and per-frame bit accuracy and resilience when various
distortions are applied before or after video generation.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/1024 - WaTeRFlow - Watermark Temporal Robustness via Flow Consistency]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jeong, Utae, In, Sumin, Ryu, Hyunju, Choi, Jaewan, Yang, Feng, Jeong, Jongheon, Kim, Seungryong, Kim, Sangpil

