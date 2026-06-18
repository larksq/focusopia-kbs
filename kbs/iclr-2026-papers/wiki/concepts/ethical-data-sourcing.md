---
sources: [summaries/0034 - JailNewsBench - Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks.md, summaries/0024 - THEMIS - Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics.md, summaries/0017 - Common Corpus - The Largest Collection of Ethical Data for LLM Pre-Training.md]
brief: Sourcing training data that is legal, permissive, and ethically usable.
---

# Ethical Data Sourcing

**Ethical data sourcing** is the practice of collecting, filtering, and curating training data so it can be used legally, responsibly, and transparently for model development. In the context of LLMs, this usually means avoiding data with unclear rights, unauthorized copying, privacy risks, or license conflicts, while favoring public-domain, uncopyrighted, or permissively licensed sources.

## Why it matters
Large language models depend on enormous corpora, but scale alone is not enough. Data can create legal exposure, reduce trust, and limit downstream deployment if its provenance is unclear. Ethical sourcing addresses these risks by making the data pipeline more transparent and compliant.

## Core principles
- **Clear rights**: Use data that is uncopyrighted, public domain, or covered by permissive licenses.
- **Provenance tracking**: Record where the data came from and how it was assembled.
- **Filtering and curation**: Remove problematic sources, duplicates, or low-quality material.
- **Transparency**: Document dataset composition, license status, and selection criteria.
- **Broader access**: Support open science and wider reuse by researchers and practitioners.

## How this appears in Common Corpus
The paper summarized in [[summaries/0017 - Common Corpus - The Largest Collection of Ethical Data for LLM Pre-Training]] is a concrete example of ethical data sourcing at scale. It introduces a very large multilingual pre-training corpus assembled from sources that are either uncopyrighted or permissively licensed. The work emphasizes:

- large-scale **legal and compliant** pre-training data
- detailed **provenance** and **curation** information
- **multilingual** coverage beyond dominant high-resource languages
- inclusion of substantial **code data**
- suitability for **open science** and potentially commercial use

## Design tradeoffs
Ethical sourcing can narrow the available data pool compared with scraping everything on the open web. That may reduce raw breadth in some domains, but it improves reproducibility, lowers licensing risk, and makes the resulting corpus easier to share and build on.

## Related concepts
- [[concepts/open-data]]
- [[concepts/open-science-for-llms]]
- [[concepts/data-provenance]]
- [[concepts/dataset-curation]]
- [[concepts/llm-pretraining]]
- [[concepts/multilingual-pretraining]]
- [[concepts/code-data-in-pretraining]]

## In practice
Ethical data sourcing often combines legal review, source whitelisting, metadata tracking, deduplication, quality filtering, and license-aware release policies. When done well, it produces datasets that are easier to audit, publish, and reuse across research and product settings.

See also: [[summaries/0024 - THEMIS - Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics]]

See also: [[summaries/0034 - JailNewsBench - Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks]]