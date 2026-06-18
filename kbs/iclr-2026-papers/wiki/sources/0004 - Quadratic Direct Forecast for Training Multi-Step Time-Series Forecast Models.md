# Quadratic Direct Forecast for Training Multi-Step Time-Series Forecast Models

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Quadratic Direct Forecast for Training Multi-Step Time-Series Forecast Models
- OpenReview: https://openreview.net/forum?id=vpO8n9AqEG
- PDF URL: https://openreview.net/pdf/1987c914e2236b7b61b5561103abff145b5a1222.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0004__vpO8n9AqEG__quadratic-direct-forecast-for-training-multi-step-time-series-forecast-models.pdf
- Local PDF status: existing (3663524 bytes)
- Venue: ICLR 2026 Poster
- Primary area: learning on time series and dynamical systems
- Authors: Eric Wang, Licheng Pan, Yuan Lu, Zi Ciu Chan, Tianqiao Liu, Shuting He, Zhixuan Chu, Qingsong Wen, Haoxuan Li, Zhouchen Lin
- Keywords: Time-series, time-series forecast

## TLDR
No TLDR provided.

## Abstract
The design of training objective is central to training time-series forecasting models. Existing training objectives such as mean squared error mostly treat each future step as an independent, equally weighted task, which we found leading to the following two issues: (1) overlook the *label autocorrelation effect* among future steps, leading to biased training objective; (2) fail to set *heterogeneous task weights* for different forecasting tasks corresponding to varying future steps, limiting the forecasting performance. To fill this gap, we propose a novel quadratic-form weighted training objective, addressing both of the issues simultaneously. Specifically, the off-diagonal elements of the weighting matrix account for the label autocorrelation effect, whereas the non-uniform diagonals are expected to match the most preferable weights of the forecasting tasks with varying future steps. To achieve this, we propose a Quadratic Direct Forecast (QDF) learning algorithm, which trains the forecast model using the adaptively updated quadratic-form weighting matrix. Experiments show that our QDF effectively improves performance of various forecast models, achieving state-of-the-art results. Code is available at https://anonymous.4open.science/r/QDF-8937.
