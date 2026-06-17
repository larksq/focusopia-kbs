---
doc_type: short
full_text: sources/1835 - Spatio-Temporal Difference Guided Motion Deblurring with the Complementary Vision Sensor.md
---

# 1835. Spatio-Temporal Difference Guided Motion Deblurring with the Complementary Vision Sensor

**Source type:** CVPR 2026 accepted paper
**Paper title:** Spatio-Temporal Difference Guided Motion Deblurring with the Complementary Vision Sensor
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Meng_Spatio-Temporal_Difference_Guided_Motion_Deblurring_with_the_Complementary_Vision_Sensor_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Meng_Spatio-Temporal_Difference_Guided_Motion_Deblurring_with_the_Complementary_Vision_Sensor_CVPR_2026_paper.pdf

## Abstract-backed summary

Motion blur arises when rapid scene changes occur during the exposure period, collapsing rich
intra-exposure motion into a single RGB frame. Without explicit structural or temporal cues,
RGB-only deblurring is highly ill-posed and often fails under extreme motion. Inspired by the human
visual system, brain-inspired vision sensors introduce temporally dense information to alleviate
this problem. However, event cameras still suffer from event rate saturation under rapid motion,
while the event modality entangles edge features and motion cues, which limits their effectiveness.
As a recent breakthrough, the complementary vision sensor (CVS), Tianmouc, captures synchronized RGB
frames together with high-frame-rate, multi-bit spatial difference (SD, encoding structural edges)
and temporal difference (TD, encoding motion cues) data within a single RGB exposure, offering a
promising solution for RGB deblurring under extreme dynamic scenes. To fully leverage these
complementary modalities, we propose Spatio-Temporal Difference Guided Deblur Net (STGDNet), which
adopts a recurrent multi-branch architecture that iteratively encodes and fuses SD and TD sequences
to restore structure and color details lost in blurry RGB inputs. Our method outperforms current RGB
or event-based approaches in both synthetic CVS dataset and real-world evaluations. Moreover,
STGDNet exhibits strong generalization capability across over 100 extreme real-world scenarios.
Project page: https://tmcDeblur.github.io/

## Key concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/1835 - Spatio-Temporal Difference Guided Motion Deblurring with the Complementary Vision Sensor]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Meng, Yapeng, Yang, Lin, Chen, Yuguo, Chen, Xiangru, Wang, Taoyi, Wang, Lijian, Yang, Zheyu, Lin, Yihan, Zhao, Rong

