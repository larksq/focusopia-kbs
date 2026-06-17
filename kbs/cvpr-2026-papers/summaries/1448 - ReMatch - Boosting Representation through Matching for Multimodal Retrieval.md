---
doc_type: short
full_text: sources/1448 - ReMatch - Boosting Representation through Matching for Multimodal Retrieval.md
---

# 1448. ReMatch: Boosting Representation through Matching for Multimodal Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReMatch: Boosting Representation through Matching for Multimodal Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_ReMatch_Boosting_Representation_through_Matching_for_Multimodal_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_ReMatch_Boosting_Representation_through_Matching_for_Multimodal_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

We present ReMatch, a framework that leverages the generative strength of MLLMs for multimodal
retrieval. Previous approaches treated an MLLM as a simple encoder, ignoring its generative nature,
and under-utilising its compositional reasoning and world knowledge. We train the embedding MLLM
end-to-end with a chat-style generative matching stage. The matching stage uses the same MLLM to
autoregressively decide relevance from multi-view inputs, including both raw data and its own
projected embeddings for each query and document. It provides instance-wise discrimination
supervision that complements a standard contrastive loss, offering stronger gradients on hard
negatives and preserving the compositional strengths of the original MLLM. To obtain semantically
richer multimodal embeddings, we use multiple learnable tokens to augment each input, generating
fine-grained contextual, mutually orthogonal embeddings with low inference cost. Leveraging our
established high-performance baseline, we assemble the ideas mentioned above into a powerful
training recipe and achieve a new state-of-the-art on the Massive Multimodal Embedding
Benchmark(MMEB). Our experiments show particularly strong zero-shot generalization results on five
datasets, highlighting the robustness and transferability of ReMatch.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/1448 - ReMatch - Boosting Representation through Matching for Multimodal Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Qianying, Liang, Xiao, Zhang, Zhiqiang, Chen, Yibo, Tang, Xu, Qing, Zhongfei, Zhou, Fengfan, Hu, Yao, Henderson, Paul

