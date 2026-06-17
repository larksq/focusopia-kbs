---
doc_type: short
full_text: sources/3676 - GenHOI - Towards Object-Consistent Hand-Object Interaction with Temporally Balanced and Spatially Selective Object Injection.md
---

# 3676. GenHOI: Towards Object-Consistent Hand-Object Interaction with Temporally Balanced and Spatially Selective Object Injection

**Source type:** CVPR 2026 accepted paper
**Paper title:** GenHOI: Towards Object-Consistent Hand-Object Interaction with Temporally Balanced and Spatially Selective Object Injection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_GenHOI_Towards_Object-Consistent_Hand-Object_Interaction_with_Temporally_Balanced_and_Spatially_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_GenHOI_Towards_Object-Consistent_Hand-Object_Interaction_with_Temporally_Balanced_and_Spatially_CVPR_2026_paper.pdf

## Abstract-backed summary

Hand-Object Interaction (HOI) remains a core challenge in digital human video synthesis, where
models must generate physically plausible contact and preserve object identity across frames.
Although recent HOI reenactment approaches have achieved progress, they are typically trained and
evaluated in-domain and fail to generalize to complex, in-the-wild scenarios. In contrast,
all-in-one video editing models exhibit broader robustness but still struggle with HOI-specific
issues such as inconsistent object appearance. In this paper, we present GenHOI, a lightweight
augmentation to pretrained video generation models that injects reference-object information in a
temporally balanced and spatially selective manner. For temporal balancing, we propose Head-Sliding
RoPE, which assigns head-specific temporal offsets to reference tokens, distributing their influence
evenly across frames and mitigating the temporal decay of 3D RoPE to improve long-range object
consistency. For spatial selectivity, we design a two-level spatial attention gate that concentrates
object-conditioned attention on HOI regions and adaptively scales its strength, preserving
background realism while enhancing interaction fidelity. Extensive qualitative and quantitative
evaluations on unseen, in-the-wild scenes demonstrate that GenHOI significantly outperforms
state-of-the-art HOI reenactment and all-in-one video editing competitors.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/video-editing|Video Editing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3676 - GenHOI - Towards Object-Consistent Hand-Object Interaction with Temporally Balanced and Spatially Selective Object Injection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Xuan, Xiang, Mochu, Shen, Zhelun, Wu, Jinbo, Wu, Chenming, Zhao, Chen, Wang, Kaisiyuan, Zhou, Hang, Liu, Shanshan, Feng, Haocheng, He, Wei, Wang, Jingdong

