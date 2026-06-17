---
doc_type: short
full_text: sources/2019 - Asynchronous Temporal Modeling with Two-Agent Framework for Streaming Dense Video Captioning.md
---

# 2019. Asynchronous Temporal Modeling with Two-Agent Framework for Streaming Dense Video Captioning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Asynchronous Temporal Modeling with Two-Agent Framework for Streaming Dense Video Captioning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Asynchronous_Temporal_Modeling_with_Two-Agent_Framework_for_Streaming_Dense_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Asynchronous_Temporal_Modeling_with_Two-Agent_Framework_for_Streaming_Dense_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Streaming dense video captioning requires real-time processing of continuous visual input while
determining precisely when and what to caption. Current approaches primarily focus on designing
complex external memory mechanisms, failing to leverage Large Multimodal Models' (LMMs) inherent
long-context capabilities. Moreover, existing methods employing threshold-based caption triggering
face a severe Threshold-Gated Discrepancy (TGD) problem, a training-inference mismatch arising from
data imbalance, where models predominantly predict silence tokens, requiring thresholds that vary
drastically across videos with extremely narrow effective ranges. We introduce Takusen, an
asynchronous temporal modeling two-agent framework comprising a Small Multimodal Model (SMM) as an
Oracle agent and an LMM as a Listener agent. The Oracle agent processes sparse video inputs at an
accelerated rate to detect event boundaries, while the Listener agent processes dense inputs to
generate accurate captions when prompted by the Oracle's signals. This architecture eliminates
threshold dependencies by fundamentally changing how silence/generation decisions are made,
resolving the TGD problem. To enhance robustness against boundary prediction instabilities, we
integrate uniformly distributed fixed decoding points with Oracle-predicted boundaries. Experiments
on ActivityNet Captions and YouCook2 datasets demonstrate that Takusen achieves state-of-the-art
performance with a simpler and more efficient design that balances temporal sensitivity with
descriptive accuracy.

## Key concepts

- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]

## Source note

- [[sources/2019 - Asynchronous Temporal Modeling with Two-Agent Framework for Streaming Dense Video Captioning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Yolo Y., Huang, Chao, Liang, Susan, Bi, Jing, Wang, Yicheng, Shimada, Daiki, Xu, Chenliang

