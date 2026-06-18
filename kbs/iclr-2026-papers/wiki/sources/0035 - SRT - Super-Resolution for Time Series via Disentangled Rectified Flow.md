# SRT: Super-Resolution for Time Series via Disentangled Rectified Flow

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: SRT: Super-Resolution for Time Series via Disentangled Rectified Flow
- OpenReview: https://openreview.net/forum?id=I94Eg6cu7P
- PDF URL: https://openreview.net/pdf/089ae30d05b907cd1fd830d0ca751e1e13e5a7fc.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0035__I94Eg6cu7P__srt-super-resolution-for-time-series-via-disentangled-rectified-flow.pdf
- Local PDF status: existing (2888898 bytes)
- Venue: ICLR 2026 Poster
- Primary area: learning on time series and dynamical systems
- Authors: Jufang Duan, Shenglong Xiao, Yuren Zhang
- Keywords: Time Series Super-Resolution, Rectified Flow, Temporal Disentanglement, Implicit Neural Representations

## TLDR
We propose SRT, a novel disentangled rectified flow framework for time series super-resolution that generates high-resolution details from low-resolution data, achieving state-of-the-art performance across nine benchmarks.

## Abstract
Fine-grained time series data with high temporal resolution is critical for accurate analytics across a wide range of applications. However, the acquisition of such data is often limited by cost and feasibility. This problem can be tackled by reconstructing high-resolution signals from low-resolution inputs based on specific priors, known as super-resolution. While extensively studied in computer vision, directly transferring image super-resolution techniques to time series is not trivial. To address this challenge at a fundamental level, we propose **S**uper-**R**esolution for **T**ime series (SRT), a novel framework that reconstructs temporal patterns lost in low-resolution inputs via disentangled rectified flow. SRT decomposes the input into trend and seasonal components, aligns them to the target resolution using an implicit neural representation, and leverages a novel cross-resolution attention mechanism to guide the generation of high-resolution details. We further introduce SRT-large, a scaled-up version with extensive pretraining, which enables strong zero-shot super-resolution capability. Extensive experiments on nine public datasets demonstrate that SRT and SRT-large consistently outperform existing methods across multiple scale factors, showing both robust performance and the effectiveness of each component in our architecture.
