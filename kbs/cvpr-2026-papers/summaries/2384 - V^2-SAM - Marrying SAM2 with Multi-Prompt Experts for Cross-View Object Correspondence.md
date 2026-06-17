---
doc_type: short
full_text: sources/2384 - V^2-SAM - Marrying SAM2 with Multi-Prompt Experts for Cross-View Object Correspondence.md
---

# 2384. V^2-SAM: Marrying SAM2 with Multi-Prompt Experts for Cross-View Object Correspondence

**Source type:** CVPR 2026 accepted paper
**Paper title:** V^2-SAM: Marrying SAM2 with Multi-Prompt Experts for Cross-View Object Correspondence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_V2-SAM_Marrying_SAM2_with_Multi-Prompt_Experts_for_Cross-View_Object_Correspondence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_V2-SAM_Marrying_SAM2_with_Multi-Prompt_Experts_for_Cross-View_Object_Correspondence_CVPR_2026_paper.pdf

## Abstract-backed summary

Cross-view object correspondence, exemplified by the representative task of ego-exo object
correspondence, aims to establish consistent associations of the same object across different
viewpoints (e.g., ego-centric and exo-centric). This task poses significant challenges due to
drastic viewpoint and appearance variations, making existing segmentation models, such as SAM2,
non-trivial to apply directly. To address this, we present V^ 2 -SAM, a unified cross-view object
correspondence framework that adapts SAM2 from single-view segmentation to cross-view correspondence
through two complementary prompt generators. Specifically, the Cross-View Anchor Prompt Generator
(V^ 2 -Anchor), built upon DINOv3 features, establishes geometry-aware correspondences and, for the
first time, unlocks coordinate-based prompting for SAM2 in cross-view scenarios, while the
Cross-View Visual Prompt Generator (V^ 2 -Visual) enhances appearance-guided cues via a novel visual
prompt matcher that aligns ego-exo representations from both feature and structural perspectives. To
effectively exploit the strengths of both prompts, we further adopt a multi-expert design and
introduce a Post-hoc Cyclic Consistency Selector (PCCS) that adaptively selects the most reliable
expert based on cyclic consistency. Extensive experiments validate the effectiveness of V^ 2 -SAM,
achieving new state-of-the-art performance on Ego-Exo4D (Ego-Exo object correspondence), DAVIS-2017
(video object tracking), and HANDAL-X (robotic-ready cross-view correspondence).

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/2384 - V^2-SAM - Marrying SAM2 with Multi-Prompt Experts for Cross-View Object Correspondence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Jiancheng, Wang, Runze, Qian, Tianwen, Mahdi, Mohammad, Fu, Yanwei, Xue, Xiangyang, Huang, Xiaomeng, Van Gool, Luc, Paudel, Danda Pani, Fu, Yuqian

