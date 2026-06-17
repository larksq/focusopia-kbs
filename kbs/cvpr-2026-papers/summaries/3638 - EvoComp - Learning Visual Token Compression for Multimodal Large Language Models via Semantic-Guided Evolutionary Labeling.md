---
doc_type: short
full_text: sources/3638 - EvoComp - Learning Visual Token Compression for Multimodal Large Language Models via Semantic-Guided Evolutionary Labeling.md
---

# 3638. EvoComp: Learning Visual Token Compression for Multimodal Large Language Models via Semantic-Guided Evolutionary Labeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** EvoComp: Learning Visual Token Compression for Multimodal Large Language Models via Semantic-Guided Evolutionary Labeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_EvoComp_Learning_Visual_Token_Compression_for_Multimodal_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_EvoComp_Learning_Visual_Token_Compression_for_Multimodal_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Multimodal Large Language Models (MLLMs) have demonstrated strong performance on
vision-language understanding tasks, yet their inference efficiency is often hampered by the large
number of visual tokens, particularly in high-resolution or multi-image scenarios. To address this
issue, we propose EvoComp, a visual token compression framework that significantly reduces token
count while preserving task accuracy. EvoComp introduces a lightweight encoder-only
transformer-based compressor that selects the most informative and non-redundant visual tokens by
jointly considering visual and textual contexts. A core challenge lies in providing effective
supervision for training the compressor. To this end, we design an evolutionary labeling strategy
that searches for token subsets minimizing the MLLM's output loss, while enforcing semantic
diversity through vocabulary-based token grouping. We further train the compressor using a tailored
loss function combining the GHM loss to mitigate class and difficulty imbalance, and a cosine
similarity regularization to encourage semantic separation between retained and discarded tokens.
Extensive experiments across multiple vision-language benchmarks show that EvoComp outperforms
existing methods based on attention or similarity heuristics. Notably, it retains 99.3% of the
original accuracy under 3x token compression and delivers up to 1.6x speedup on mobile devices.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/3638 - EvoComp - Learning Visual Token Compression for Multimodal Large Language Models via Semantic-Guided Evolutionary Labeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Jiafei, Zhou, Fengwei, Qu, Jin, Li, Wenjin Jason, Wu, Tong, Xue, Gengjian, Zhao, Zhikang, Wei, Daomin, Lu, Yichao, Na, Bailin

