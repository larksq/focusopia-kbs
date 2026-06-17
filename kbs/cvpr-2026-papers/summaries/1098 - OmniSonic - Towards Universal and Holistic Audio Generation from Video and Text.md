---
doc_type: short
full_text: sources/1098 - OmniSonic - Towards Universal and Holistic Audio Generation from Video and Text.md
---

# 1098. OmniSonic: Towards Universal and Holistic Audio Generation from Video and Text

**Source type:** CVPR 2026 accepted paper
**Paper title:** OmniSonic: Towards Universal and Holistic Audio Generation from Video and Text
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pian_OmniSonic_Towards_Universal_and_Holistic_Audio_Generation_from_Video_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pian_OmniSonic_Towards_Universal_and_Holistic_Audio_Generation_from_Video_and_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we propose Universal Holistic Audio Generation (UniHAGen), a task for synthesizing
comprehensive auditory scenes that include both on-screen and off-screen sounds across diverse
domains (e.g., ambient events, musical instruments, and human speech). Prior video-conditioned audio
generation models typically focus on producing on-screen environmental sounds that correspond to
visible sounding events, neglecting off-screen auditory events. While recent holistic joint
text-video-to-audio generation models aim to produce auditory scenes with both on- and off-screen
sound but they are limited to non-speech sounds, lacking the ability to generate or integrate human
speech. To overcome these limitations, we introduce OmniSonic, a flow-matching-based diffusion
framework jointly conditioned on video and text. It features a TriAttn-DiT architecture that
performs three cross-attention operations to process on-screen environmental sound, off-screen
environmental sound, and speech conditions simultaneously, with a Mixture-of-Experts (MoE) gating
mechanism that adaptively balances their contributions during generation. Furthermore, we construct
UniHAGen-Bench, a new benchmark with over one thousand samples covering three representative
on/off-screen speech-environment scenarios. Extensive experiments show that OmniSonic consistently
outperforms state-of-the-art approaches on both objective metrics and human evaluations,
establishing a strong baseline for universal and holistic audio generation. Project page:
https://weiguopian.github.io/OmniSonic_webpage/

## Key concepts

- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1098 - OmniSonic - Towards Universal and Holistic Audio Generation from Video and Text]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pian, Weiguo, Kushwaha, Saksham Singh, Chen, Zhimin, Deng, Shijian, Wang, Kai, Guo, Yunhui, Tian, Yapeng

