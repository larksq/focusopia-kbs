---
doc_type: short
full_text: sources/0226 - Moving Border Ownership for Event-based Motion Segmentation.md
---

# 0226. Moving Border Ownership for Event-based Motion Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Moving Border Ownership for Event-based Motion Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hua_Moving_Border_Ownership_for_Event-based_Motion_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hua_Moving_Border_Ownership_for_Event-based_Motion_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Event cameras provide accurate information at motion boundaries--exactly where disentangling
ego-motion, object motion, and border ownership determines segmentation quality. We argue that the
missing ingredient in dynamic scene interpretation is moving border ownership: detecting motion
boundaries and assigning which side is foreground so occlusions are resolved by design. Traditional
geometric motion segmentation pipelines (e.g., flow clustering, simple motion models) remain
assumption-heavy and slow, while deep models often fail to generalize across sensors or datasets. We
introduce a lightweight, ownership-aware predictor trained solely on synthetic events with perfect
supervision for boundaries, ownership, and motion, generated via a Blender pipeline. Its key
targets--a signed-distance ownership field and a motion mask--focus learning where events occur and
yield stable gradients. The model runs in real time and generalizes without tuning: trained on
synthetic events, it achieves zero-shot transfer on EED, EVIMO1, EVIMO2, and EMSMC, delivering
state-of-the-art performance. By casting motion segmentation as ownership-aware edge understanding,
we combine the robustness of model-based reasoning with the scalability of learning.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0226 - Moving Border Ownership for Event-based Motion Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hua, Zhiyuan, Fermüller, Cornelia, Aloimonos, Yiannis

