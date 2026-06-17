---
doc_type: short
full_text: sources/1481 - AudioAvatar - Personalized Audio-driven Whole-body Talking Avatars.md
---

# 1481. AudioAvatar: Personalized Audio-driven Whole-body Talking Avatars

**Source type:** CVPR 2026 accepted paper
**Paper title:** AudioAvatar: Personalized Audio-driven Whole-body Talking Avatars
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_AudioAvatar_Personalized_Audio-driven_Whole-body_Talking_Avatars_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_AudioAvatar_Personalized_Audio-driven_Whole-body_Talking_Avatars_CVPR_2026_paper.pdf

## Abstract-backed summary

Prior expressive whole-body conversational avatar systems map audio to parametric poses and then
render, creating a lossy bottleneck where quantization, retargeting, and tracking errors accumulate.
This degrades audio-motion synchronization and suppresses micro-articulations critical for
realism--such as bilabial closures, cheek inflation, nasolabial motion, blinks, and fine hand
gestures--especially under single-image personalization. We propose an end-to-end framework that
builds a full-body, photorealistic conversational avatar from a single image and drives it directly
from audio, bypassing intermediate pose prediction. The avatar is modeled as a particle-based
deformation field of 3D Gaussian primitives in a canonical space, with an audio-conditioned dynamics
module that outputs per-particle trajectories for face, hands, and body, enabling localized
high-frequency control with globally coherent motion. A splat-based differentiable renderer
preserves identity, texture, and photo realism, while feature-level distillation from a large
audio-driven video diffusion model and weak supervision from synthetic audio-conditioned clips
further improve synchronization and natural expressivity. Joint photometric and temporal objectives
shape the audio-conditioned deformation and rendering. Experiments across diverse speakers show
improved lip-audio sync, fine facial detail, and conversational gesture naturalness over pose-driven
baselines.

## Key concepts

- [[concepts/personalized-image-generation|Personalized Image Generation]]
- [[concepts/talking-face-generation|Talking Face Generation]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/1481 - AudioAvatar - Personalized Audio-driven Whole-body Talking Avatars]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Seungeun, Moon, SeungJun, Lew, Hah Min, Kang, Ji-Su, Park, Gyeong-Moon

