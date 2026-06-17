---
doc_type: short
full_text: sources/0667 - FoleyDirector - Fine-Grained Temporal Steering for Video-to-Audio Generation via Structured Scripts.md
---

# 0667. FoleyDirector: Fine-Grained Temporal Steering for Video-to-Audio Generation via Structured Scripts

**Source type:** CVPR 2026 accepted paper
**Paper title:** FoleyDirector: Fine-Grained Temporal Steering for Video-to-Audio Generation via Structured Scripts
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_FoleyDirector_Fine-Grained_Temporal_Steering_for_Video-to-Audio_Generation_via_Structured_Scripts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_FoleyDirector_Fine-Grained_Temporal_Steering_for_Video-to-Audio_Generation_via_Structured_Scripts_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Video-to-Audio (V2A) methods have achieved remarkable progress, enabling the synthesis of
realistic, high-quality audio. However, they struggle with fine-grained temporal control in
multi-event scenarios or when visual cues are insufficient, such as small regions, off-screen
sounds, or occluded/partially visible objects.In this paper, we propose FoleyDirector, a framework
that, for the first time, enables precise temporal guidance in DiT-based V2A generation while
preserving the base model's audio quality and allowing seamless switching between V2A generation and
temporally controlled synthesis. FoleyDirector introduces Structured Temporal Scripts(STS), a set of
captions corresponding to short temporal segments, to provide richer temporal information. These
features are integrated via the Script-Guided Temporal Fusion Module, which employs Temporal Script
Attention to fuse STS features coherently. To handle complex multi-event scenarios, we further
propose Bi-Frame Sound Synthesis, enabling parallel in-frame and out-of-frame audio generation and
improving controllability.To support training and evaluation, we construct the DirectorSound dataset
and introduce VGGSound-Director and DirectorBench. Experiments demonstrate that FoleyDirector
substantially enhances temporal controllability while maintaining high audio fidelity, empowering
users to act as Foley directors and advancing V2A toward more expressive and controllable.

## Key concepts

- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0667 - FoleyDirector - Fine-Grained Temporal Steering for Video-to-Audio Generation via Structured Scripts]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, You, Zhou, Dewei, Ma, Fan, Li, Fu, He, Dongliang, Yang, Yi

