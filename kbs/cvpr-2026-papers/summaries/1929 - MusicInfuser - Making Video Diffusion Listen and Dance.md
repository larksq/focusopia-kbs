---
doc_type: short
full_text: sources/1929 - MusicInfuser - Making Video Diffusion Listen and Dance.md
---

# 1929. MusicInfuser: Making Video Diffusion Listen and Dance

**Source type:** CVPR 2026 accepted paper
**Paper title:** MusicInfuser: Making Video Diffusion Listen and Dance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hong_MusicInfuser_Making_Video_Diffusion_Listen_and_Dance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hong_MusicInfuser_Making_Video_Diffusion_Listen_and_Dance_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce MusicInfuser, an approach that aligns pre-trained text-to-video diffusion models to
generate high-quality dance videos synchronized with specified music tracks. Rather than training a
multimodal audio-video or audio-motion model from scratch, our method demonstrates how existing
video diffusion models can be efficiently adapted to align with musical inputs. We propose a novel
layer-wise adaptability criterion based on a guidance-inspired constructive influence function to
select adaptable layers, significantly reducing training costs while preserving rich prior
knowledge, even with limited, specialized datasets. Experiments show that MusicInfuser effectively
bridges the gap between music and video, generating novel and diverse dance movements that respond
dynamically to music. Furthermore, our framework generalizes well to unseen music tracks, longer
video sequences, and unconventional subjects, outperforming baseline models in consistency and
synchronization. All of this is achieved without requiring motion data, with training completed on a
single GPU within a day.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1929 - MusicInfuser - Making Video Diffusion Listen and Dance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hong, Susung, Kemelmacher-Shlizerman, Ira, Curless, Brian, Seitz, Steven M.

