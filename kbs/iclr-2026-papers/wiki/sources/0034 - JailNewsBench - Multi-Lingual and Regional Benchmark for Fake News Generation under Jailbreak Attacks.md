# JailNewsBench: Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: JailNewsBench: Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks
- OpenReview: https://openreview.net/forum?id=7dTqUaY2Kl
- PDF URL: https://openreview.net/pdf/29c7759001ffc03f99f8a66e2d540f21901f5f50.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0034__7dTqUaY2Kl__jailnewsbench-multi-lingual-and-regional-benchmark-for-fake-news-generation-under-jailbrea.pdf
- Local PDF status: existing (888525 bytes)
- Venue: ICLR 2026 Poster
- Primary area: datasets and benchmarks
- Authors: Masahiro Kaneko, Ayana Niwa, Timothy Baldwin
- Keywords: fake news, jailbreak, llm, multilingual

## TLDR
No TLDR provided.

## Abstract
Fake news undermines societal trust and decision-making across politics, economics, health, and international relations, and in extreme cases threatens human lives and societal safety.
Because fake news reflects region-specific political, social, and cultural contexts and is expressed in language, evaluating the risks of large language models (LLMs) requires a multi-lingual and regional perspective.
Malicious users can bypass safeguards through jailbreak attacks, inducing LLMs to generate fake news.
However, no benchmark currently exists to systematically assess attack resilience across languages and regions.
Here, we propose JailNewsBench, the first benchmark for evaluating LLM robustness against jailbreak-induced fake news generation.
JailNewsBench spans 34 regions and 22 languages, covering 8 evaluation sub-metrics through LLM-as-a-Judge and 5 jailbreak attacks, with approximately 300k instances.
Our evaluation of 9 LLMs reveals that the maximum attack success rate (ASR) reached 86.3% and the maximum harmfulness score was 3.5 out of 5.
Notably, for English and U.S.-related topics, the defensive performance of typical multi-lingual LLMs was significantly lower than for other regions, highlighting substantial imbalances in safety across languages and regions.
In addition, our analysis shows that coverage of fake news in existing safety datasets is limited and less well defended than major categories such as toxicity and social bias.
Our dataset and code are available at https://github.com/kanekomasahiro/jail_news_bench.
