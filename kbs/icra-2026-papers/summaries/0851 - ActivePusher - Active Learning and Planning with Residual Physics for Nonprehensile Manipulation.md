---
doc_type: short
full_text: sources/0851 - ActivePusher - Active Learning and Planning with Residual Physics for Nonprehensile Manipulation.md
---

# 0851. ActivePusher: Active Learning and Planning with Residual Physics for Nonprehensile Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ActivePusher: Active Learning and Planning with Residual Physics for Nonprehensile Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.04646v4
- PDF: https://arxiv.org/pdf/2506.04646v4

## Abstract-backed summary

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

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]

## Source note

- [[sources/0851 - ActivePusher - Active Learning and Planning with Residual Physics for Nonprehensile Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhuoyun Zhong, Seyedali Golestaneh, Constantinos Chamzas

