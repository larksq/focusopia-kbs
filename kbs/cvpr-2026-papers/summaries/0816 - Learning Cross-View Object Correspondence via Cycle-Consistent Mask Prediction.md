---
doc_type: short
full_text: sources/0816 - Learning Cross-View Object Correspondence via Cycle-Consistent Mask Prediction.md
---

# 0816. Learning Cross-View Object Correspondence via Cycle-Consistent Mask Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Cross-View Object Correspondence via Cycle-Consistent Mask Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_Learning_Cross-View_Object_Correspondence_via_Cycle-Consistent_Mask_Prediction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_Learning_Cross-View_Object_Correspondence_via_Cycle-Consistent_Mask_Prediction_CVPR_2026_paper.pdf

## Abstract-backed summary

We study the task of establishing object-level visual correspondence across different viewpoints in
videos, focusing on the challenging egocentric-to-exocentric and exocentric-to-egocentric scenarios.
We propose a simple yet effective framework based on conditional binary segmentation, where an
object query mask is encoded into a latent representation to guide the localization of the
corresponding object in a target video. To encourage robust, view-invariant representations, we
introduce a cycle-consistency training objective: the predicted mask in the target view is projected
back to the source view to reconstruct the original query mask. This bidirectional constraint
provides a strong self-supervisory signal without requiring ground-truth annotations and enables
test-time training (TTT) at inference. Experiments on the Ego-Exo4D and HANDAL-X benchmarks
demonstrate the effectiveness of our optimization objective and TTT strategy, achieving
state-of-the-art performance. The code is available at https://github.com/shannany0606/CCMP.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/0816 - Learning Cross-View Object Correspondence via Cycle-Consistent Mask Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yan, Shannan, Zheng, Leqi, Lv, Keyu, Ni, Jingchen, Wei, Hongyang, Zhang, Jiajun, Wang, Guangting, LYU, Jing, Yuan, Chun, Rao, Fengyun

