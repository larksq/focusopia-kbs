---
doc_type: short
full_text: sources/0006 - Improving Semantic Proximity in Information Retrieval through Cross-Lingual Alignment.md
---

# Improving Semantic Proximity in Information Retrieval through Cross-Lingual Alignment

## Source
- Paper title: *Improving Semantic Proximity in Information Retrieval through Cross-Lingual Alignment*
- OpenReview: https://openreview.net/forum?id=NvKvW5k6Kk
- PDF: https://openreview.net/pdf/b4f9c6cdf69c2416d1abd4418024241bb7d40e22.pdf
- Venue: ICLR 2026 Poster
- Authors: Seongtae Hong, Youngjoon Jang, Jungseob Lee, Hyeonseok Moon, Heuiseok Lim

## Summary
This paper studies a failure mode in [[concepts/cross-lingual-information-retrieval|cross-lingual information retrieval]] where multilingual retrievers often prefer semantically unrelated English documents over relevant documents in the query language when both are present in the candidate pool. The authors argue that this behavior reveals a gap in [[concepts/cross-lingual-alignment|cross-lingual alignment]] that is not well captured by standard CLIR evaluation.

To address this, the paper introduces a set of evaluation scenarios and a new metric, Max@R, designed to measure whether a model ranks the most semantically aligned document highly under mixed-language retrieval settings. These tools make the English inclination problem visible and allow more rigorous comparison of multilingual retrievers.

## Main idea
The core contribution is a training strategy that improves alignment between languages using only a small amount of data. The method combines:
- **JSD loss** to encourage distributional agreement across languages
- **InfoNCE loss** to strengthen contrastive separation of relevant and irrelevant representations

Together, these objectives improve the semantic proximity of multilingual embeddings and reduce the tendency to over-rank English documents in mixed-language settings.

## Key findings
- Existing multilingual retrievers can underperform in realistic document pools that mix English and non-English content.
- Standard retrieval metrics may miss this weakness because they do not isolate cross-lingual alignment behavior.
- A compact training set of **2.8k samples** is enough to produce substantial gains.
- The proposed approach improves cross-lingual retrieval performance while also mitigating the English bias problem.
- The method appears broadly beneficial across most multilingual embedding models.

## Why it matters
This work is useful for anyone building multilingual search, semantic retrieval, or embedding systems that must operate across languages. It highlights that good retrieval accuracy alone is not enough; models also need strong [[concepts/semantic-proximity|semantic proximity]] across languages when documents from multiple languages coexist.

## Notable concepts
- [[concepts/cross-lingual-alignment]]
- [[concepts/cross-lingual-information-retrieval]]
- [[concepts/multilingual-embedding]]
- [[concepts/contrastive-learning]]
- [[concepts/information-retrieval]]
- [[concepts/english-bias-in-retrieval]]

## Takeaway
The paper shows that carefully targeted cross-lingual training can sharply improve multilingual retrieval robustness in mixed-language corpora, even with limited labeled data.

## Related Concepts
- [[concepts/loss-design]]
- [[concepts/instruction-tuning]]
- [[concepts/preference-based-optimization]]
- [[concepts/interpretability]]
