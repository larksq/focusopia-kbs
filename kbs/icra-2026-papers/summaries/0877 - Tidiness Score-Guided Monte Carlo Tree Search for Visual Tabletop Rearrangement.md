---
doc_type: short
full_text: sources/0877 - Tidiness Score-Guided Monte Carlo Tree Search for Visual Tabletop Rearrangement.md
---

# 0877. Tidiness Score-Guided Monte Carlo Tree Search for Visual Tabletop Rearrangement

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Tidiness Score-Guided Monte Carlo Tree Search for Visual Tabletop Rearrangement
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2502.17235v1
- PDF: https://arxiv.org/pdf/2502.17235v1

## Abstract-backed summary

In this paper, we present the tidiness score-guided Monte Carlo tree search (TSMCTS), a novel
framework designed to address the tabletop tidying up problem using only an RGB-D camera. We address
two major problems for tabletop tidying up problem: (1) the lack of public datasets and benchmarks,
and (2) the difficulty of specifying the goal configuration of unseen objects. We address the former
by presenting the tabletop tidying up (TTU) dataset, a structured dataset collected in simulation.
Using this dataset, we train a vision-based discriminator capable of predicting the tidiness score.
This discriminator can consistently evaluate the degree of tidiness across unseen configurations,
including real-world scenes. Addressing the second problem, we employ Monte Carlo tree search (MCTS)
to find tidying trajectories without specifying explicit goals. Instead of providing specific goals,
we demonstrate that our MCTS-based planner can find diverse tidied configurations using the tidiness
score as a guidance. Consequently, we propose TSMCTS, which integrates a tidiness discriminator with
an MCTS-based tidying planner to find optimal tidied arrangements. TSMCTS has successfully
demonstrated its capability across various environments, including coffee tables, dining tables,
office desks, and bathrooms. The TTU dataset is available at:
https://github.com/rllab-snu/TTU-Dataset.

## Key concepts

- [[concepts/achieving-this-goal|Achieving This Goal]]
- [[concepts/address-this|Address This]]
- [[concepts/environments-present|Environments Present]]

## Source note

- [[sources/0877 - Tidiness Score-Guided Monte Carlo Tree Search for Visual Tabletop Rearrangement]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hogun Kee, Wooseok Oh, Minjae Kang, Hyemin Ahn, Songhwai Oh

