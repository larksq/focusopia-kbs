---
doc_type: short
full_text: sources/0009 - MedAraBench - Large-scale Arabic Medical Question Answering Dataset and Benchmark.md
---

# MedAraBench: Large-scale Arabic Medical Question Answering Dataset and Benchmark

## Overview
MedAraBench is an Arabic medical question answering dataset and benchmark designed to address the scarcity of open, high-quality resources for [[concepts/arabic-nlp]] and [[concepts/medical-question-answering]]. The paper presents a large-scale multiple-choice QA corpus built from manually digitized academic materials created by medical professionals in the Arabic-speaking world.

## Main contribution
The core contribution is a new benchmark dataset that supports training, evaluation, and comparison of large language models on Arabic medical QA tasks. The authors also release evaluation scripts to make future benchmarking more reproducible.

## Dataset construction
The dataset was created by:

- manually digitizing a large repository of Arabic medical educational materials
- preprocessing and cleaning the content
- splitting the data into training and test sets
- organizing the benchmark across multiple medical specialties and difficulty levels

This curation process is important because it transforms fragmented, hard-to-access educational content into a reusable benchmark for [[concepts/dataset-benchmarking]].

## Dataset characteristics
MedAraBench is described as:

- a multiple-choice Arabic medical QA dataset
- spanning 19 medical specialties
- covering five difficulty levels
- intended for both training and benchmarking

These properties make it useful for studying domain adaptation, multilingual evaluation, and specialization in medical reasoning.

## Quality assessment
To assess data quality, the authors used two complementary approaches:

- expert human evaluation
- LLM-as-a-judge

The paper reports that the dataset is diverse and high quality, suggesting that it is suitable for benchmarking rather than only noisy pretraining-style use.

## Benchmarking results
The benchmark evaluates 16 models, including open-source and proprietary systems such as:

- GPT-5
- Gemini 2.0 Flash
- Claude 4-Sonnet

The results indicate that current general-purpose models still need stronger domain-specific capabilities for Arabic medical reasoning. This supports the broader need for [[concepts/domain-specific-fine-tuning]] and better multilingual medical evaluation.

## Fine-tuning experiment
The authors additionally explore QLoRA fine-tuning on LLaMa-3.1-8B-instruct to test the dataset’s usefulness for adaptation. This helps show that MedAraBench is not only an evaluation suite but also a resource for model improvement and experimentation with [[concepts/parameter-efficient-fine-tuning]].

## Why it matters
MedAraBench fills an important gap in the ecosystem of Arabic clinical and medical NLP resources. It can help researchers:

- benchmark Arabic medical QA systems
- compare open and closed models on a shared task
- study multilingual clinical deployment readiness
- develop stronger Arabic domain adaptation methods

## Source links
- OpenReview: https://openreview.net/forum?id=1BXojAgNrg
- PDF: https://openreview.net/pdf/e4e5956b81d1c61eab45ba00a7fcec800f7444de.pdf

## Metadata
- Venue: ICLR 2026 Poster
- Primary area: datasets and benchmarks
- Authors: Mouath Abu Daoud, Leen Kharouf, Omar El Hajj, Dana El Samad, Mariam Al-Omari, Jihad Mallat, Khaled Saleh, Nizar Habash, Farah E. Shamout
- Keywords: Dataset Benchmark, Large Language Models, Arabic Natural Language Processing, Medical Question Answering


## Related Concepts
- [[concepts/data-selection]]
- [[concepts/cross-lingual-alignment]]
- [[concepts/multilingual-embedding]]
- [[concepts/instruction-tuning]]
