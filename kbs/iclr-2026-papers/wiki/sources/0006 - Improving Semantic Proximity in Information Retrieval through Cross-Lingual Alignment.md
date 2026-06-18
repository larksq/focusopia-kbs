# Improving Semantic Proximity in Information Retrieval through Cross-Lingual Alignment

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Improving Semantic Proximity in Information Retrieval through Cross-Lingual Alignment
- OpenReview: https://openreview.net/forum?id=NvKvW5k6Kk
- PDF URL: https://openreview.net/pdf/b4f9c6cdf69c2416d1abd4418024241bb7d40e22.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0006__NvKvW5k6Kk__improving-semantic-proximity-in-information-retrieval-through-cross-lingual-alignment.pdf
- Local PDF status: existing (427262 bytes)
- Venue: ICLR 2026 Poster
- Primary area: unsupervised, self-supervised, semi-supervised, and supervised representation learning
- Authors: Seongtae Hong, Youngjoon Jang, Jungseob Lee, Hyeonseok Moon, Heuiseok Lim
- Keywords: Cross-Lingual Alignment, Information Retrieval, Multilingual Embedding, Cross-Lingual Information Retrieval

## TLDR
This paper identifies multilingual embedding gaps in cross-lingual retrieval, proposes scenario and Max@R metric, and introduces a training strategy combining JSD and InfoNCE loss, significantly improving cross-lingual alignment with minimal data.

## Abstract
With the increasing accessibility and utilization of multilingual documents, Cross-Lingual Information Retrieval (CLIR) has emerged as an important research area. Conventionally, CLIR tasks have been conducted under settings where the language of documents differs from that of queries, and typically, the documents are composed in a single coherent language. In this paper, we highlight that in such a setting, the cross-lingual alignment capability may not be evaluated adequately. Specifically, we observe that, in a document pool where English documents coexist with another language, most multilingual retrievers tend to prioritize unrelated English documents over the related document written in the same language as the query. To rigorously analyze and quantify this phenomenon, we introduce various scenarios and metrics designed to evaluate the cross-lingual alignment performance of multilingual retrieval models. Furthermore, to improve cross-lingual performance under these challenging conditions, we propose a novel training strategy aimed at enhancing cross-lingual alignment. Using only a small dataset consisting of 2.8k samples, our method significantly improves the cross-lingual retrieval performance while simultaneously mitigating the English inclination problem. Extensive analyses demonstrate that the proposed method substantially enhances the cross-lingual alignment capabilities of most multilingual embedding models.
