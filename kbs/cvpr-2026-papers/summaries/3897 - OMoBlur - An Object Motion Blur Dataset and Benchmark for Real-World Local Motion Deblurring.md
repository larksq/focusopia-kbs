---
doc_type: short
full_text: sources/3897 - OMoBlur - An Object Motion Blur Dataset and Benchmark for Real-World Local Motion Deblurring.md
---

# 3897. OMoBlur: An Object Motion Blur Dataset and Benchmark for Real-World Local Motion Deblurring

**Source type:** CVPR 2026 accepted paper
**Paper title:** OMoBlur: An Object Motion Blur Dataset and Benchmark for Real-World Local Motion Deblurring
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_OMoBlur_An_Object_Motion_Blur_Dataset_and_Benchmark_for_Real-World_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_OMoBlur_An_Object_Motion_Blur_Dataset_and_Benchmark_for_Real-World_CVPR_2026_paper.pdf

## Abstract-backed summary

Object motion blur in static scenes is spatially heterogeneous, differing from conventional
deblurring problems yet frequently occurring in real handheld capture scenarios. Existing datasets
either rely on costly beam-splitting capture with residual misalignment or employ synthetic blur
that fails to model the continuous photon-integration process during exposure. To overcome these
limitations, we introduce OMoBlur, a physically grounded dataset that emulates realistic exposure
integration via programmable sensor control, ensuring close alignment between synthetic and real
blur distributions. OMoBlur provides 20,000 blur-sharp-mask pairs covering diverse object motion
types. Leveraging this dataset, we further propose OMDNet, an object-motion-aware deblurring network
that integrates a Motion-Appearance Extract Block, a Flow-Guided Gate Predictor, and an Adaptive
Gated Fusion mechanism. This design enables the network to selectively restore blurred regions while
preserving static backgrounds, without requiring pixel-accurate mask annotations. Extensive
experiments demonstrate that OMoBlur's physically faithful data collection and large-scale diversity
significantly enhance the network's generalization to real-world motion blur, establishing OMoBlur
and OMDNet as a robust benchmark and practical solution for local motion deblurring. The dataset and
code is publicly released at https://yudingchuan.github.io/OMoBlur_homepage/.

## Key concepts

- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/3897 - OMoBlur - An Object Motion Blur Dataset and Benchmark for Real-World Local Motion Deblurring]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Dingchuan, Li, Jiatong, Zhou, Jingwen, Zhuge, Zhengyue, Chen, Yueting, Li, Qi

