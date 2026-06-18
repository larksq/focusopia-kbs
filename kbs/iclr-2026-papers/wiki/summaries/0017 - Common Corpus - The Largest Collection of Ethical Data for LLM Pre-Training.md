---
doc_type: short
full_text: sources/0017 - Common Corpus - The Largest Collection of Ethical Data for LLM Pre-Training.md
---

# Common Corpus: The Largest Collection of Ethical Data for LLM Pre-Training

## Overview
**Common Corpus** is an accepted **ICLR 2026 Oral** paper that introduces a very large, truly open multilingual dataset for LLM pre-training. The paper’s central contribution is the assembly and release of roughly **two trillion tokens** made from data that is either **uncopyrighted** or covered by **permissive licenses**.

## Source Links
- **OpenReview:** https://openreview.net/forum?id=0wSlFpMsGb
- **PDF:** https://openreview.net/pdf/5fce22a4241a64a4513a1b53831a96fe65800926.pdf
- **Local PDF:** `var/topic-research/source-libs/iclr-2026-papers/pdfs/0017__0wSlFpMsGb__common-corpus-the-largest-collection-of-ethical-data-for-llm-pre-training.pdf`

## Key Contributions
- Builds a large-scale open dataset for **LLM pre-training**.
- Focuses on **ethical data sourcing**, avoiding copyrighted or proprietary material.
- Covers a broad multilingual mix, including both high-resource European languages and lower-resource languages.
- Includes substantial **code data** alongside natural language text.
- Provides detailed **provenance**, **filtering**, and **curation** information for the assembled corpus.

## Dataset Characteristics
Common Corpus is designed to support both research and commercial use cases by emphasizing:
- **Open science** and reproducibility
- **Legal and compliant data usage**
- **Multilingual coverage**
- **Domain diversity**
- **Temporal diversity** across source periods

These properties make it relevant to [[concepts/open-data]], [[concepts/multilingual-pretraining]], [[concepts/dataset-curation]], and [[concepts/llm-pretraining]].

## Findings
The authors train two small language models on Common Corpus and report that they perform comparably to other models of similar size. This suggests the corpus is a viable pre-training resource rather than only a large-scale archival collection.

## Why It Matters
The paper addresses a major tension in modern LLM development: the need for massive training data versus the legal and ethical risks of using copyrighted or proprietary corpora. Common Corpus is positioned as a practical step toward **truly open pre-training data** for the LLM ecosystem.

## Notable Themes
- [[concepts/ethical-data-sourcing]]
- [[concepts/open-science-for-llms]]
- [[concepts/multilingual-language-models]]
- [[concepts/code-data-in-pretraining]]
- [[concepts/data-provenance]]

## Takeaway
Common Corpus demonstrates that it is possible to assemble a very large, legally cleaner pre-training dataset with broad linguistic coverage and competitive small-model results.

## Related Concepts
- [[concepts/dataset-benchmarking]]
- [[concepts/data-selection]]
- [[concepts/cross-lingual-alignment]]
- [[concepts/cross-lingual-information-retrieval]]
- [[concepts/multilingual-embedding]]
