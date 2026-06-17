---
doc_type: short
full_text: sources/0213 - OpenIN - Open-Vocabulary Instance-Oriented Navigation in Dynamic Domestic Environments.md
---

# 0213. OpenIN: Open-Vocabulary Instance-Oriented Navigation in Dynamic Domestic Environments

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** OpenIN: Open-Vocabulary Instance-Oriented Navigation in Dynamic Domestic Environments
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2501.04279v1
- PDF: https://arxiv.org/pdf/2501.04279v1

## Abstract-backed summary

In daily domestic settings, frequently used objects like cups often have unfixed positions and
multiple instances within the same category, and their carriers frequently change as well. As a
result, it becomes challenging for a robot to efficiently navigate to a specific instance. To tackle
this challenge, the robot must capture and update scene changes and plans continuously. However,
current object navigation approaches primarily focus on the semantic level and lack the ability to
dynamically update scene representation. In contrast, this paper captures the relationships between
frequently used objects and their static carriers. It constructs an open-vocabulary
Carrier-Relationship Scene Graph (CRSG) and updates the carrying status during robot navigation to
reflect the dynamic changes of the scene. Based on the CRSG, we further propose an instance
navigation strategy that models the navigation process as a Markov Decision Process. At each step,
decisions are informed by the Large Language Model's commonsense knowledge and visual-language
feature similarity. We designed a series of long-sequence navigation tasks for frequently used
everyday items in the Habitat simulator. The results demonstrate that by updating the CRSG, the
robot can efficiently navigate to moved targets. Additionally, we deployed our algorithm on a real
robot and validated its practical effectiveness. The project page can be found here:
https://OpenIN-nav.github.io.

## Key concepts

- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/environments-however|Environments However]]
- [[concepts/open-vocabulary|Open Vocabulary]]
- [[concepts/robot-navigation|Robot Navigation]]

## Source note

- [[sources/0213 - OpenIN - Open-Vocabulary Instance-Oriented Navigation in Dynamic Domestic Environments]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yujie Tang, Meiling Wang, Yinan Deng, Zibo Zheng, Jingchuan Deng, Yufeng Yue

