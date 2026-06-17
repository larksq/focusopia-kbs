---
doc_type: short
full_text: sources/0578 - MeToM - Metadata-Guided Token Merging for Efficient Video LLMs.md
---

# 0578. MeToM: Metadata-Guided Token Merging for Efficient Video LLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** MeToM: Metadata-Guided Token Merging for Efficient Video LLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_MeToM_Metadata-Guided_Token_Merging_for_Efficient_Video_LLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_MeToM_Metadata-Guided_Token_Merging_for_Efficient_Video_LLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Video Large Language Models (VLLMs) encounter significant computational challenges due to the large
volume of visual tokens generated from multiple frames. Existing visual token pruning methods fail
to account for the uneven spatiotemporal information density, thus squandering scarce token budgets
on regions with low information density. In this paper, we propose a training-free Metadata-guided
Token Merging framework (MeToM) that leverages intrinsic video metadata to adaptively allocate
budgets and merge visual tokens based on content complexity. Specifically, MeToM exploits residual
data from codec metadata as spatial information density cues. It merges less informative regions
during tokenization, avoiding redundant encoding and improving the efficiency of the visual encoder.
Additionally, MeToM captures temporal variations in information density by utilizing the average
Group of Pictures (GoP) packet size to represent scene complexity. This mechanism enables dynamic
per-frame token allocation across time, assigning more tokens to content-complex frames and fewer
tokens to information-sparse ones. Finally, we merge low-contribution visual tokens via multi-layer
attention to reduce prefill FLOPs and the visual KV-cache footprint inside the LLM. Extensive
experimental results demonstrate that MeToM outperforms prior state-of-the-art methods. Notably, it
achieves a 2.65xinference speedup over the baseline VLLM without sacrificing accuracy.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-compression|Visual Token Compression]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/0578 - MeToM - Metadata-Guided Token Merging for Efficient Video LLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Zhuojie, Wang, Shijie, Yu, Xin

