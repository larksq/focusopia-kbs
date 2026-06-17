---
doc_type: short
full_text: sources/1577 - RS-SSM - Refining Forgotten Specifics in State Space Model for Video Semantic Segmentation.md
---

# 1577. RS-SSM: Refining Forgotten Specifics in State Space Model for Video Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** RS-SSM: Refining Forgotten Specifics in State Space Model for Video Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_RS-SSM_Refining_Forgotten_Specifics_in_State_Space_Model_for_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_RS-SSM_Refining_Forgotten_Specifics_in_State_Space_Model_for_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, state space models have demonstrated efficient video segmentation through
linear-complexity state space compression. However, Video Semantic Segmentation (VSS) requires
pixel-level spatiotemporal modeling capabilities to maintain temporal consistency in segmentation of
semantic objects. While state space models can preserve common semantic information during state
space compression, the fixed-size state space inevitably forgets specific information, which limits
the models' capability for pixel-level segmentation. To tackle the above issue, we proposed a
Refining Specifics State Space Model approach (RS-SSM) for video semantic segmentation, which
performs complementary refining of forgotten spatiotemporal specifics. Specifically, a Channel-wise
Amplitude Perceptron (CwAP) is designed to extract and align the distribution characteristics of
specific information in the state space. Besides, a Forgetting Gate Information Refiner (FGIR) is
proposed to adaptively invert and refine the forgetting gate matrix in the state space model based
on the specific information distribution. Consequently, our RS-SSM leverages the inverted forgetting
gate to complementarily refine the specific information forgotten during state space compression,
thereby enhancing the model's capability for spatiotemporal pixel-level segmentation. Extensive
experiments on four VSS benchmarks demonstrate that our RS-SSM achieves state-of-the-art performance
while maintaining high computational efficiency. The code is available at
https://github.com/zhoujiahuan1991/CVPR2026-RS-SSM.

## Key concepts

- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1577 - RS-SSM - Refining Forgotten Specifics in State Space Model for Video Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Kai, Cui, Zhenyu, Zang, Zehua, Zhou, Jiahuan

