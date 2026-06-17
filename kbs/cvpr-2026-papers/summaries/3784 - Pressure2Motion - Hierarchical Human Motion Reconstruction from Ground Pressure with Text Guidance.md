---
doc_type: short
full_text: sources/3784 - Pressure2Motion - Hierarchical Human Motion Reconstruction from Ground Pressure with Text Guidance.md
---

# 3784. Pressure2Motion: Hierarchical Human Motion Reconstruction from Ground Pressure with Text Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Pressure2Motion: Hierarchical Human Motion Reconstruction from Ground Pressure with Text Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Pressure2Motion_Hierarchical_Human_Motion_Reconstruction_from_Ground_Pressure_with_Text_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Pressure2Motion_Hierarchical_Human_Motion_Reconstruction_from_Ground_Pressure_with_Text_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Pressure2Motion, a novel motion capture algorithm that reconstructs human motion from a
ground pressure sequence and text prompt. At inference time, Pressure2Motion requires only a
pressure mat, eliminating the need for specialized lighting setups, cameras, or wearable devices,
making it suitable for privacy-preserving, low-light, and low-cost motion capture scenarios. Such a
task is severely ill-posed due to the indeterminacy of pressure signals with respect to full-body
motion. To address this issue, we introduce Pressure2Motion, a generative model that leverages
pressure features as input and utilizes a text prompt as a high-level guiding constraint to resolve
ambiguities. Specifically, our model adopts a dual-level feature extractor to accurately interpret
pressure data, followed by a hierarchical diffusion model that discerns broad-scale movement
trajectories and subtle posture adjustments. Both the physical cues gained from the pressure
sequence and the semantic guidance derived from descriptive texts are leveraged to guide the motion
estimation with precision. To the best of our knowledge, Pressure2Motion is a pioneering work in
leveraging both pressure data and linguistic priors for motion reconstruction, and the established
MPL benchmark is the first benchmark for this novel motion capture task. Experiments show that our
method generates high-fidelity, physically plausible motions, establishing a new state of the art
for this task. The codes and benchmarks will be publicly released upon publication.

## Key concepts

- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/3784 - Pressure2Motion - Hierarchical Human Motion Reconstruction from Ground Pressure with Text Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zhengxuan, Yang, Qinhui, Zhuang, Yiyu, Guo, Chuan, Zuo, Xinxin, Long, Xiaoxiao, Yao, Yao, Cao, Xun, Shen, Qiu, Zhu, Hao

