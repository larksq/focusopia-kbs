---
doc_type: source
venue: ICRA 2026
paper_index: 1080
---

# 1080. A Semantic and Occlusion-Aware GM-PHD Filter

## Provenance

- arXiv: http://arxiv.org/abs/2605.20666v1
- PDF: https://arxiv.org/pdf/2605.20666v1
- Authors: Jovan Menezes, Mark Campbell
- Local PDF: not downloaded

## Linked summary

- [[summaries/1080 - A Semantic and Occlusion-Aware GM-PHD Filter]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/aware-control|Aware Control]]
- [[concepts/semantic-information|Semantic Information]]

## Abstract

This paper proposes a new birth model including semantic information derived from deep learning to
create an occlusion-aware Gaussian Mixture Probability Hypothesis Density (GM-PHD) filter. Unlike
prior approaches that rely on simplistic or uniform assumptions, the proposed Semantic-Occlusion
Aware (S-OA) birth model defines initialization terms by explicitly considering regions of occlusion
and by leveraging semantic information about the environment. This enables the filter to accurately
represent where new objects are more likely to appear, thereby improving tracking performance in
complex and high-density driving scenarios. The method is evaluated through Monte Carlo simulations
and experiments on the KITTI dataset. Performance is assessed by measuring the latency between first
detection and track initiation, along with the mean absolute cardinality error and the Optimal
Subpattern Assignment (OSPA) metric. Results demonstrate that the S-OA birth model reduces
initialization delay in occlusion-heavy settings, matching or outperforming the strongest baseline
in approximately 70% of cases. A sensitivity analysis of birth model weights is also provided.
Overall, the findings underscore the benefits of integrating occlusion reasoning and semantic priors
into Bayesian tracking frameworks for autonomous driving.

