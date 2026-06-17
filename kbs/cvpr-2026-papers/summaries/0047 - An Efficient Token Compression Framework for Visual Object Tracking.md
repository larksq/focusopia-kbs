---
doc_type: short
full_text: sources/0047 - An Efficient Token Compression Framework for Visual Object Tracking.md
---

# 0047. An Efficient Token Compression Framework for Visual Object Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** An Efficient Token Compression Framework for Visual Object Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_An_Efficient_Token_Compression_Framework_for_Visual_Object_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_An_Efficient_Token_Compression_Framework_for_Visual_Object_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Refining visual representations by eliminating their internal feature-level redundancy is crucial
for simultaneously optimizing the performance and computational cost of models in visual tracking.
To enhance their performance, many contemporary Transformer-based trackers leverage a larger number
of historical template frames to capture richer spatio-temporal cues. However, this strategy leads
to a massive number of input visual tokens. This creates two critical issues: it imposes a quadratic
computational burden and can also degrade the tracker's overall performance. To bridge this gap, we
propose a compress-then-interact tracking framework, ETCTrack, that learns to efficiently compress
template tokens from historical template frames into a robust target representation, moving beyond
handcrafted rules. Our method first employs the Adaptive Token Compressor to dynamically construct
compact yet highly discriminative template tokens by filtering out redundant visual tokens. These
refined template tokens are then processed by our Hierarchical Interaction Encoder to achieve a
deep, adaptive interaction with the search features. Refined search features ensure subsequent
precise target localization. Experiments on seven benchmarks demonstrate that our method outperforms
current state-of-the-art trackers. ETCTrack-B224 reduces the number of template tokens by 60%,
leading to a 21.4% reduction in MACs with only a 0.4% drop in accuracy. The source code are
available at https://github.com/PJD-WJ/ETCTrack.

## Key concepts

- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]
- [[concepts/visual-token-compression|Visual Token Compression]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/0047 - An Efficient Token Compression Framework for Visual Object Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Weijing, Liang, Qihua, Zhong, Bineng, Xia, Haiying, Mo, Zhiyi, Song, Shuxiang

