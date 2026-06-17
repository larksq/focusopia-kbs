---
doc_type: short
full_text: sources/3571 - UTPTrack - Towards Simple and Unified Token Pruning for Visual Tracking.md
---

# 3571. UTPTrack: Towards Simple and Unified Token Pruning for Visual Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** UTPTrack: Towards Simple and Unified Token Pruning for Visual Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_UTPTrack_Towards_Simple_and_Unified_Token_Pruning_for_Visual_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_UTPTrack_Towards_Simple_and_Unified_Token_Pruning_for_Visual_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

One-stream Transformer-based trackers achieve advanced performance in visual object tracking suffer
from significant computational overhead that hinders real-time deployment. While token pruning
offers a path to efficiency, a critical limitation persists: no existing work performs pruning
jointly across all three critical components--the search region, dynamic template, and static
template. This isolation overlooks interdependencies, yielding suboptimal pruning and degraded
accuracy. To address this, we introduce UTPTrack, a simple and Unified Token Pruning framework that,
for the first time, jointly compresses all three components. UTPTrack employs an attention-guided,
token type-aware strategy to holistically model redundancy, a design that seamlessly supports
unified tracking across multi-modal and language-guided tasks within a single model. Comprehensive
evaluations on 10 benchmarks demonstrate that UTPTrack achieves a new state-of-the-art in the
accuracy-efficiency trade-off for pruning-based trackers, pruning 65.4% of vision tokens in
RGB-based tracking and 67.5% in unified tracking while preserving 99.7% and 100.5% of baseline
performance, respectively. This strong performance across both RGB and multimodal scenarios
underlines its potential as a robust foundation for future research in efficient visual tracking.

## Key concepts

- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/3571 - UTPTrack - Towards Simple and Unified Token Pruning for Visual Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Hao, Wang, Xudong, Zhang, Jialiang, Tong, Junlong, Chen, Xinghao, Lin, Junyan, Ma, Yunpu, Shen, Xiaoyu

