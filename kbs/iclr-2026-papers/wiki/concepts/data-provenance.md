---
sources: [summaries/0041 - Why We Need New Benchmarks for Local Intrinsic Dimension Estimation.md, summaries/0024 - THEMIS - Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics.md, summaries/0017 - Common Corpus - The Largest Collection of Ethical Data for LLM Pre-Training.md]
brief: The documented origin, filtering, and handling history of data assets.
---

# Data Provenance

## Concept
Data provenance is the documented history of where data comes from, how it was collected, how it was filtered or transformed, and under what conditions it can be used. In LLM datasets, provenance helps determine whether a corpus is legally usable, ethically sourced, reproducible, and trustworthy.

## Why it matters
For large-scale pre-training corpora, provenance is not just metadata—it is a core quality signal. It helps answer questions like:
- What are the original source domains and publication periods?
- Was the data uncopyrighted or covered by permissive licenses?
- What filtering and curation steps were applied?
- Can the dataset be audited or reproduced later?
- Does the corpus meet legal and data-governance requirements?

Strong provenance is especially important for [[concepts/ethical-data-sourcing]], [[concepts/open-data]], and [[concepts/llm-pretraining]].

## In the Common Corpus paper
The paper [[summaries/0017 - Common Corpus - The Largest Collection of Ethical Data for LLM Pre-Training]] highlights provenance as a central part of the dataset release. Common Corpus is presented not only as a large multilingual pre-training corpus, but also as a carefully assembled collection with detailed documentation of:
- source selection,
- data assembly,
- filtering,
- curation,
- and licensing/rights status.

This matters because the corpus is intended to be truly open and ethically usable at large scale. Its provenance narrative supports the claim that the data is either uncopyrighted or permissively licensed, and therefore suitable for open science and broader reuse.

## Key dimensions of provenance
### Source origin
Knowing where data originated helps assess domain coverage, linguistic diversity, and possible bias. Common Corpus emphasizes wide source diversity across languages, domains, and time periods.

### Rights and licensing
Provenance includes the legal status of the data. In Common Corpus, this is crucial because the dataset is designed to avoid copyrighted or proprietary content.

### Filtering and curation history
A dataset’s utility depends on how raw material was cleaned, deduplicated, filtered, and normalized. Provenance records make these transformations visible.

### Reproducibility and auditability
Detailed provenance allows others to inspect or reconstruct the dataset creation pipeline, which is important for research reliability and governance.

## Related concepts
- [[concepts/dataset-curation]]
- [[concepts/ethical-data-sourcing]]
- [[concepts/open-science-for-llms]]
- [[concepts/multilingual-pretraining]]
- [[concepts/open-data]]

## Summary
Data provenance is the backbone of trustworthy dataset construction. In Common Corpus, provenance documentation helps establish that the corpus is ethically sourced, legally usable, and appropriate for large-scale multilingual pre-training.

See also: [[summaries/0024 - THEMIS - Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics]]

See also: [[summaries/0041 - Why We Need New Benchmarks for Local Intrinsic Dimension Estimation]]