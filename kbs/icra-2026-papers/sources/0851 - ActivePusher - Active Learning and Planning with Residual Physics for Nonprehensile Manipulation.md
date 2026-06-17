---
doc_type: source
venue: ICRA 2026
paper_index: 851
---

# 0851. ActivePusher: Active Learning and Planning with Residual Physics for Nonprehensile Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2506.04646v4
- PDF: https://arxiv.org/pdf/2506.04646v4
- Authors: Zhuoyun Zhong, Seyedali Golestaneh, Constantinos Chamzas
- Local PDF: not downloaded

## Linked summary

- [[summaries/0851 - ActivePusher - Active Learning and Planning with Residual Physics for Nonprehensile Manipulation]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]

## Abstract

Planning with learned dynamics models offers a promising approach toward versatile real-world
manipulation, particularly in nonprehensile settings such as pushing or rolling, where accurate
analytical models are difficult to obtain. However, collecting training data for learning-based
methods can be costly and inefficient, as it often relies on randomly sampled interactions that are
not necessarily the most informative. Furthermore, learned models tend to exhibit high uncertainty
in underexplored regions of the skill space, undermining the reliability of long-horizon planning.
To address these challenges, we propose ActivePusher, a novel framework that combines
residual-physics modeling with uncertainty-based active learning, to focus data acquisition on the
most informative skill parameters. Additionally, ActivePusher seamlessly integrates with model-based
kinodynamic planners, leveraging uncertainty estimates to bias control sampling toward more reliable
actions. We evaluate our approach in both simulation and real-world environments, and demonstrate
that it consistently improves data efficiency and achieves higher planning success rates in
comparison to baseline methods. The source code is available at
https://github.com/elpis-lab/ActivePusher.

