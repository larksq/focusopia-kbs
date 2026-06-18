# MedAraBench: Large-scale Arabic Medical Question Answering Dataset and Benchmark

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: MedAraBench: Large-scale Arabic Medical Question Answering Dataset and Benchmark
- OpenReview: https://openreview.net/forum?id=1BXojAgNrg
- PDF URL: https://openreview.net/pdf/e4e5956b81d1c61eab45ba00a7fcec800f7444de.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0009__1BXojAgNrg__medarabench-large-scale-arabic-medical-question-answering-dataset-and-benchmark.pdf
- Local PDF status: existing (2200280 bytes)
- Venue: ICLR 2026 Poster
- Primary area: datasets and benchmarks
- Authors: Mouath Abu Daoud, Leen Kharouf, Omar El Hajj, Dana El Samad, Mariam Al-Omari, Jihad Mallat, Khaled Saleh, Nizar Habash, Farah E. Shamout
- Keywords: Dataset Benchmark, Large Language Models, Arabic Natural Language Processing, Medical Question Answering

## TLDR
No TLDR provided.

## Abstract
Arabic remains one of the most underrepresented languages in natural language processing research, particularly in medical applications, due to the limited availability of open-source data and benchmarks. The lack of resources hinders efforts to evaluate and advance the multilingual capabilities of Large Language Models (LLMs). In this paper, we introduce MedAraBench, a large-scale dataset consisting of Arabic multiple-choice question-answer pairs across various medical specialties. We constructed the dataset by manually digitizing a large repository of academic materials created by medical professionals in the Arabic-speaking region. We then conducted extensive preprocessing and split the dataset into training and test sets to support future research efforts in the area. To assess the quality of the data, we adopted two frameworks, namely expert human evaluation and LLM-as-a-judge. Our dataset is diverse and of high quality, spanning 19 specialties and five difficulty levels. For benchmarking purposes, we assessed the performance of sixteen state-of-the-art open-source and proprietary models, such as GPT-5, Gemini 2.0 Flash, and Claude 4-Sonnet. Our findings highlight the need for further domain-specific enhancements. We also explore QLoRA fine-tuning on LLaMa-3.1-8B-instruct to assess our dataset's viability. We release the dataset and evaluation scripts to broaden the diversity of medical data benchmarks, expand the scope of evaluation suites for LLMs, and enhance the multilingual capabilities of models for deployment in clinical settings.
