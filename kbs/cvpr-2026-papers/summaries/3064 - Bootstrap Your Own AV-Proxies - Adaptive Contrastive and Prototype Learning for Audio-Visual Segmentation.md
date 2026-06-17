---
doc_type: short
full_text: sources/3064 - Bootstrap Your Own AV-Proxies - Adaptive Contrastive and Prototype Learning for Audio-Visual Segmentation.md
---

# 3064. Bootstrap Your Own AV-Proxies: Adaptive Contrastive and Prototype Learning for Audio-Visual Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bootstrap Your Own AV-Proxies: Adaptive Contrastive and Prototype Learning for Audio-Visual Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Bootstrap_Your_Own_AV-Proxies_Adaptive_Contrastive_and_Prototype_Learning_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Bootstrap_Your_Own_AV-Proxies_Adaptive_Contrastive_and_Prototype_Learning_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Audio-Visual Segmentation (AVS) aims to accurately segment sounding objects in video frames by
leveraging audio-visual correspondence cues. However, it remains challenging due to the intrinsic
semantic incompleteness within a single modality and the semantic gap between audio and visual
representations. Traditional feature-fusion decoding approaches struggle to suppress fusion noise
effectively, while recent methods that incorporate data-dependent priors often increase the
complexity of modeling audio-visual correlations, leading to poor cross-domain generalization. To
address these issues, we propose a novel adaptive contrastive and prototype learning framework,
BYOAVP, for AVS. Specifically, we design a Self-Supervised Audio Enhancement (SSAE) module that
introduces contrastive learning to adaptively align audio representations with gradient-blocked
visual embeddings, thus narrowing the semantic gap between modalities. Furthermore, a Dynamic
Prototype Constraint (DPC) module is developed to refine pixel-wise category perception via
momentum-based prototype updating, while enhancing localization of sounding regions through
cross-modal interaction. Extensive experiments demonstrate that our method achieves SOTA performance
across two AVS benchmarks and six sub-tasks, exhibiting strong robustness and generalization
ability.

## Key concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/3064 - Bootstrap Your Own AV-Proxies - Adaptive Contrastive and Prototype Learning for Audio-Visual Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Junbo, Su, Hang, Li, Zhaofan, Dong, Hang, Sun, Chao

