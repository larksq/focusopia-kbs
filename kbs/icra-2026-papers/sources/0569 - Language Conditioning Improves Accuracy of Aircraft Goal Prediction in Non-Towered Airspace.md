---
doc_type: source
venue: ICRA 2026
paper_index: 569
---

# 0569. Language Conditioning Improves Accuracy of Aircraft Goal Prediction in Non-Towered Airspace

## Provenance

- arXiv: http://arxiv.org/abs/2509.14063v2
- PDF: https://arxiv.org/pdf/2509.14063v2
- Authors: Sundhar Vinodh Sangeetha, Chih-Yuan Chiu, Sarah H. Q. Li, Shreyas Kousik
- Local PDF: not downloaded

## Linked summary

- [[summaries/0569 - Language Conditioning Improves Accuracy of Aircraft Goal Prediction in Non-Towered Airspace]]

## Concepts

- [[concepts/achieving-this-goal|Achieving This Goal]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/natural-language|Natural Language]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]

## Abstract

Autonomous aircraft must safely operate in non-towered airspace, where coordination relies on
voice-based communication among human pilots. Safe operation requires an aircraft to predict the
intent, and corresponding goal location, of other aircraft. This paper introduces a multimodal
framework for aircraft goal prediction that integrates natural language understanding with spatial
reasoning to improve autonomous decision-making in such environments. We leverage automatic speech
recognition and large language models to transcribe and interpret pilot radio calls, identify
aircraft, and extract discrete intent labels. These intent labels are fused with observed
trajectories to condition a temporal convolutional network and Gaussian mixture model for
probabilistic goal prediction. Our method significantly reduces goal prediction error compared to
baselines that rely solely on motion history, demonstrating that language-conditioned prediction
increases prediction accuracy. Experiments on a real-world dataset from a non-towered airport
validate the approach and highlight its potential to enable socially aware, language-conditioned
robotic motion planning.

