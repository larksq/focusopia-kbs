---
doc_type: short
full_text: sources/0034 - JailNewsBench - Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks.md
---

# JailNewsBench

## Overview
JailNewsBench is an ICLR 2026 poster paper introducing a benchmark for evaluating how vulnerable large language models are to generating fake news under [[concepts/jailbreak-attacks|jailbreak attacks]]. It is designed to measure safety risks through a multilingual and regional lens, reflecting the fact that misinformation is highly dependent on local political, social, and cultural context.

## Core contribution
The paper’s main contribution is the first benchmark specifically aimed at assessing LLM robustness against fake-news generation prompted by jailbreaks. The benchmark covers:

- 34 regions
- 22 languages
- 5 jailbreak attacks
- 8 evaluation sub-metrics via LLM-as-a-Judge
- roughly 300k instances

This makes it a broad resource for studying [[concepts/fake-news-generation|fake news generation]] and safety failures across different languages and regions.

## Why it matters
The authors argue that existing safety evaluations do not adequately capture misinformation risk because fake news is not culturally neutral. What counts as harmful or plausible misinformation can vary by region and language, so a benchmark limited to English or a small set of regions misses important failure modes.

The work also highlights that jailbreaks can bypass model safeguards and induce models to generate harmful misleading content. This connects the paper to broader concerns about [[concepts/llm-safety|LLM safety]], adversarial prompting, and evaluation under realistic misuse scenarios.

## Main findings
The evaluation of 9 LLMs shows several important patterns:

- The maximum attack success rate reached 86.3%.
- The maximum harmfulness score reached 3.5 out of 5.
- Typical multilingual LLMs were notably weaker on English and U.S.-related topics than on many other regions.
- Safety performance is uneven across languages and regions, suggesting major gaps in current defenses.

These results indicate that multilingual capability does not automatically translate into uniform safety.

## Dataset and evaluation design
JailNewsBench combines multiple dimensions of assessment:

- regional coverage to represent geographically grounded misinformation risks
- language diversity to test cross-lingual robustness
- multiple jailbreak strategies to probe attack resilience
- LLM-as-a-Judge metrics to score harmfulness and related dimensions

The benchmark is intended to support both direct model evaluation and comparative analysis across safety settings.

## Relation to existing safety datasets
The paper also compares JailNewsBench with broader safety datasets and argues that fake-news-related coverage remains limited relative to more established safety categories such as toxicity and social bias. In other words, misinformation safety is underrepresented in current benchmark ecosystems.

## Resources
The authors provide the dataset and code at the project repository linked in the source.

## Keywords
[[concepts/fake-news-generation]], [[concepts/jailbreak-attacks]], [[concepts/llm-safety]], multilingual evaluation, regional benchmarking, misinformation safety

## Related Concepts
- [[concepts/misinformation-benchmarking]]
- [[concepts/dataset-benchmarking]]
- [[concepts/cross-lingual-alignment]]
- [[concepts/multilingual-embedding]]
- [[concepts/ethical-data-sourcing]]
