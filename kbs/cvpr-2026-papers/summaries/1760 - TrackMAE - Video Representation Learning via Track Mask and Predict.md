---
doc_type: short
full_text: sources/1760 - TrackMAE - Video Representation Learning via Track Mask and Predict.md
---

# 1760. TrackMAE: Video Representation Learning via Track Mask and Predict

**Source type:** CVPR 2026 accepted paper
**Paper title:** TrackMAE: Video Representation Learning via Track Mask and Predict
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Vandeghen_TrackMAE_Video_Representation_Learning_via_Track_Mask_and_Predict_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Vandeghen_TrackMAE_Video_Representation_Learning_via_Track_Mask_and_Predict_CVPR_2026_paper.pdf

## Abstract-backed summary

Masked video modeling (MVM) has emerged as a simple and scalable self-supervised pretraining
paradigm, but only encodes motion information implicitly, limiting the encoding of temporal dynamics
in the learned representations. As a result, such models struggle on motion-centric tasks that
require fine-grained motion awareness. To address this, we propose TrackMAE, a simple masked video
modeling paradigm that explicitly uses motion information as a reconstruction signal. In TrackMAE,
we use an off-the-shelf point tracker to sparsely track points in the input videos generating motion
trajectories. Furthermore, we exploit the extracted trajectories to improve the random tube masking
with a motion-aware masking strategy. We enhance video representations learned in both pixel and
feature semantic reconstruction space by providing a complementary supervision signal in the form of
motion targets. We evaluate on six datasets across diverse downstream settings and find that
TrackMAE consistently outperforms the state-of-the-art video SSL baselines, therefore learning more
discriminative and generalizable representations Code available at
https://github.com/rvandeghen/TrackMAE

## Key concepts

- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-representation-learning|Video Representation Learning]]

## Source note

- [[sources/1760 - TrackMAE - Video Representation Learning via Track Mask and Predict]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Vandeghen, Renaud, Thoker, Fida Mohammad, Van Droogenbroeck, Marc, Ghanem, Bernard

