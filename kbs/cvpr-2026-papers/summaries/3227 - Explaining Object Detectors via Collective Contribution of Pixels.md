---
doc_type: short
full_text: sources/3227 - Explaining Object Detectors via Collective Contribution of Pixels.md
---

# 3227. Explaining Object Detectors via Collective Contribution of Pixels

**Source type:** CVPR 2026 accepted paper
**Paper title:** Explaining Object Detectors via Collective Contribution of Pixels
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yamauchi_Explaining_Object_Detectors_via_Collective_Contribution_of_Pixels_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yamauchi_Explaining_Object_Detectors_via_Collective_Contribution_of_Pixels_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual explanations for object detectors are crucial for enhancing their reliability. Object
detectors identify and localize instances by assessing multiple visual features collectively. When
generating explanations, overlooking these collective influences in detections may lead to missing
compositional cues or capturing spurious correlations. However, existing methods typically focus
solely on individual pixel contributions, neglecting the collective contribution of multiple pixels.
To address this limitation, we propose a game-theoretic method based on Shapley values and
interactions to explicitly capture both individual and collective pixel contributions. Our method
provides explanations for both bounding box localization and class determination, highlighting
regions crucial for detection. Extensive experiments demonstrate that the proposed method identifies
important regions more accurately than state-of-the-art methods. The code is available at
https://github.com/tttt-0814/VX-CODE.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]

## Source note

- [[sources/3227 - Explaining Object Detectors via Collective Contribution of Pixels]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yamauchi, Toshinori, Kera, Hiroshi, Kawamoto, Kazuhiko

