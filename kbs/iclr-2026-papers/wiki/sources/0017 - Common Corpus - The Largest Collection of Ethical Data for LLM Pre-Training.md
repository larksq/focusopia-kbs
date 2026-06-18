# Common Corpus: The Largest Collection of Ethical Data for LLM Pre-Training

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Common Corpus: The Largest Collection of Ethical Data for LLM Pre-Training
- OpenReview: https://openreview.net/forum?id=0wSlFpMsGb
- PDF URL: https://openreview.net/pdf/5fce22a4241a64a4513a1b53831a96fe65800926.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0017__0wSlFpMsGb__common-corpus-the-largest-collection-of-ethical-data-for-llm-pre-training.pdf
- Local PDF status: existing (919389 bytes)
- Venue: ICLR 2026 Oral
- Primary area: datasets and benchmarks
- Authors: Pierre-Carl Langlais, Pavel Chizhov, Catherine Arnett, Carlos Rosas Hinostroza, Mattia Nee, Eliot Krzysztof Jones, Irène Girard, David Mach, Anastasia Stasenko, Ivan P. Yamshchikov
- Keywords: dataset, pre-training, large language models, open data, open science, multilingual

## TLDR
We assemble and release the largest truly open multilingual dataset for LLM pre-training consisting of 2 trillion tokens

## Abstract
Large Language Models (LLMs) are pre-trained on large data from different sources and domains. These datasets often contain trillions of tokens, including large portions of copyrighted or proprietary content, which raises questions about the legal use of such models. This underscores the need for truly open pre-training data that complies with data security regulations. In this paper, we introduce Common Corpus, the largest open dataset for LLM pre-training. The data assembled in Common Corpus are either uncopyrighted or under permissive licenses and amount to about two trillion tokens. The dataset contains a wide variety of languages, ranging from the high-resource European languages to some low-resource languages rarely represented in pre-training datasets. In addition, it includes a large amount of code data. The diversity of data sources in terms of covered domains and time periods opens up the paths for both research and entrepreneurial needs in diverse areas of knowledge. In this paper, we present the detailed provenance of data assembling and the details of dataset filtering and curation. We train two small language models on Common Corpus and find that they perform comparably to other models of their size, indicating that our dataset is suitable for multilingual pretraining. Common Corpus represents a key contribution to the ecosystem for open science research on Large Language Models.
