---
doc_type: short
full_text: sources/1376 - PAVAS - Physics-Aware Video-to-Audio Synthesis.md
---

# 1376. PAVAS: Physics-Aware Video-to-Audio Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** PAVAS: Physics-Aware Video-to-Audio Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hyun-Bin_PAVAS_Physics-Aware_Video-to-Audio_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hyun-Bin_PAVAS_Physics-Aware_Video-to-Audio_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in Video-to-Audio (V2A) generation have achieved impressive perceptual quality and
temporal synchronization, yet most models remain appearance-driven, capturing visual-acoustic
correlations without considering the physical factors that shape real-world sounds. We present
Physics-Aware Video-to-Audio Synthesis (PAVAS), a method that incorporates physical reasoning into a
latent diffusion-based V2A generation through the Physics-Driven Audio Adapter (Phy-Adapter). The
adapter receives object-level physical parameters estimated by the Physical Parameter Estimator
(PPE), which uses a Vision-Language Model (VLM) to infer the moving-object mass and a
segmentation-based dynamic 3D reconstruction module to recover its motion trajectory for velocity
computation. These physical cues enable the model to synthesize sounds that reflect underlying
physical factors. To assess physical realism, we curate VGG-Impact, a benchmark focusing on
object-object interactions, and introduce Audio-Physics Correlation Coefficient (APCC), an
evaluation metric that measures consistency between physical and auditory attributes. Comprehensive
experiments show that PAVAS produces physically plausible and perceptually coherent audio,
outperforming existing V2A models in both quantitative and qualitative evaluations. Visit
https://physics-aware-video-to-audio-synthesis.github.io.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1376 - PAVAS - Physics-Aware Video-to-Audio Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hyun-Bin, Oh, Takida, Yuhta, Uesaka, Toshimitsu, Oh, Tae-Hyun, Mitsufuji, Yuki

