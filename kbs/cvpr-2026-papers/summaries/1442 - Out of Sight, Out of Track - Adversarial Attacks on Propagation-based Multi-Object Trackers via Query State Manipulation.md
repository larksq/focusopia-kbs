---
doc_type: short
full_text: sources/1442 - Out of Sight, Out of Track - Adversarial Attacks on Propagation-based Multi-Object Trackers via Query State Manipulation.md
---

# 1442. Out of Sight, Out of Track: Adversarial Attacks on Propagation-based Multi-Object Trackers via Query State Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Out of Sight, Out of Track: Adversarial Attacks on Propagation-based Multi-Object Trackers via Query State Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bouzidi_Out_of_Sight_Out_of_Track_Adversarial_Attacks_on_Propagation-based_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bouzidi_Out_of_Sight_Out_of_Track_Adversarial_Attacks_on_Propagation-based_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Tracking-by-Query-Propagation (TBP) methods have advanced Multi-Object Tracking (MOT) by
enabling end-to-end (E2E) pipelines with long-range temporal modeling. However, this reliance on
query propagation introduces unexplored architectural vulnerabilities to adversarial attacks. We
present FADE, a novel attack framework designed to exploit these specific vulnerabilities. FADE
employs two attack strategies targeting core TBP mechanisms: (i) Temporal Query Flooding: Generates
spurious temporally consistent track queries to exhaust the tracker's limited query budget, forcing
it to terminate valid tracks. (ii) Temporal Memory Corruption: Directly attacks the query updater's
memory by severing temporal links via state de-correlation and erasing the learned feature identity
of matched tracks. Furthermore, we introduce a differentiable pipeline to optimize these attacks for
physical-world realizability by leveraging simulations of advanced perception sensor spoofing.
Experiments on MOT17 and MOT20 benchmarks demonstrate that FADE is highly effective against
state-of-the-art TBP trackers, causing significant identity switches and track terminations.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/1442 - Out of Sight, Out of Track - Adversarial Attacks on Propagation-based Multi-Object Trackers via Query State Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bouzidi, Halima, Liu, Haoyu, Achamyeleh, Yonatan, Iddamsetty, Praneetsai, Al Faruque, Mohammad

