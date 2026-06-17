---
doc_type: short
full_text: sources/3479 - ActAvatar - Temporally-Aware Precise Action Control for Talking Avatars.md
---

# 3479. ActAvatar: Temporally-Aware Precise Action Control for Talking Avatars

**Source type:** CVPR 2026 accepted paper
**Paper title:** ActAvatar: Temporally-Aware Precise Action Control for Talking Avatars
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_ActAvatar_Temporally-Aware_Precise_Action_Control_for_Talking_Avatars_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_ActAvatar_Temporally-Aware_Precise_Action_Control_for_Talking_Avatars_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite significant advances in talking avatar generation, existing methods face critical
challenges: insufficient text-following capability for diverse actions, lack of temporal alignment
between actions and audio content, and dependency on additional control signals such as pose
skeletons. We present ActAvatar, a framework that achieves phase-level precision in action control
through textual guidance by capturing both action semantics and temporal context. Our approach
introduces three core innovations: (1) Phase-Aware Cross-Attention (PACA), which decomposes prompts
into a global base block and temporally-anchored phase blocks, enabling the model to concentrate on
phase-relevant tokens for precise temporal-semantic alignment; (2) Progressive Audio-Visual
Alignment, which aligns modality influence with the hierarchical feature learning process--early
layers prioritize text for establishing action structure while deeper layers emphasize audio for
refining lip movements, preventing modality interference; (3) A two-stage training strategy that
first establishes robust audio-visual correspondence on diverse data, then injects action control
through fine-tuning on structured annotations, maintaining both audio-visual alignment and the
model's text-following capabilities. Extensive experiments demonstrate that ActAvatar significantly
outperforms state-of-the-art methods in both action control and visual quality.

## Key concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/avatar-generation|Avatar Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/3479 - ActAvatar - Temporally-Aware Precise Action Control for Talking Avatars]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Ziqiao, Chen, Yi, Ma, Yifeng, Zhang, Guozhen, Sun, Zhiyao, Zhou, Zixiang, Zhang, Youliang, Zhou, Zhengguang, Fan, Zhaoxin, Liu, Hongyan, Zhou, Yuan, Lu, Qinglin, He, Jun

