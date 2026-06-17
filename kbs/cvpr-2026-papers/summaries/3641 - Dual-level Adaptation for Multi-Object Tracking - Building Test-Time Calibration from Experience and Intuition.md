---
doc_type: short
full_text: sources/3641 - Dual-level Adaptation for Multi-Object Tracking - Building Test-Time Calibration from Experience and Intuition.md
---

# 3641. Dual-level Adaptation for Multi-Object Tracking: Building Test-Time Calibration from Experience and Intuition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dual-level Adaptation for Multi-Object Tracking: Building Test-Time Calibration from Experience and Intuition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_Dual-level_Adaptation_for_Multi-Object_Tracking_Building_Test-Time_Calibration_from_Experience_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Dual-level_Adaptation_for_Multi-Object_Tracking_Building_Test-Time_Calibration_from_Experience_CVPR_2026_paper.pdf

## Abstract-backed summary

Multiple Object Tracking (MOT) has long been a fundamental task in computer vision, with broad
applications in various real-world scenarios. However, due to distribution shifts in appearance,
motion pattern, and catagory between the training and testing data, model performance degrades
considerably during online inference in MOT. Test-Time Adaptation (TTA) has emerged as a promising
paradigm to alleviate such distribution shifts. However, existing TTA methods often fail to deliver
satisfactory results in MOT, as they primarily focus solely on frame-level adaptation while
neglecting temporal consistency and identity association across frames and videos. Inspired by human
decisionmaking process, this paper propose a Test-time Calibration from Experience and Intuition
(TCEI) framework. In this framework, the Intuitive system utilizes transient memory to recall
recently observed objects for rapid predictions, while the Experiential system leverages the
accumulated experience from prior test videos to reassess and calibrate these intuitive predictions.
Furthermore, both confident and uncertain objects during online testing are exploited as historical
priors and reflective cases, respectively, enabling the model to adapt to the testing environment
and alleviate performance degradation. Extensive experiments demonstrate that the proposed TCEI
framework consistently achieves superior performance across multiple benchmark datasets and
significantly enhances the model's adaptability under distribution shifts. The code will be released
at https://github.com/1941Zpf/TCEI.

## Key concepts

- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/3641 - Dual-level Adaptation for Multi-Object Tracking - Building Test-Time Calibration from Experience and Intuition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Wen, Zhao, Pengfei, Wang, Zongmeng, Hu, Yufan, Gao, Junyu

